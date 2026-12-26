"use client";

import {
  BASIC_FOUNDATION_PROGRAMME,
  PARENTS_PILLARS,
  SITE_ASSETS,
} from "@/data/site-data";
import { AppearOnMount, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FlipCardsSection } from "@/components/sections/FlipCardsSection";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";

export function ParentsPageClient() {
  return (
    <>
      {/* 1. PARENTS HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "var(--bp-stone)" }}
      >
        <div className="bp-container pb-[40px] md:pb-[60px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] items-center">
            <div className="lg:col-span-7 flex flex-col gap-[22px] md:gap-[28px]">
              <AppearOnMount delay={0.15} y={30}>
                <PillBadge text="For Parents · Classes 5–10" bg="#f0c9df" />
              </AppearOnMount>

              <AppearOnMount delay={0.25} y={30}>
                <h1 className="bp-h1 m-0 flex flex-wrap items-center gap-x-[14px] md:gap-x-[18px] gap-y-1">
                  <span>Every</span>
                  <span>Child</span>
                  <span>Can</span>
                  <span>Discover</span>
                  <HighlightWord>Potential</HighlightWord>
                </h1>
              </AppearOnMount>

              <AppearOnMount delay={0.34} y={30} className="flex flex-col gap-[12px] max-w-[660px]">
                <p className="bp-card-title text-[#14261d] m-0">
                  Don&apos;t Worry If Your Child Hasn&apos;t Found Their Interest Yet.
                </p>
                <p className="bp-body m-0" style={{ color: "#45564b" }}>
                  Your child may not be a school topper. They may not know which
                  career to choose. They may not yet have discovered what they
                  are capable of doing. That is okay.
                </p>
                <p className="bp-body m-0" style={{ color: "#45564b" }}>
                  Children develop at different rates and have different
                  strengths. Future+ Foundery gives your child a structured way to
                  explore new fields and discover which ones excite them.
                </p>
              </AppearOnMount>

              <AppearOnMount
                delay={0.42}
                y={30}
                className="flex flex-wrap items-center gap-[14px]"
              >
                <TactileButton href="/contact?type=parent" variant="primary">
                  Enrol Your Child
                </TactileButton>
                <TactileButton href="/courses" variant="white">
                  See all 15 courses
                </TactileButton>
              </AppearOnMount>
            </div>

            <AppearOnMount delay={0.32} y={30} className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden aspect-[4/4.4] w-full shadow-sm">
                <img
                  src={SITE_ASSETS.parentsHero}
                  alt="A father and son working together on a small drone at home"
                  className="w-full h-full object-cover"
                />
              </div>
            </AppearOnMount>
          </div>
        </div>

        <WaveDivider variant="default" />
      </section>

      {/* 2. 4 CORE PILLARS FOR PARENTS */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[130px] bg-(--bp-cream)">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll delay={0.18} className="text-center max-w-[820px] mx-auto">
            <h2 className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
              <span>How</span>
              <span>Exploration</span>
              <HighlightWord>Helps</HighlightWord>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[30px]">
            {PARENTS_PILLARS.map((item, idx) => (
              <RevealOnScroll key={item.num} delay={0.22 + idx * 0.1}>
                <div className="rounded-[22px] bg-white border border-[rgba(20,38,29,0.2)] p-[26px] md:p-[32px] flex items-start gap-[20px] h-full">
                  <div
                    className="w-[48px] h-[48px] rounded-[12px] border flex items-center justify-center shrink-0 bp-body-medium text-[#14261d]"
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.accent,
                      boxShadow: `4px 4px 0px 0px ${item.accent}`,
                    }}
                  >
                    {item.num}
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="bp-card-title-lg text-[#14261d] m-0">
                      {item.title}
                    </h3>
                    <p className="bp-body m-0" style={{ color: "#45564b" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Basic Foundation Box */}
          <RevealOnScroll delay={0.3}>
            <div
              className="rounded-[24px] p-[28px] md:p-[44px] border border-[#be8fa9] grid grid-cols-1 lg:grid-cols-12 gap-[28px] items-center"
              style={{
                backgroundColor: "#f0c9df",
                boxShadow: "4px 6px 0px 0px #be8fa9",
              }}
            >
              <div className="lg:col-span-8 flex flex-col gap-[12px]">
                <PillBadge text={BASIC_FOUNDATION_PROGRAMME.durationSub} className="text-balance" />
                <h2 className="bp-card-title-lg text-[#14261d] m-0 text-[28px] md:text-[34px]">
                  {BASIC_FOUNDATION_PROGRAMME.title}
                </h2>
                <p className="bp-body m-0 text-[#14261d]">
                  Your child can choose any one of the 15 available foundation
                  courses. If they discover a field they want to pursue further,
                  they can consider Level 1 Foundation and the advanced learning
                  pathway.
                </p>
                <div className="flex flex-wrap gap-[12px] pt-[6px]">
                  <TactileButton href="/courses" variant="white">
                    See all 15 courses
                  </TactileButton>
                  <TactileButton href="/contact?type=parent" variant="primary">
                    Register Now
                  </TactileButton>
                </div>
              </div>
              <div className="lg:col-span-4 rounded-[18px] bg-white p-[24px] text-center flex flex-col gap-[6px]">
                <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#45564b]">
                  One course of your choice
                </span>
                <span className="font-display font-bold text-[42px] text-[#14261d]">
                  {BASIC_FOUNDATION_PROGRAMME.durationLabel}
                </span>
                <span className="bp-body text-[14px] text-[#45564b]">
                  60 minutes per class · Live online
                </span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 3. INTERACTIVE FLIP CARDS */}
      <FlipCardsSection />

      {/* 4. PARENTS CLOSING CALLOUT + FAQS */}
      <section className="w-full pt-[80px] pb-7 bg-(--bp-cream)">
        <div className="bp-container text-center max-w-[820px] mx-auto flex flex-col items-center gap-[18px]">
          <RevealOnScroll delay={0.18}>
            <h2 className="bp-h2 m-0 text-[36px] md:text-[56px]">
              Your Child&apos;s Future Is Full of Possibilities.
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.25}>
            <p className="bp-body m-0" style={{ color: "#45564b" }}>
              You cannot choose every step of your child&apos;s future for them.
              But you can give them opportunities to explore it.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.32}>
            <TactileButton href="/contact?type=parent" variant="primary">
              Enquire About Enrolment
            </TactileButton>
          </RevealOnScroll>
        </div>
      </section>

      <FaqSection />
      <CTABanner variant="home" />
    </>
  );
}
