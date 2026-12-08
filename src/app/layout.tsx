import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";

import "./globals.css";

export const metadata: Metadata = {
  title: "VALIDASA — Rasa yang dibaca, bukan ditebak",
  description:
    "Layanan validasi rasa untuk UMKM F&B di Tangerang Selatan. Satu sampel, lima chef, satu laporan FIT untuk memutuskan lanjut, sesuaikan, atau batalkan produksi.",
  openGraph: {
    title: "VALIDASA — Rasa yang dibaca, bukan ditebak",
    description:
      "Satu sampel produk dinilai lima chef secara buta. Terima laporan objektif dalam 7 hari kerja.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#12100e" },
  ],
};

/* Runs before the first paint so a dark-mode visitor never sees a light flash.
   Mirrors src/lib/theme.ts, which cannot be imported this early.
   Also flags that scripting works: that flag is what lets the scroll reveal
   hide its blocks up front. It is removed again after a few seconds, so a page
   whose JS never takes over can never stay hidden. */
const themeScript = `(function(){try{var k="validasa-theme",c={light:"#fafaf7",dark:"#12100e"};var s=localStorage.getItem(k);var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.dataset.theme=d?"dark":"light";r.setAttribute("data-anim-ready","");setTimeout(function(){r.removeAttribute("data-anim-ready")},3000);var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d?c.dark:c.light;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      // Honours `scroll-behavior: smooth` for anchors, but lets Next skip it
      // on route changes so navigations do not animate from the old scroll
      // position.
      data-scroll-behavior="smooth"
      className={GeistSans.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="bg-canvas text-ink antialiased"
        // Browser extensions inject attributes (e.g. ColorZilla's
        // cz-shortcut-listen) before hydration. Nothing on our side causes it,
        // and React must not warn about markup it never rendered.
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
