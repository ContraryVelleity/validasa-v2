import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Masuk — VALIDASA",
  description:
    "Masuk ke akun VALIDASA untuk memantau pengajuan validasi dan membaca laporan rasa.",
};

export default function LoginPage() {
  return <LoginForm />;
}
