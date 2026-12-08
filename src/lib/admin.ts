import { demoAccounts } from "@/lib/accounts";
import {
  dimensionNames,
  effectiveStatus,
  filledCount,
  isComplete,
  type ChefSlot,
  type SubmissionStatus,
  type ValidationRecord,
} from "@/lib/records";

export { dimensionNames, filledCount, isComplete };
export type { ChefSlot };

export const adminProfile = {
  name: demoAccounts.admin.name,
  role: demoAccounts.admin.roleLabel,
  email: demoAccounts.admin.email,
} as const;

export type AdminEntry = {
  id: string;
  code: string;
  product: string;
  business: string;
  area: string;
  category: string;
  submittedAt: string;
  slaDue: string;
  courier: "Kurir instan" | "Kurir reguler";
  status: SubmissionStatus;
  slots: ChefSlot[];
  photo: string;
};

export function emptySlots(): ChefSlot[] {
  return Array.from({ length: 5 }, (_, index) => ({ index: index + 1, filled: false }));
}

export function toAdminEntry(record: ValidationRecord): AdminEntry {
  return {
    id: record.id,
    code: record.code,
    product: record.product,
    business: record.business,
    area: record.area,
    category: record.category,
    submittedAt: record.submittedAt,
    slaDue: record.slaDue,
    courier: record.courier,
    status: effectiveStatus(record),
    slots: record.slots,
    photo: record.photo,
  };
}
