import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { ValidationRecord } from "@/lib/records";
import type { Mutation, RecordStore } from "./types";

/**
 * Local development backend: one JSON file next to the app plus the upload
 * folder under `public/`.
 *
 * This is exactly what the first version did, kept for `npm run dev` so the
 * project runs without any account or token. It is not used in production,
 * where Vercel's filesystem is read-only and does not survive a deploy.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "pengajuan.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "produk", "unggahan");

async function readStored(): Promise<ValidationRecord[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ValidationRecord[];
  } catch {
    return [];
  }
}

// The dev server handles requests concurrently. Without a queue, two
// submissions in the same second would read the same file and the second write
// would drop the first record.
let queue: Promise<unknown> = Promise.resolve();

export const fileStore: RecordStore = {
  read() {
    return readStored();
  },

  update<T>(mutate: Mutation<T>) {
    const run = queue.then(async () => {
      const stored = await readStored();
      const { records, result } = mutate(stored);
      if (records === stored) return result;

      await mkdir(DATA_DIR, { recursive: true });
      await writeFile(DATA_FILE, `${JSON.stringify(records, null, 2)}\n`, "utf8");
      return result;
    });

    // A failed update must not stall every later one.
    queue = run.catch(() => undefined);
    return run;
  },

  async savePhoto(id: string, jpeg: Buffer) {
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, `${id}.jpg`), jpeg);
    return `/produk/unggahan/${id}.jpg`;
  },
};
