"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HOME_FEATURES,
  HOME_LEVELS,
  HOME_STEPS,
  PROGRAMS,
  SITE_ASSETS,
} from "@/data/site-data";
import {
  AnimatedStat,
  AppearOnMount,
  FRAMER_TWEEN,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { ArcTextMarquee } from "@/components/ui/ArcTextMarquee";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { TeamSection } from "@/components/sections/TeamSection";
import { OnlineSection } from "@/components/sections/OnlineSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CTABanner } from "@/components/sections/CTABanner";

const STEP_COLORS = [
  { bg: "#c9e0f2", border: "#5488b2", shadow: "4px 4px 0px 0px #5488b2" },
  { bg: "#d6e59a", border: "#a0af64", shadow: "4px 4px 0px 0px #a0af64" },
  { bg: "#f6d7e8", border: "#be8fa9", shadow: "4px 4px 0px 0px #be8fa9" },
];

const MotionLink = motion.create(Link);

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] bg-[#f4f0e5] overflow-hidden">
        <div className="bp-container flex flex-col items-center text-center">
          <div className="max-w-[820px] w-full flex flex-col items-center gap-[24px] md:gap-[30px]">
            <AppearOnMount delay={0.2} y={30}>
              <PillBadge
                text="All ages & levels - In-center & online"
                bg="#f6d7e8"
              />
            </AppearOnMount>

            <AppearOnMount delay={0.35} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>Learning</span>
                <span>that</span>
                <span>fits</span>
                <span>the</span>
                <HighlightWord>Learner</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount
              delay={0.35}
              y={30}
              className="flex flex-wrap items-center justify-center gap-[14px] md:gap-[16px]"
            >
              <TactileButton href="/contact" variant="primary">
                Try a free session
              </TactileButton>
              <TactileButton href="/program" variant="white">
                Browse programs
              </TactileButton>
            </AppearOnMount>
          </div>
        </div>

        {/* Hero Photo Row + Curved ArcText Ribbon */}
        <div className="relative w-full mt-[20px] md:mt-[30px]">
          {/* Curved scrolling marquee passing behind the hero photos */}
          <motion.div
            initial={{ opacity: 0.001, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...FRAMER_TWEEN, delay: 0.28 }}
            className="absolute top-1/2 -translate-y-1/2 left-[-80px] right-[-80px] z-0 pointer-events-none"
          >
            <ArcTextMarquee height={220} />
          </motion.div>

          {/* 3 Tilted Photo Cards */}
          <AppearOnMount
            delay={0.5}
            y={30}
            className="relative z-10 max-w-[1780px] mx-auto px-[20px] md:px-[30px] pt-[30px] md:pt-[50px] pb-[40px] md:pb-[60px]"
          >
            <div className="grid grid-cols-2 md:flex items-center justify-between gap-[20px] md:gap-0">
              {/* Left Card + Smiley sticker */}
              <div className="relative flex justify-center md:justify-start md:flex-1 md:pt-[110px] md:pl-[10px] order-2 md:order-1">
                <div className="relative w-full max-w-[150px] md:max-w-[180px]">
                  <img
                    src={SITE_ASSETS.heroSmiley}
                    alt=""
                    aria-hidden="true"
                    className="hidden md:block pointer-events-none select-none absolute -top-[70px] right-[-40px] w-[80px] h-auto z-20"
                  />
                  <div className="rounded-[20px] overflow-hidden aspect-[259/313] -rotate-[5deg] md:-rotate-[4deg] shadow-sm">
                    <img
                      src={SITE_ASSETS.heroLeft}
                      alt="Young student learning at desk"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Center Featured Card */}
              <div className="col-span-2 md:flex-1 flex justify-center order-1 md:order-2">
                <div className="w-full max-w-[240px] md:max-w-[370px] rounded-[20px] overflow-hidden aspect-[553/662] -rotate-[4deg] shadow-md">
                  <img
                    src={SITE_ASSETS.heroCenter}
                    alt="Smiling student holding notebooks in library"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Card + Clover sticker */}
              <div className="relative flex justify-center md:justify-end md:flex-1 md:pr-[10px] order-3">
                <div className="relative w-full max-w-[150px] md:max-w-[180px]">
                  <img
                    src={SITE_ASSETS.heroClover}
                    alt=""
                    aria-hidden="true"
                    className="hidden md:block pointer-events-none select-none absolute -top-[46px] -left-[28px] w-[80px] h-auto -z-10 rotate-[4deg]"
                  />
                  <div className="rounded-[20px] overflow-hidden aspect-[259/313] rotate-[4deg] shadow-sm">
                    <img
                      src={SITE_ASSETS.heroRight}
                      alt="Parent and student studying together"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </AppearOnMount>
        </div>

        {/* Scallop Wave Transition into Program section */}
        <WaveDivider variant="gray" />
      </section>

      {/* 2. PROGRAM SECTION */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll
            delay={0.2}
            className="flex flex-col md:flex-row md:items-end justify-between gap-[20px]"
          >
            <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
              <span>Pick</span>
              <span>a</span>
              <HighlightWord>program</HighlightWord>
            </h2>
            <TactileButton href="/program" variant="primary">
              All programs
            </TactileButton>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[24px] md:gap-[30px]">
            {PROGRAMS.map((program, idx) => (
              <RevealOnScroll key={program.slug} delay={0.4 + idx * 0.15}>
                <ProgramCard program={program} variant="stacked" />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COUNTER SECTION */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          {/* Top Centered Heading + Story Button */}
          <div className="flex flex-col items-center text-center gap-[24px] md:gap-[30px] max-w-[920px] mx-auto">
            <RevealOnScroll delay={0.2}>
              <h3 className="bp-h3-lead m-0">
                Building strong academic foundations through personalized{" "}
                <span className="text-[#497e64]">learning experiences</span>
              </h3>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <TactileButton href="/about" variant="white">
                Our story
              </TactileButton>
            </RevealOnScroll>
          </div>

          {/* Bottom 2-Column Stats + Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] lg:gap-0 items-stretch">
            {/* Dark Forest Green Stats Card */}
            <RevealOnScroll
              delay={0.4}
              className="flex flex-col justify-between rounded-[20px] p-[24px] md:p-[36px] xl:p-[48px] gap-[40px] md:gap-[60px]"
              style={{ backgroundColor: "#1b3428" }}
            >
              <div className="flex flex-col gap-[28px] md:gap-[36px]">
                {/* Row 1: Default */}
                <div className="flex items-center justify-between gap-[20px] pb-[14px] border-b border-white/10">
                  <span className="bp-stat text-[#f4f0e5]">
                    <AnimatedStat value="900+" />
                  </span>
                  <p className="bp-body text-right m-0 text-[#f4f0e5]">
                    Learners since 2018
                  </p>
                </div>

                {/* Row 2: Flip */}
                <div className="flex items-center justify-between gap-[20px] pb-[14px] border-b border-white/10">
                  <p className="bp-body text-left m-0 text-[#f4f0e5]">
                    Improve within one term
                  </p>
                  <span className="bp-stat text-[#f4f0e5] text-right">
                    <AnimatedStat value="92%" />
                  </span>
                </div>

                {/* Row 3: Default */}
                <div className="flex items-center justify-between gap-[20px] pb-[14px] border-b border-white/10">
                  <span className="bp-stat text-[#f4f0e5]">
                    <AnimatedStat value="4.9/5" />
                  </span>
                  <p className="bp-body text-right m-0 text-[#f4f0e5]">
                    Rating across 300+ reviews
                  </p>
                </div>
              </div>

              <div>
                <PillBadge
                  text="Trusted by families. Proven by student success."
                  bg="#f4f0e5"
                />
              </div>
            </RevealOnScroll>

            {/* Right Photo */}
            <RevealOnScroll
              delay={0.5}
              className="lg:-ml-[20px] lg:my-[20px] z-10"
            >
              <div className="rounded-[20px] overflow-hidden w-full h-full min-h-[320px] aspect-[800/910] lg:aspect-auto">
                <img
                  src={SITE_ASSETS.counterImage}
                  alt="Tutor mentoring student at desk"
                  className="w-full h-full object-cover rounded-[20px]"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (STEP) SECTION */}
      <section className="w-full pb-[80px] md:pb-[100px] xl:pb-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[60px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[100px] items-start">
            {/* Left Column: Heading + Photo */}
            <div className="flex flex-col gap-[30px] md:gap-[40px] lg:pr-[30px]">
              <RevealOnScroll delay={0.2} className="flex flex-col gap-[16px]">
                <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                  <span>How</span>
                  <span>it</span>
                  <HighlightWord>works</HighlightWord>
                </h2>
                <p className="bp-body m-0 max-w-[460px]" style={{ color: "#45564b" }}>
                  Three steps, three weeks from first meeting to a plan you can
                  actually see progress on.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay={0.3}>
                <div className="rounded-[20px] overflow-hidden aspect-[800/450] w-full">
                  <img
                    src={SITE_ASSETS.stepImage}
                    alt="Mentor explaining lesson with students"
                    className="w-full h-full object-cover rounded-[20px]"
                  />
                </div>
              </RevealOnScroll>
            </div>

            {/* Right Column: 3 Step Cards */}
            <div className="flex flex-col gap-[24px]">
              {HOME_STEPS.map((item, idx) => {
                const badge = STEP_COLORS[idx];
                return (
                  <RevealOnScroll key={item.step} delay={0.25 + idx * 0.12}>
                    <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[20px] md:p-[30px] flex items-start gap-[20px] md:gap-[30px]">
                      <div
                        className="w-[40px] md:w-[48px] aspect-square rounded-[10px] border flex items-center justify-center shrink-0 bp-body text-[#14261d]"
                        style={{
                          backgroundColor: badge.bg,
                          borderColor: badge.border,
                          boxShadow: badge.shadow,
                        }}
                      >
                        {item.step}
                      </div>

                      <div className="flex flex-col gap-[6px]">
                        <div className="flex flex-wrap items-baseline gap-x-[6px]">
                          <h3 className="bp-card-title text-[#14261d] m-0">
                            {item.title}
                          </h3>
                          <span className="bp-body italic text-[#45564b]">
                            {item.suffix}
                          </span>
                        </div>
                        <p className="bp-body m-0" style={{ color: "#45564b" }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>

          {/* Bottom Pink 4-Feature Bar */}
          <RevealOnScroll delay={0.4}>
            <div
              className="rounded-[20px] p-[20px] md:p-[30px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] md:gap-[30px]"
              style={{ backgroundColor: "#f6d7e8" }}
            >
              {HOME_FEATURES.map((feat) => (
                <div key={feat.title} className="flex items-start gap-[12px]">
                  <img
                    src={SITE_ASSETS.stepIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-[18px] h-[18px] mt-[4px] shrink-0"
                  />
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="bp-label-display text-[#14261d] m-0">
                      {feat.title}
                    </h3>
                    <p className="bp-body m-0" style={{ color: "#45564b" }}>
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. TEAM SECTION (SKY BLUE) */}
      <TeamSection bgColor="#c9e0f2" />

      {/* 6. LEVELS SECTION */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll
            delay={0.2}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]"
          >
            <div className="flex flex-col gap-[12px]">
              <PillBadge text="Levels" bg="#f6d7e8" />
              <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                <span>Start</span>
                <span>where</span>
                <HighlightWord>you are</HighlightWord>
              </h2>
            </div>

            <p
              className="bp-body m-0 max-w-[460px] lg:text-right"
              style={{ color: "#45564b" }}
            >
              Every learner is different. In the free first session we find the
              right starting point then move at a pace that fits.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[30px]">
            {HOME_LEVELS.map((lvl, idx) => (
              <RevealOnScroll key={lvl.title} delay={0.3 + idx * 0.1}>
                <MotionLink
                  href="/program"
                  initial="rest"
                  whileHover="hover"
                  className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[20px] md:p-[30px] flex items-center justify-between gap-[20px] h-full"
                >
                  <div className="flex items-start gap-[16px] md:gap-[24px]">
                    <div
                      className="w-[46px] h-[46px] md:w-[58px] md:h-[58px] rounded-[10px] border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: lvl.iconBg,
                        borderColor: lvl.accent,
                        boxShadow: `4px 4px 0px 0px ${lvl.accent}`,
                      }}
                    >
                      <img
                        src={lvl.icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[22px] md:w-[28px] h-auto"
                      />
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <h3 className="bp-card-title-lg text-[#14261d] m-0">
                        {lvl.title}
                      </h3>
                      <p className="bp-body m-0" style={{ color: "#45564b" }}>
                        {lvl.description}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    variants={{
                      rest: { backgroundColor: "#1b3428" },
                      hover: { backgroundColor: "#e8722c" },
                    }}
                    transition={FRAMER_TWEEN}
                    className="w-[40px] h-[40px] md:w-[46px] md:h-[46px] rounded-full flex items-center justify-center shrink-0"
                  >
                    <img
                      src={SITE_ASSETS.arrowRightLight}
                      alt=""
                      aria-hidden="true"
                      className="w-[14px] h-auto"
                    />
                  </motion.div>
                </MotionLink>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ONLINE SECTION (LIME GREEN) */}
      <OnlineSection variant="home" />

      {/* 8. TESTIMONIALS SECTION */}
      <TestimonialSection showBottomPill />

      {/* 9. PRICING SECTION (WARM STONE) */}
      <PricingSection />

      {/* 10. FAQs SECTION */}
      <FaqSection />

      {/* 11. CTA BANNER (SOFT PEACH) */}
      <CTABanner variant="home" />
    </>
  );
}
