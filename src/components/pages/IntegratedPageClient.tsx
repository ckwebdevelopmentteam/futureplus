"use client";

import { AppearOnMount } from "@/components/motion/MotionPrimitives";
import { CTABanner } from "@/components/sections/CTABanner";
import { PartnerSchoolsMarquee } from "@/components/sections/PartnerSchoolsMarquee";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";

export function IntegratedPageClient() {
  return (
    <>
      {/* 1. INTEGRATED SCHOOLS HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "var(--bp-cream)" }}
      >
        <div className="bp-container flex flex-col items-center text-center pb-[36px] md:pb-[50px]">
          <div className="max-w-[920px] w-full flex flex-col items-center gap-[22px] md:gap-[28px]">
            <AppearOnMount delay={0.15} y={30}>
              <PillBadge text="Future+ Integrated Schools" bg="#ffffff" />
            </AppearOnMount>

            <AppearOnMount delay={0.28} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[18px] gap-y-1">
                <span>Schools</span>
                <span>Creating</span>
                <span>More</span>
                <HighlightWord>Opportunities</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount delay={0.36} y={30} className="max-w-[660px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                Future+ Foundery welcomes partner schools across Kerala and India
                that want to complement academic education with structured
                future-oriented learning.
              </p>
            </AppearOnMount>

            <AppearOnMount delay={0.42} y={30}>
              <TactileButton href="/schools#partnership" variant="primary">
                Become a Future+ Integrated School
              </TactileButton>
            </AppearOnMount>
          </div>
        </div>

        <WaveDivider variant="default" />
      </section>

      {/* 2. SEARCHABLE PARTNER SCHOOLS DIRECTORY */}
      <PartnerSchoolsMarquee mode="searchable" bgColor="var(--bp-cream)" />

      {/* 3. CTA */}
      <CTABanner variant="school" />
    </>
  );
}
