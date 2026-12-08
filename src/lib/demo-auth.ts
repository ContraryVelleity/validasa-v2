import { demoAccounts, type DemoRole } from "./accounts";

// Demo sign-in. The project has no backend, so this matches against the two
// sample accounts and tells the caller which space to open. It is the single
// place credentials are compared, so nothing else has to hard-code them.
export function matchDemoAccount(email: string, password: string): DemoRole | null {
  const normalized = email.trim().toLowerCase();

  for (const account of Object.values(demoAccounts)) {
    if (account.email.toLowerCase() === normalized && account.password === password) {
      return account.role;
    }
  }

  return null;
}

export const demoHints = {
  umkm: { email: demoAccounts.umkm.email, password: demoAccounts.umkm.password },
  admin: { email: demoAccounts.admin.email, password: demoAccounts.admin.password },
} as const;
