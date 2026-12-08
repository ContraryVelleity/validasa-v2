import { blobStore } from "./blob";
import { fileStore } from "./file";
import { StorageUnavailableError, type RecordStore } from "./types";

export { StorageUnavailableError };
export type { RecordStore };

/**
 * Files written by the app cannot go to Vercel's filesystem: it is read-only
 * at runtime and thrown away with each deploy. So production writes to Blob
 * (enabled by a single env var) and local development keeps using the JSON
 * file, which needs no account to run.
 *
 * If production is missing the token, the store answers every write with
 * `StorageUnavailableError` so the API can say so instead of failing with a
 * filesystem error the visitor cannot act on.
 */

const unconfigured: RecordStore = {
  async read() {
    return [];
  },
  async update() {
    throw new StorageUnavailableError();
  },
  async savePhoto() {
    throw new StorageUnavailableError();
  },
};

export function isRemoteStorage() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export function recordStore(): RecordStore {
  if (isRemoteStorage()) return blobStore;
  if (process.env.NODE_ENV === "production") return unconfigured;
  return fileStore;
}
