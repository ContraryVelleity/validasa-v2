"use client";

import { useCallback, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CursorHold01Icon } from "@hugeicons/core-free-icons";

import AnimatedContent from "@/components/animated-content/animated-content";
import { ChefDetail } from "@/components/chef-detail";
import ProfileCard from "@/components/profile-card/profile-card";
import { SectionHead } from "@/components/sections";
import { chefs, type Chef } from "@/lib/chefs";

export function ChefTeam({ photos }: { photos: Record<string, string> }) {
  const [active, setActive] = useState<{ chef: Chef; src: string } | null>(null);
  const close = useCallback(() => setActive(null), []);
  const srcFor = (chef: Chef) => photos[chef.photo] ?? `/foto-chef/${chef.photo}`;

  return (
    <section id="chef" className="container-page scroll-mt-20 py-14 sm:py-20">
      <SectionHead
        eyebrow="Panel penilai"
        title="Lima chef, lima latar dapur."
        lede="Setiap chef menilai sendiri-sendiri tanpa melihat skor chef lain. Yang mereka terima hanya sampelnya, tanpa merek dan tanpa identitas pengaju."
      />

      <p className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] text-ink-faint">
        <HugeiconsIcon icon={CursorHold01Icon} size={13} aria-hidden />
        Tahan satu detik pada kartu untuk membaca latar belakang dan pengalaman chef.
      </p>

      {/* Five across when the column fits; below that a centred 3 + 2. Six
          tracks with two-column cards makes the second row sit flush in the
          middle, which a three-track grid cannot do. */}
      <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 md:grid-cols-6 lg:grid-cols-5">
        {chefs.map((chef, index) => (
          <li
            key={chef.name}
            className={`${
              index === 4
                ? "max-md:col-span-2 max-md:mx-auto max-md:w-[calc(50%-0.3125rem)]"
                : ""
            } md:col-span-2 lg:col-span-1 ${
              index === 3 ? "md:col-start-2 lg:col-start-auto" : ""
            }`}
          >
            <AnimatedContent
              distance={16}
              duration={0.6}
              ease="power2.out"
              delay={0.06 * index}
              threshold={0.1}
              className="h-full"
            >
              <ProfileCard
                name={chef.name}
                handle={`${chef.age} tahun`}
                status={chef.specialty}
                avatarUrl={srcFor(chef)}
                avatarAlt={`Foto ${chef.name}`}
                avatarPosition={chef.photoFocus}
                radius={16}
                holo={0.5}
                glare={0.4}
                tiltStrength={8}
                parallax={6}
                holdDelay={1000}
                onHold={() => setActive({ chef, src: srcFor(chef) })}
              />
            </AnimatedContent>
          </li>
        ))}
      </ul>

      {active ? <ChefDetail chef={active.chef} src={active.src} onClose={close} /> : null}
    </section>
  );
}
