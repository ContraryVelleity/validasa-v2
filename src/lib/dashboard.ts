import { demoAccounts } from "@/lib/accounts";
import {
  effectiveStatus,
  filledCount,
  type Report,
  type SubmissionStatus,
  type ValidationRecord,
  type Verdict,
  type DimensionScore,
} from "@/lib/records";

export type { Report, SubmissionStatus, Verdict, DimensionScore };
export { statusOrder } from "@/lib/records";

export type Submission = {
  id: string;
  code: string;
  product: string;
  category: string;
  submittedAt: string;
  courier: "Kurir instan" | "Kurir reguler";
  chefsDone: number;
  status: SubmissionStatus;
  score: number | null;
  verdict: Verdict | null;
  photo: string;
  report?: Report;
};

export const statusMeta: Record<
  SubmissionStatus,
  { label: string; short: string; hint: string; tone: "neutral" | "active" | "done" | "quiet" }
> = {
  draf: {
    label: "Draf",
    short: "Draf",
    hint: "Belum dikirim. Lengkapi lalu kirim saat siap.",
    tone: "quiet",
  },
  dikirim: {
    label: "Dikirim",
    short: "Dikirim",
    hint: "Pengajuan diterima. Menunggu penjemputan sampel.",
    tone: "active",
  },
  "sampel-dikirim": {
    label: "Sampel dikirim",
    short: "Sampel",
    hint: "Sampel dalam perjalanan ke dapur validasi.",
    tone: "active",
  },
  dinilai: {
    label: "Sedang dinilai",
    short: "Dinilai",
    hint: "Chef menilai sampel secara buta dan terpisah.",
    tone: "active",
  },
  "hasil-terbit": {
    label: "Hasil terbit",
    short: "Hasil",
    hint: "Laporan sudah bisa dibaca dan diunduh.",
    tone: "done",
  },
};

export const businessProfile = {
  owner: demoAccounts.umkm.owner,
  business: demoAccounts.umkm.business,
  city: demoAccounts.umkm.city,
  email: demoAccounts.umkm.email,
  whatsapp: demoAccounts.umkm.whatsapp,
} as const;

export function toSubmission(record: ValidationRecord): Submission {
  return {
    id: record.id,
    code: record.code,
    product: record.product,
    category: record.category,
    submittedAt: record.submittedAt,
    courier: record.courier,
    chefsDone: filledCount(record),
    status: effectiveStatus(record),
    score: record.report?.average ?? null,
    verdict: record.report?.verdict ?? null,
    photo: record.photo,
    report: record.report,
  };
}
