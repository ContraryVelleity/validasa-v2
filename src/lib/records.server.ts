import sharp from "sharp";

import { demoAccounts } from "@/lib/accounts";
import { emptySlots, type ChefSlot } from "@/lib/admin";
import {
  buildReport,
  effectiveStatus,
  isComplete,
  seedRecords,
  type ValidationRecord,
} from "@/lib/records";
import { businessProfile } from "@/lib/dashboard";
import { recordStore } from "@/lib/store";

/**
 * Submissions are stored outside the app so the UMKM space and the admin space
 * read the same data, on any tab, browser or device.
 *
 * Seed records are never copied into storage; it only holds new submissions and
 * edits to seeded ones (same `id` wins). Where storage lives is decided by
 * `@/lib/store`: a JSON file in development, Vercel Blob in production.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function formatDate(date: Date) {
  return `${String(date.getDate()).padStart(2, "0")} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function seedIds() {
  return new Set(seedRecords.map((record) => record.id));
}

/** Newest submission first, then seed records in their designed order,
 *  with any edited seed record replaced in place. */
function merge(stored: ValidationRecord[]): ValidationRecord[] {
  const overrides = new Map(stored.map((record) => [record.id, record]));
  const seeds = seedIds();

  const seeded = seedRecords.map((record) => overrides.get(record.id) ?? record);
  const added = stored
    .filter((record) => !seeds.has(record.id))
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));

  return [...added, ...seeded];
}

export async function listRecords(): Promise<ValidationRecord[]> {
  try {
    return merge(await recordStore().read());
  } catch (error) {
    // A storage outage should not take the whole site down: the seeded reports
    // still render, and the failure is logged for whoever runs the deploy.
    console.error("[validasa] gagal membaca pengajuan", error);
    return merge([]);
  }
}

export async function findRecord(id: string): Promise<ValidationRecord | null> {
  const records = await listRecords();
  return records.find((record) => record.id === id) ?? null;
}

export async function listUmkmRecords(): Promise<ValidationRecord[]> {
  const records = await listRecords();
  return records.filter((record) => record.account === demoAccounts.umkm.email);
}

/**
 * The seeded account already owns published reports, so its next submission is
 * paid. A different account keeps its free first submission until it has sent
 * one; drafts do not count.
 */
export async function firstSubmissionFree(
  account: string = demoAccounts.umkm.email,
): Promise<boolean> {
  if (account === demoAccounts.umkm.email) return false;

  const records = await listRecords();
  return !records.some(
    (record) => record.account === account && record.status !== "draf",
  );
}

function nextCode(records: ValidationRecord[]) {
  const highest = records.reduce((max, record) => {
    const match = /^VLD-(\d+)$/.exec(record.code);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 2400);

  return `VLD-${highest + 1}`;
}

const photoPattern = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=\s]+)$/;

async function persistPhoto(id: string, dataUrl?: string): Promise<string> {
  if (!dataUrl) return "/produk/produk-baru.jpg";

  const match = photoPattern.exec(dataUrl);
  if (!match) return "/produk/produk-baru.jpg";

  const buffer = Buffer.from(match[2], "base64");
  if (buffer.length === 0 || buffer.length > 12 * 1024 * 1024) {
    return "/produk/produk-baru.jpg";
  }

  // Phones hand over 3–8 MB photos. Storing the original would make the list
  // and the banner download megabytes, so the upload is baked down here once
  // instead of leaning on the optimizer for every size.
  const optimized = await sharp(buffer)
    .rotate()
    .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
    .flatten({ background: "#efe7db" })
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toBuffer();

  return recordStore().savePhoto(id, optimized);
}

export type NewRecordInput = {
  product: string;
  category: string;
  taste: string;
  ingredients: string;
  target: string;
  courier: "instan" | "reguler";
  address: string;
  photoData?: string;
};

export async function createRecord(input: NewRecordInput): Promise<ValidationRecord> {
  const now = new Date();
  const id = `st-${now.getTime().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

  // The photo goes up first: if storage rejects it, no record is written and
  // the visitor sees the failure instead of a submission with a broken image.
  const photo = await persistPhoto(id, input.photoData);

  return recordStore().update((stored) => {
    const record: ValidationRecord = {
      id,
      code: nextCode(merge(stored)),
      product: input.product,
      category: input.category,
      account: demoAccounts.umkm.email,
      business: businessProfile.business,
      area: "Pondok Aren",
      submittedAt: formatDate(now),
      slaDue: formatDate(addDays(now, 7)),
      courier: input.courier === "reguler" ? "Kurir reguler" : "Kurir instan",
      status: "dikirim",
      photo,
      slots: emptySlots(),
      createdAt: now.toISOString(),
    };

    return { records: [record, ...stored], result: record };
  });
}

export async function saveSlot(id: string, slot: ChefSlot): Promise<ValidationRecord | null> {
  return recordStore().update((stored) => {
    const current = merge(stored).find((record) => record.id === id);
    if (!current) return { records: stored, result: null };

    const slots = current.slots.slice();
    const position = slots.findIndex((entry) => entry.index === slot.index);
    if (position === -1) return { records: stored, result: null };

    slots[position] = { ...slot, index: slot.index };
    const next: ValidationRecord = { ...current, slots };

    // The promise on the site is that the report is published once the fifth
    // chef score lands, so the status flips to "hasil terbit" in both spaces.
    if (!next.report && isComplete(next)) {
      next.report = buildReport(next.slots, formatDate(new Date()));
    }

    return {
      records: [next, ...stored.filter((record) => record.id !== id)],
      result: { ...next, status: effectiveStatus(next) },
    };
  });
}
