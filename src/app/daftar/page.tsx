import type { Metadata } from "next";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "Daftar akun UMKM — VALIDASA",
  description:
    "Buat akun UMKM untuk mengajukan sampel produk. Pengajuan pertama gratis, tanpa kartu kredit.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
