"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Mail01Icon,
  Note01Icon,
  Store01Icon,
  UserIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { Field } from "@/components/form";
import type { businessProfile } from "@/lib/dashboard";

type Values = {
  owner: string;
  business: string;
  city: string;
  email: string;
  whatsapp: string;
};

const channelOptions = [
  { key: "hasil", label: "Laporan terbit", detail: "Email saat laporan lima penilaian selesai." },
  { key: "jadwal", label: "Jadwal penjemputan", detail: "WhatsApp saat kurir dijadwalkan datang." },
  { key: "pengingat", label: "Pengingat draf", detail: "Email bila draf berhenti lebih dari 7 hari." },
] as const;

type Channel = (typeof channelOptions)[number]["key"];

export function SettingsForm({ profile }: { profile: typeof businessProfile }) {
  const [values, setValues] = useState<Values>({
    owner: profile.owner,
    business: profile.business,
    city: profile.city,
    email: profile.email,
    whatsapp: profile.whatsapp,
  });
  const [original] = useState(values);
  const [saved, setSaved] = useState(false);

  const [channels, setChannels] = useState<Record<Channel, boolean>>({
    hasil: true,
    jadwal: true,
    pengingat: false,
  });

  const dirty = JSON.stringify(values) !== JSON.stringify(original);

  const update = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
    setSaved(false);
  };

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="min-w-0 space-y-4">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
          className="space-y-4 rounded-xl border border-line bg-surface px-4 py-4 sm:px-5"
        >
          <div className="border-b border-line-soft pb-3">
            <p className="text-[13px] font-semibold text-ink">Data usaha</p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
              Nama dan domisili dipakai untuk verifikasi. Chef tidak pernah melihat bagian ini.
            </p>
          </div>

          <Field
            label="Nama pemilik"
            name="owner"
            required
            autoComplete="name"
            value={values.owner}
            onChange={update("owner")}
            icon={UserIcon}
          />
          <Field
            label="Nama usaha"
            name="business"
            required
            autoComplete="organization"
            value={values.business}
            onChange={update("business")}
            icon={Store01Icon}
          />

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[13px] font-medium text-ink">Kota domisili</p>
              <span className="text-[11.5px] text-ink-faint">Tidak bisa diubah</span>
            </div>
            <div className="mt-1.5 flex h-10 items-center rounded-lg border border-line-soft bg-canvas px-3 text-[14px] text-ink-soft">
              {values.city}
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-faint">
              Hubungi tim VALIDASA kalau usaha pindah domisili.
            </p>
          </div>

          <Field
            label="Email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            icon={Mail01Icon}
          />
          <Field
            label="Nomor WhatsApp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            value={values.whatsapp}
            onChange={update("whatsapp")}
            icon={WhatsappIcon}
          />

          <div className="flex items-center justify-between gap-3 border-t border-line-soft pt-4">
            <p
              role="status"
              className={`inline-flex items-center gap-1.5 text-[12px] ${
                saved ? "text-ink" : "text-ink-faint"
              }`}
            >
              {saved ? (
                <>
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-accent" aria-hidden />
                  Perubahan tersimpan.
                </>
              ) : dirty ? (
                "Ada perubahan yang belum disimpan."
              ) : (
                ""
              )}
            </p>
            <button
              type="submit"
              disabled={!dirty}
              className="inline-flex h-9 shrink-0 items-center rounded-full bg-ink px-4 text-[12.5px] font-medium text-canvas transition-colors hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Simpan
            </button>
          </div>
        </form>

        <section
          aria-labelledby="notifikasi"
          className="rounded-xl border border-line bg-surface px-4 py-4 sm:px-5"
        >
          <div className="border-b border-line-soft pb-3">
            <p id="notifikasi" className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
              <HugeiconsIcon icon={Note01Icon} size={13} className="text-ink-faint" aria-hidden />
              Notifikasi
            </p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
              Pilih kabar yang ingin kamu terima. Bisa diubah kapan saja.
            </p>
          </div>

          <ul className="divide-y divide-line-soft">
            {channelOptions.map((option) => {
              const on = channels[option.key];
              return (
                <li key={option.key} className="flex items-start justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-ink">{option.label}</p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
                      {option.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={option.label}
                    onClick={() =>
                      setChannels((prev) => ({ ...prev, [option.key]: !prev[option.key] }))
                    }
                    className={`relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors ${
                      on ? "bg-ink" : "bg-line"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-canvas transition-transform ${
                        on ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="tagihan"
          className="rounded-xl border border-line bg-surface px-4 py-4 sm:px-5"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-line-soft pb-3">
            <div>
              <p id="tagihan" className="text-[13px] font-semibold text-ink">
                Tagihan
              </p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
                Pengajuan pertama gratis. Berikutnya Rp 30.000 per produk.
              </p>
            </div>
            <p className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[10.5px] font-medium text-ink-soft">
              Belum ada tagihan
            </p>
          </div>

          <dl className="divide-y divide-line-soft">
            <div className="flex items-baseline justify-between gap-3 py-2.5">
              <dt className="text-[12.5px] text-ink-soft">Terpakai</dt>
              <dd className="text-[12.5px] font-medium tabular-nums text-ink">1 pengajuan gratis</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 py-2.5">
              <dt className="text-[12.5px] text-ink-soft">Sisa jatah gratis</dt>
              <dd className="text-[12.5px] font-medium tabular-nums text-ink">0</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 py-2.5">
              <dt className="text-[12.5px] text-ink-soft">Total dibayar</dt>
              <dd className="text-[12.5px] font-medium tabular-nums text-ink">Rp 0</dd>
            </div>
          </dl>

          <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-line-soft bg-canvas px-3 py-2.5 text-[11.5px] leading-relaxed text-ink-soft">
            <HugeiconsIcon icon={InformationCircleIcon} size={12} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden />
            Biaya ditagihkan setelah pengajuan dikonfirmasi, bukan di muka. Rincian
            pembayaran dikirim lewat email dan WhatsApp.
          </p>
        </section>
      </div>

      <aside className="space-y-3 lg:sticky lg:top-20">
        <div className="rounded-xl border border-line bg-surface px-4 py-3.5">
          <p className="text-[12px] font-medium text-ink">Kata sandi</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
            Ganti lewat tautan yang dikirim ke email. Kata sandi lama tidak ditampilkan di sini.
          </p>
          <button
            type="button"
            className="mt-2.5 text-[11.5px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Kirim tautan ganti kata sandi
          </button>
        </div>

        <div className="rounded-xl border border-line bg-surface px-4 py-3.5">
          <p className="flex items-center gap-1.5 text-[12px] font-medium text-ink">
            <HugeiconsIcon icon={InformationCircleIcon} size={13} className="text-ink-faint" aria-hidden />
            Domisili
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
            Layanan ini hanya untuk UMKM F&amp;B di Tangerang Selatan. Pindah domisili
            di luar kota berarti akun perlu ditinjau ulang.
          </p>
        </div>

        <div className="rounded-xl border border-line bg-surface px-4 py-3.5">
          <p className="text-[12px] font-medium text-ink">Hapus akun</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
            Laporan yang sudah terbit tetap tersimpan 12 bulan, lalu dihapus permanen.
          </p>
          <button
            type="button"
            className="mt-2.5 text-[11.5px] font-medium text-accent-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Ajukan penghapusan akun
          </button>
        </div>
      </aside>
    </div>
  );
}
