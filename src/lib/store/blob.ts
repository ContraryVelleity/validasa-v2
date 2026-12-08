import {
  BlobPreconditionFailedError,
  get,
  put,
  type GetBlobResult,
  type PutBlobResult,
} from "@vercel/blob";

import type { ValidationRecord } from "@/lib/records";
import type { Mutation, RecordStore } from "./types";

/**
 * Production backend: Vercel Blob.
 *
 * Vercel's filesystem is read-only and does not survive a deploy, so the two
 * things the app writes must live outside it:
 *
 * - the submission list, one JSON document, stored **private** and always read
 *   with `useCache: false`. Public blobs are served through the CDN and a plain
 *   fetch could hand back a copy from before the last write, which would hide a
 *   brand-new submission from the admin queue. The bypass is only honoured for
 *   private blobs, hence the access level.
 * - the uploaded photos, stored **public** because the page shows them
 *   directly. Each submission writes a new pathname, so they can be cached for
 *   a year without ever going stale.
 *
 * Writes use the blob's ETag as an optimistic lock. Two admins scoring at the
 * same moment normally race; here the second write fails its precondition and
 * is retried against the fresh document instead of silently losing the first.
 */

const RECORDS_PATH = "validasa/pengajuan.json";
const PHOTO_PREFIX = "validasa/produk/";
const MAX_ATTEMPTS = 4;

type BlobClient = {
  get: typeof get;
  put: typeof put;
};

type Snapshot = { records: ValidationRecord[]; etag?: string };

function wait(attempt: number) {
  return new Promise((resolve) => setTimeout(resolve, 40 * (attempt + 1)));
}

export function createBlobStore(client: BlobClient): RecordStore {
  async function readSnapshot(): Promise<Snapshot> {
    const found: GetBlobResult | null = await client.get(RECORDS_PATH, {
      access: "private",
      useCache: false,
    });

    if (!found || found.statusCode !== 200) return { records: [] };

    const text = await new Response(found.stream).text();
    const etag = found.blob.etag;

    try {
      const parsed: unknown = JSON.parse(text);
      return { records: Array.isArray(parsed) ? (parsed as ValidationRecord[]) : [], etag };
    } catch {
      // An empty or half-written document is treated as "no stored records", so
      // the seeded demo data still renders instead of the page failing.
      return { records: [], etag };
    }
  }

  async function writeSnapshot(records: ValidationRecord[], etag?: string): Promise<PutBlobResult> {
    return client.put(RECORDS_PATH, `${JSON.stringify(records, null, 2)}\n`, {
      access: "private",
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: "application/json",
      cacheControlMaxAge: 60,
      ...(etag ? { ifMatch: etag } : {}),
    });
  }

  return {
    async read() {
      return (await readSnapshot()).records;
    },

    async update<T>(mutate: Mutation<T>) {
      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
        const { records: stored, etag } = await readSnapshot();
        const { records, result } = mutate(stored);
        if (records === stored) return result;

        try {
          await writeSnapshot(records, etag);
          return result;
        } catch (error) {
          const conflict = error instanceof BlobPreconditionFailedError;
          if (!conflict || attempt === MAX_ATTEMPTS - 1) throw error;
          await wait(attempt);
        }
      }

      throw new Error("Penyimpanan pengajuan tidak bisa diperbarui.");
    },

    async savePhoto(id: string, jpeg: Buffer) {
      const blob = await client.put(`${PHOTO_PREFIX}${id}.jpg`, jpeg, {
        access: "public",
        allowOverwrite: true,
        addRandomSuffix: false,
        contentType: "image/jpeg",
        cacheControlMaxAge: 60 * 60 * 24 * 365,
      });

      return blob.url;
    },
  };
}

export const blobStore = createBlobStore({ get, put });
