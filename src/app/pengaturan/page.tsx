import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { SettingsForm } from "@/components/settings-form";
import { businessProfile } from "@/lib/dashboard";

export const metadata: Metadata = {
  title: "Pengaturan — VALIDASA",
  description: "Ubah data usaha, email, dan nomor WhatsApp untuk pengajuan validasi rasa.",
};

export default function SettingsPage() {
  return (
    <AppShell
      current="pengaturan"
      title="Pengaturan"
      description="Data yang dipakai tim VALIDASA untuk memverifikasi domisili dan mengatur penjemputan sampel."
    >
      <SettingsForm profile={businessProfile} />
    </AppShell>
  );
}
