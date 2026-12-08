// Demo accounts. One UMKM owner and one validation admin, kept in one place so
// the login form, dashboard profile, and admin header never disagree.

export type DemoRole = "umkm" | "admin";

export const demoAccounts = {
  umkm: {
    role: "umkm",
    email: "umi@warungsari.id",
    password: "cobaumkm123",
    owner: "Umi Sari",
    business: "Warung Sari",
    city: "Tangerang Selatan",
    whatsapp: "+62 812-3456-7890",
  },
  admin: {
    role: "admin",
    email: "admin@validasa.id",
    password: "cobaadmin123",
    name: "Rama Akbar",
    roleLabel: "Admin validasi",
  },
} as const;
