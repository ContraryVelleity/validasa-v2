import { Footer, Header } from "@/components/layout";
import { Hero } from "@/components/hero";
import { VelarisBackdrop } from "@/components/velaris-backdrop";
import { ReportPreview } from "@/components/report-preview";
import { CtaBand, Dimensions, HowItWorks } from "@/components/sections";
import { ChefTeam } from "@/components/chef-team";
import { chefPhotoSources } from "@/lib/chef-photos";
import { Faq, Pricing } from "@/components/pricing-faq";

export default async function HomePage() {
  // Content-hashed photo URLs: a replaced file gets a new cache entry instead of
  // the stale bitmap Next's optimizer keeps per URL.
  const chefPhotos = await chefPhotoSources();

  return (
    // `isolate` keeps the negative-z backdrop inside this stacking context, so
    // it paints above the body background instead of disappearing behind it.
    <div className="relative isolate">
      <a
        href="#utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-canvas"
      >
        Lompat ke konten utama
      </a>

      <VelarisBackdrop />

      <Header />
      <main id="utama">
        <Hero />
        <HowItWorks />
        <ChefTeam photos={chefPhotos} />
        <Dimensions />
        <ReportPreview />
        <Pricing />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
