"use client";

import { PROGRAMS } from "@/data/site-data";
import { AppearOnMount, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { CTABanner } from "@/components/sections/CTABanner";

export default function ProgramPage() {
  return (
    <>
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[50px] md:gap-[70px]">
          {/* Heading */}
          <div className="max-w-[860px] mx-auto flex flex-col items-center text-center gap-[24px] md:gap-[30px]">
            <AppearOnMount delay={0.2} y={30}>
              <PillBadge text="Vetted twice · Certified educators" bg="#f6d7e8" />
            </AppearOnMount>

            <AppearOnMount delay={0.35} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>Where</span>
                <span>hard</span>
                <span>subjects</span>
                <span>get</span>
                <HighlightWord>easier</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount delay={0.45} y={30} className="max-w-[660px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                We rebuild confidence first, then speed. From number sense to
                calculus, every learner gets a plan built around their actual
                gaps not a generic worksheet pile.
              </p>
            </AppearOnMount>
          </div>

          {/* 4 Horizontal Program Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] md:gap-[30px]">
            {PROGRAMS.map((program, idx) => (
              <RevealOnScroll key={program.slug} delay={0.2 + idx * 0.12}>
                <ProgramCard program={program} variant="horizontal" />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTABanner variant="review" />
    </>
  );
}
