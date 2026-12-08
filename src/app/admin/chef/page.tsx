import type { Metadata } from "next";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChefHatIcon, ShieldCheckIcon } from "@hugeicons/core-free-icons";

import { AdminShell } from "@/components/admin-shell";
import { chefs } from "@/lib/chefs";

export const metadata: Metadata = {
  title: "Data chef — Admin VALIDASA",
  description: "Lima chef penilai, urutan slot penilaian, dan fokus penilaian masing-masing.",
};

export default function AdminChefPage() {
  return (
    <AdminShell
      current="chef"
      title="Data chef"
      description="Lima chef menilai satu slot masing-masing. Tidak ada akun chef: penilaian diinput admin dari lembar kertas."
    >
      <section className="mt-6" aria-label="Daftar chef penilai">
        <ul className="overflow-hidden rounded-xl border border-line bg-surface">
          {chefs.map((chef, index) => (
            <li
              key={chef.name}
              className="grid gap-3 px-4 py-4 sm:grid-cols-[4.5rem_1fr] sm:items-start sm:gap-4 sm:px-5"
            >
              <div className="flex items-center gap-3 sm:block">
                <Image
                  src={`/foto-chef/${chef.photo}`}
                  alt={`Foto ${chef.name}`}
                  width={160}
                  height={200}
                  className="h-16 w-[3.2rem] shrink-0 rounded-lg border border-line object-cover sm:h-20 sm:w-16"
                  style={chef.photoFocus ? { objectPosition: chef.photoFocus } : undefined}
                />
                <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] tabular-nums text-ink-faint sm:mt-1.5 sm:inline-block">
                  Slot {index + 1}
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <p className="text-[13.5px] font-medium text-ink">{chef.name}</p>
                  <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2 py-0.5 text-[10.5px] text-ink-soft">
                    <HugeiconsIcon icon={ChefHatIcon} size={10} aria-hidden />
                    {chef.specialty}
                  </span>
                </div>

                <p className="mt-1.5 max-w-[64ch] text-[12.5px] leading-relaxed text-ink-soft">
                  {chef.focus}
                </p>

                <dl className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
                  {chef.credentials.slice(0, 2).map((item) => (
                    <div key={item.label} className="min-w-0">
                      <dt className="text-[10.5px] uppercase tracking-[0.08em] text-ink-faint">
                        {item.label}
                      </dt>
                      <dd className="text-[11.5px] text-ink">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3">
        <HugeiconsIcon
          icon={ShieldCheckIcon}
          size={14}
          className="mt-0.5 shrink-0 text-ink-faint"
          aria-hidden
        />
        <p className="max-w-[70ch] text-[11.5px] leading-relaxed text-ink-soft">
          Chef penerima sampel tidak tahu merek, harga, maupun identitas pengaju. Skor
          tiap chef disimpan terpisah dan baru digabung setelah kelima slot terisi.
        </p>
      </div>
    </AdminShell>
  );
}
