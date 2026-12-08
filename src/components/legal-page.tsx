import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { Footer, Header } from "@/components/layout";
import { contact } from "@/lib/site";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  note?: string;
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
  other,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  other: { label: string; href: string };
}) {
  return (
    <div className="min-h-svh bg-canvas">
      <Header />

      <main className="container-page">
        <div className="border-b border-line pb-8 pt-10 sm:pt-14">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden
            />
            Kembali ke beranda
          </Link>

          <p className="mt-6 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            {eyebrow}
          </p>
          <h1 className="mt-2.5 max-w-[30ch] text-balance text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.15rem]">
            {title}
          </h1>
          <p className="mt-3 max-w-[62ch] text-pretty text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
            {intro}
          </p>
          <p className="mt-4 text-[11.5px] text-ink-faint">Terakhir diperbarui {updated}</p>
        </div>

        <div className="grid items-start gap-10 py-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
          <nav aria-label="Daftar isi" className="hidden lg:sticky lg:top-24 lg:block">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint">
              Isi halaman
            </p>
            <ol className="mt-3 space-y-0.5">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex gap-2 rounded-md py-1.5 pl-1 pr-2 text-[12.5px] leading-snug text-ink-soft transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[10.5px] tabular-nums text-ink-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-xl border border-line bg-surface p-3.5">
              <p className="text-[11.5px] font-medium text-ink">Ada yang tidak jelas?</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
                Tanyakan langsung sebelum mengirim sampel.
              </p>
              <div className="mt-2.5 flex flex-col gap-1.5">
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  <HugeiconsIcon icon={WhatsappIcon} size={11} aria-hidden />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="truncate text-[11.5px] text-ink-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </nav>

          <article className="min-w-0 max-w-[68ch]">
            <ol className="space-y-9">
              {sections.map((section, index) => (
                <li key={section.id} id={section.id} className="scroll-mt-24">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] tabular-nums text-ink-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-[1.05rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-2.5 space-y-2.5 pl-0 sm:pl-7">
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="text-[13.5px] leading-[1.75] text-ink-soft">
                        {paragraph}
                      </p>
                    ))}

                    {section.items ? (
                      <ul className="space-y-1.5">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 text-[13.5px] leading-[1.7] text-ink-soft"
                          >
                            <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-line" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.note ? (
                      <p className="rounded-lg border border-line bg-surface px-3 py-2.5 text-[12.5px] leading-relaxed text-ink-soft">
                        {section.note}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-12 border-t border-line pt-6">
              <p className="text-[13px] leading-relaxed text-ink-soft">
                Pertanyaan tentang halaman ini bisa dikirim ke{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  {contact.email}
                </a>{" "}
                atau WhatsApp{" "}
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  {contact.whatsappDisplay}
                </a>
                .
              </p>

              <Link
                href={other.href}
                className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink"
              >
                {other.label}
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
