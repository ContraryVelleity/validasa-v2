import type { ValidationRecord } from "@/lib/records";

/**
 * A change to the stored submissions.
 *
 * Mutations receive the current records and return both the next state and the
 * value the caller gets back. Keeping it as one function is what lets the Blob
 * backend retry a write: it can re-read, re-apply, and re-check the ETag
 * without the caller knowing a conflict happened.
 *
 * Return the same array unchanged when there is nothing to write.
 */
export type Mutation<T> = (records: ValidationRecord[]) => {
  records: ValidationRecord[];
  result: T;
};

export type RecordStore = {
  read(): Promise<ValidationRecord[]>;
  update<T>(mutate: Mutation<T>): Promise<T>;
  /** Returns the URL the page should point at: a local path or a Blob URL. */
  savePhoto(id: string, jpeg: Buffer): Promise<string>;
};

/** Thrown when no storage backend is available, so routes can answer 503. */
export class StorageUnavailableError extends Error {
  constructor(message = "Penyimpanan pengajuan belum dikonfigurasi.") {
    super(message);
    this.name = "StorageUnavailableError";
  }
}
