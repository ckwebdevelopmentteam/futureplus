"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BASIC_FOUNDATION_PROGRAMME,
  COURSE_TRACKS,
  FUTURE_SCANNING,
  GENERAL_FAQS,
  PATHWAY_STAGES,
  SITE_ASSETS,
  SITE_CONFIG,
  WHY_START_EARLY_PILLARS,
  courseDirectoryHref,
} from "@/data/site-data";
import {
  AnimatedStat,
  AppearOnMount,
  FRAMER_TWEEN,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { ArcTextMarquee } from "@/components/ui/ArcTextMarquee";
import { CourseIcon } from "@/components/ui/CourseIcon";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { CourseDirectorySection } from "@/components/sections/CourseDirectorySection";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FlipCardsSection } from "@/components/sections/FlipCardsSection";
import { FoundersMissionSection } from "@/components/sections/FoundersMissionSection";
import { PartnerSchoolsMarquee } from "@/components/sections/PartnerSchoolsMarquee";
import { StemKitsSection } from "@/components/sections/StemKitsSection";

const MotionLink = motion.create(Link);

export function HomePageClient() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#f4f0e5] pt-[88px] md:pt-[120px] xl:pt-[136px]">
        <div className="bp-container flex flex-col items-center gap-4 text-center md:gap-5">
          <PillBadge
            text={`Foundation courses · ${SITE_CONFIG.foundationClassRange}`}
            bg="var(--bp-secondary-soft)"
          />

          <h1 className="bp-h1 m-0 -mb-3 text-[clamp(1.875rem,8.5vw,2.5rem)] leading-[1.04] sm:text-[clamp(2.75rem,6.7vw,5.5rem)] md:-mb-2">
            Help your child{" "}
            <span className="block">
              discover{" "}
              <HighlightWord className="whitespace-nowrap">
                what’s next.
              </HighlightWord>
            </span>
          </h1>

          <p className="bp-body m-0 max-w-[43ch] text-pretty text-[16px] md:text-[18px]">
            Explore future careers and build practical skills through live online
            classes and hands-on projects.
          </p>

          <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-4">
            <TactileButton href="/contact?type=parent" variant="primary">
              Enrol Your Child
            </TactileButton>
            <Link
              href={courseDirectoryHref()}
              className="bp-body-medium inline-flex min-h-11 items-center px-2 text-secondary underline underline-offset-4 hover:text-[var(--bp-secondary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Explore 15 Courses <span className="ml-1" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="relative mt-2 w-full md:mt-6">
          <div className="pointer-events-none absolute -inset-x-20 bottom-0 z-0 md:top-[60%] md:bottom-auto md:-translate-y-1/2">
            <ArcTextMarquee bgColor="var(--bp-secondary)" height={220} />
          </div>

          <AppearOnMount
            delay={0.08}
            y={12}
            className="relative z-10 mx-auto max-w-[1780px] px-[20px] pb-5 md:px-[30px] md:pt-6 md:pb-8"
          >
            <div className="grid grid-cols-2 md:flex items-center justify-between gap-[20px] md:gap-0">
              {/* Left Card */}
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
                      alt="School student exploring future-ready topics online"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Center Featured Card */}
              <div className="col-span-2 md:flex-1 flex justify-center order-1 md:order-2">
                <div className="w-[min(56vw,15rem)] md:w-full md:max-w-[370px] rounded-[20px] overflow-hidden aspect-[553/662] -rotate-[4deg] shadow-md">
                  <img
                    src={SITE_ASSETS.heroCenter}
                    alt="Two students holding their books"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Card */}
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
                      alt="Parent and child discovering interests together"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </AppearOnMount>
        </div>

        <div className="bp-container relative z-10 flex justify-center pb-5 md:pb-8">
          <Link
            href="/schools#partnership"
            className="bp-body-medium inline-flex min-h-11 items-center px-2 text-secondary underline underline-offset-4 hover:text-[var(--bp-secondary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Partner With Us
          </Link>
        </div>

        <WaveDivider variant="gray" />
      </section>

      {/* 2. FOUR FUTURE TRACKS OVERVIEW (WARM STONE) */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll
            delay={0.18}
            className="flex flex-col md:flex-row md:items-end justify-between gap-[20px]"
          >
            <div className="flex flex-col gap-[10px]">
              <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                <span>15</span>
                <span>Industry</span>
                <HighlightWord>Foundations</HighlightWord>
              </h2>
              <p className="bp-body m-0 max-w-[620px]" style={{ color: "#45564b" }}>
                Four signature learning tracks covering AI, space, business,
                languages, civil services, aviation and defence — designed for
                Classes 5–10 exploration.
              </p>
            </div>
            <TactileButton href={courseDirectoryHref()} variant="primary">
              All 15 courses
            </TactileButton>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[24px] md:gap-[30px]">
            {COURSE_TRACKS.map((track, idx) => (
              <RevealOnScroll key={track.id} delay={0.25 + idx * 0.12}>
                <MotionLink
                  href={courseDirectoryHref(track.id)}
                  initial="rest"
                  whileHover="hover"
                  className="group flex flex-col justify-between rounded-[16px] overflow-hidden p-[18px] md:p-[20px] h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                  style={{ backgroundColor: track.cardBg }}
                >
                  <div className="flex flex-col justify-between pb-[22px]">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className="w-[46px] h-[46px] rounded-[10px] pt-[1px] pl-[1px] flex items-start justify-start shrink-0"
                        style={{ backgroundColor: track.accentShadow }}
                      >
                        <div className="w-[42px] h-[42px] rounded-[9px] bg-white flex items-center justify-center">
                          <CourseIcon
                            name={track.iconName}
                            className="w-[20px] h-[20px]"
                          />
                        </div>
                      </div>
                      <span className="inline-flex rounded-full bg-white/85 px-[10px] py-[3px] text-[12px] font-semibold text-[#14261d]">
                        {track.courseCountLabel}
                      </span>
                    </div>

                    <div className="flex flex-col gap-[8px] pt-[18px]">
                      <h3 className="bp-card-title-lg text-[#14261d] m-0 leading-[1.15]">
                        {track.title}
                      </h3>
                      <p
                        className="bp-body m-0 line-clamp-3 text-[15px]"
                        style={{ color: "#45564b" }}
                      >
                        {track.description}
                      </p>
                      <span className="text-[13px] font-semibold text-[#14261d] pt-[4px]">
                        {track.headlineMetric}
                      </span>
                    </div>
                  </div>

                  <div className="relative rounded-[10px] overflow-hidden w-full aspect-[1.45/1]">
                    <motion.img
                      src={track.cardImage}
                      alt={track.title}
                      variants={{
                        rest: { scale: 1 },
                        hover: { scale: 1.06 },
                      }}
                      transition={FRAMER_TWEEN}
                      className="w-full h-full object-cover rounded-[10px]"
                    />
                  </div>
                  <span className="bp-body-medium mt-4 inline-flex items-center gap-2 text-secondary underline underline-offset-4">
                    View courses <span aria-hidden="true">→</span>
                  </span>
                </MotionLink>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY START EARLY + IMPACT COUNTER SECTION (CREAM) */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[140px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[54px]">
          <div className="flex flex-col items-center text-center gap-[20px] md:gap-[26px] max-w-[960px] mx-auto">
            <RevealOnScroll delay={0.15}>
              <PillBadge text="Why Start Early?" bg="#ffffff" />
            </RevealOnScroll>
            <RevealOnScroll delay={0.22}>
              <h2 className="bp-h3-lead m-0">
                Why should children wait until college to{" "}
                <span className="fp-gradient-text-readable">discover their future?</span>
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={0.28} className="max-w-[700px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                Many students spend years studying without a chance to explore
                the industries and technologies that may shape their future.
                Starting early gives children time to explore, discover and
                develop — and gives parents the joy of watching a real interest
                grow.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.32} className="flex flex-wrap justify-center gap-[12px]">
              <TactileButton href="/parents" variant="primary">
                For Parents
              </TactileButton>
              <TactileButton href="/about" variant="gray">
                About Future+ Foundery
              </TactileButton>
            </RevealOnScroll>
          </div>

          {/* 2-Column Impact Stats + Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] lg:gap-0 items-stretch">
            <RevealOnScroll
              delay={0.3}
              className="flex flex-col justify-between rounded-[20px] p-[24px] md:p-[36px] xl:p-[48px] gap-[40px]"
              style={{ backgroundColor: "var(--bp-secondary)" }}
            >
              <div className="flex flex-col gap-[28px] md:gap-[34px]">
                <div className="flex items-center justify-between gap-[20px] pb-[14px] border-b border-white/10">
                  <span className="bp-stat text-[#f4f0e5]">
                    <AnimatedStat value="15" />
                  </span>
                  <p className="bp-body text-right m-0 text-[#f4f0e5]">
                    Industry foundations across AI, space, aviation &amp; business
                  </p>
                </div>

                <div className="flex items-center justify-between gap-[20px] pb-[14px] border-b border-white/10">
                  <p className="bp-body text-left m-0 text-[#f4f0e5]">
                    Structured progression from Exploration to Real Industry Learning
                  </p>
                  <span className="bp-stat text-[#f4f0e5] text-right shrink-0">
                    <AnimatedStat value="4" /> Stages
                  </span>
                </div>

                <div className="flex items-center justify-between gap-[20px] pb-[14px] border-b border-white/10">
                  <span className="bp-stat text-[#d6e59a]">
                    Classes 5–10
                  </span>
                  <p className="bp-body text-right m-0 text-[#f4f0e5]">
                    Basic Foundation &amp; School Partnerships for every child
                  </p>
                </div>
              </div>

              <div>
                <PillBadge
                  text="Confident, curious and ready to explore — Classes 5–10"
                  bg="#f4f0e5"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll
              delay={0.4}
              className="lg:-ml-[20px] lg:my-[20px] z-10"
            >
              <div className="rounded-[20px] overflow-hidden w-full h-full min-h-[320px] aspect-[800/910] lg:aspect-auto">
                <img
                  src={SITE_ASSETS.counterImage}
                  alt="Mentor guiding school student during live foundation learning"
                  className="w-full h-full object-cover rounded-[20px]"
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* 6 Why-Start-Early Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px] md:gap-[24px]">
            {WHY_START_EARLY_PILLARS.map((item, idx) => (
              <RevealOnScroll key={item.num} delay={0.18 + idx * 0.06}>
                <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[22px] md:p-[26px] flex items-start gap-[16px] h-full">
                  <div
                    className="w-[42px] h-[42px] rounded-[10px] border flex items-center justify-center shrink-0 bp-body-medium text-[#14261d]"
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.accent,
                      boxShadow: `3px 4px 0px 0px ${item.accent}`,
                    }}
                  >
                    {item.num}
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="bp-card-title text-[#14261d] m-0">
                      {item.title}
                    </h3>
                    <p className="bp-body text-[15px] m-0" style={{ color: "#45564b" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={0.2}>
            <p className="bp-card-title text-center text-[#14261d] m-0 max-w-[780px] mx-auto">
              We cannot predict every child&apos;s future.{" "}
              <span className="fp-gradient-text-readable">
                But we can give every child more opportunities to prepare for it.
              </span>
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. INTERACTIVE MYTH-BUSTER FLIP CARDS */}
      <FlipCardsSection />

      {/* 5. 4-STAGE LEARNING PATHWAY + BASIC FOUNDATION PROGRAMME */}
      <section
        id="pathway"
        className="w-full py-[80px] md:py-[100px] xl:py-[140px] bg-[#f4f0e5]"
      >
        <div className="bp-container flex flex-col gap-[44px] md:gap-[60px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[80px] items-start">
            {/* Left Column: Heading + Photo */}
            <div className="flex flex-col gap-[30px] md:gap-[40px]">
              <RevealOnScroll delay={0.18} className="flex flex-col gap-[16px]">
                <PillBadge text="Progressive 4-Stage Learning Pathway" bg="#ffffff" />
                <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                  <span>Explore.</span>
                  <span>Discover.</span>
                  <span>Develop.</span>
                  <HighlightWord>Apply.</HighlightWord>
                </h2>
                <p className="bp-body m-0 max-w-[480px]" style={{ color: "#45564b" }}>
                  Students begin with low-pressure exploration and continue into
                  deeper learning as their real interests develop.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay={0.28}>
                <div className="rounded-[20px] overflow-hidden aspect-[4/3] w-full shadow-xs border border-[rgba(20,38,29,0.12)]">
                  <img
                    src={SITE_ASSETS.stepImage}
                    alt="Indian middle-school students collaborating on a robotics project at a study table"
                    className="w-full h-full object-cover rounded-[20px]"
                  />
                </div>
              </RevealOnScroll>
            </div>

            {/* Right Column: 4 Progressive Stage Cards */}
            <div className="flex flex-col gap-[20px]">
              {PATHWAY_STAGES.map((stage, idx) => (
                <RevealOnScroll key={stage.step} delay={0.2 + idx * 0.1}>
                  <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[20px] md:p-[26px] flex items-start gap-[18px] md:gap-[24px]">
                    <div
                      className="w-[44px] md:w-[48px] aspect-square rounded-[10px] border flex items-center justify-center shrink-0 bp-body-medium text-[#14261d]"
                      style={{
                        backgroundColor: stage.badge.bg,
                        borderColor: stage.badge.border,
                        boxShadow: stage.badge.shadow,
                      }}
                    >
                      {stage.step}
                    </div>

                    <div className="flex flex-col gap-[8px] flex-1">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.06em] fp-gradient-text-readable">
                        {stage.eyebrow}
                      </span>
                      <div className="flex flex-wrap items-baseline gap-x-[8px]">
                        <h3 className="bp-card-title text-[#14261d] m-0">
                          {stage.title}
                        </h3>
                        <span className="bp-body italic text-[14px] text-[#45564b]">
                          {stage.suffix}
                        </span>
                      </div>
                      <p className="bp-body text-[15px] m-0" style={{ color: "#45564b" }}>
                        {stage.description}
                      </p>
                      <div className="flex flex-wrap gap-[8px] pt-[4px]">
                        {stage.facts.map((fact) => (
                          <span
                            key={fact}
                            className="inline-flex rounded-full bg-[#f4f0e5] px-[12px] py-[4px] text-[13px] font-medium text-[#14261d]"
                          >
                            {fact}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Bottom Pink Basic Foundation Programme Card */}
          <RevealOnScroll delay={0.35}>
            <div
              className="rounded-[24px] p-[24px] md:p-[40px] border border-[#be8fa9] flex flex-col lg:flex-row lg:items-center justify-between gap-[30px]"
              style={{
                backgroundColor: "#f0c9df",
                boxShadow: "4px 6px 0px 0px #be8fa9",
              }}
            >
              <div className="flex flex-col gap-[16px] max-w-[760px]">
                <PillBadge text={BASIC_FOUNDATION_PROGRAMME.durationSub} bg="#ffffff" />
                <h3 className="bp-card-title-lg text-[#14261d] m-0 text-[26px] md:text-[34px]">
                  {BASIC_FOUNDATION_PROGRAMME.title} —{" "}
                  <span className="fp-gradient-text-readable">
                    {BASIC_FOUNDATION_PROGRAMME.subtitle}
                  </span>
                </h3>
                <p className="bp-body m-0 text-[#14261d]">
                  {BASIC_FOUNDATION_PROGRAMME.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[12px] pt-[6px]">
                  {BASIC_FOUNDATION_PROGRAMME.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-[8px]">
                      <img
                        src={SITE_ASSETS.checkIcon}
                        alt=""
                        aria-hidden="true"
                        className="w-[16px] h-[16px] shrink-0"
                      />
                      <span className="bp-body-medium text-[15px] text-[#14261d]">
                        {b}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-[14px] shrink-0">
                <div className="rounded-[18px] bg-white px-[24px] py-[16px] text-center w-full lg:w-auto">
                  <span className="block text-[12px] uppercase tracking-[0.06em] text-[#45564b] font-semibold">
                    Programme length
                  </span>
                  <span className="font-display font-bold text-[34px] text-[#14261d]">
                    {BASIC_FOUNDATION_PROGRAMME.durationLabel}
                  </span>
                </div>
                <TactileButton
                  href="/contact?type=parent"
                  variant="primary"
                  className="w-full lg:w-auto"
                >
                  Register Now
                </TactileButton>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. 100% FREE FUTURE+ SCANNING (LIME GREEN — BrightPath OnlineSection layout) */}
      <section
        id="scanning"
        className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
        style={{ backgroundColor: "#cddd8b" }}
      >
        <div className="bp-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[70px] items-center">
            {/* Left Photo */}
            <RevealOnScroll delay={0.18} className="lg:col-span-5">
              <div className="rounded-[20px] overflow-hidden aspect-[800/660] w-full shadow-sm">
                <img
                  src={SITE_ASSETS.onlineImage}
                  alt="Future+ Scanning live online session with specialist guidance"
                  className="w-full h-full object-cover rounded-[20px]"
                />
              </div>
            </RevealOnScroll>

            {/* Right Content */}
            <div className="lg:col-span-7 flex flex-col gap-[26px]">
              <RevealOnScroll delay={0.25} className="flex flex-col gap-[14px]">
                <div className="inline-flex items-center gap-[10px] rounded-full bg-white px-[18px] py-[7px] w-fit border border-[#0866F5]/30">
                  <span className="w-[8px] h-[8px] rounded-full fp-gradient-bg" />
                  <span className="font-display font-bold text-[14px] fp-gradient-text">
                    {FUTURE_SCANNING.badge}
                  </span>
                  <span className="bp-body-medium text-[14px] text-[#14261d]">
                    · Future+ Scanning Guidance
                  </span>
                </div>

                <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                  <span>Every</span>
                  <span>Child</span>
                  <span>Has</span>
                  <span>a</span>
                  <HighlightWord>Future</HighlightWord>
                </h2>

                <p className="bp-body m-0" style={{ color: "#14261d" }}>
                  {FUTURE_SCANNING.lead}
                </p>
                <p
                  className="bp-body-medium m-0 rounded-[16px] bg-white/80 p-[18px] border border-[rgba(20,38,29,0.12)]"
                  style={{ color: "#14261d" }}
                >
                  {FUTURE_SCANNING.highlight}
                </p>
              </RevealOnScroll>

              {/* 4 What Will You Discover Outcomes */}
              <RevealOnScroll
                delay={0.35}
                className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]"
              >
                {FUTURE_SCANNING.outcomes.map((out) => (
                  <div
                    key={out.title}
                    className="rounded-[16px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] p-[16px] flex flex-col gap-[4px]"
                  >
                    <h3 className="bp-label-display text-[#14261d] m-0">
                      {out.title}
                    </h3>
                    <p
                      className="bp-body text-[14px] m-0"
                      style={{ color: "#45564b" }}
                    >
                      {out.description}
                    </p>
                  </div>
                ))}
              </RevealOnScroll>

              <RevealOnScroll delay={0.42} className="flex flex-wrap items-center gap-[14px]">
                <TactileButton href="/contact?type=scanning" variant="primary">
                  Book Your Free Session
                </TactileButton>
                <span className="bp-body text-[14px] text-[#14261d]">
                  {FUTURE_SCANNING.note}
                </span>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 15 COURSE CARDS SEARCHABLE EXPLORER */}
      <CourseDirectorySection bgColor="#f4f0e5" maxCourses={6} />

      {/* 8. 3 HANDS-ON STEM KITS */}
      <StemKitsSection bgColor="#eae4d3" />

      {/* 9. PARENTS & PRINCIPALS SPLIT + PARTNER SCHOOLS */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[130px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[36px] md:gap-[48px]">
          <RevealOnScroll
            delay={0.15}
            className="flex flex-col items-center text-center gap-[12px] max-w-[780px] mx-auto"
          >
            <PillBadge text="Parents and Schools. Together for Every Child." bg="#ffffff" />
            <h2 className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
              <span>Built</span>
              <span>for</span>
              <span>Families</span>
              <span>&amp;</span>
              <HighlightWord>Principals</HighlightWord>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] md:gap-[30px]">
            {/* Parents Card */}
            <RevealOnScroll delay={0.25}>
              <div
                className="rounded-[24px] p-[28px] md:p-[40px] border border-[#5488b2] flex flex-col justify-between gap-[24px] h-full"
                style={{
                  backgroundColor: "#bcd7ec",
                  boxShadow: "4px 6px 0px 0px #5488b2",
                }}
              >
                <div className="flex flex-col gap-[14px]">
                  <PillBadge text="For Parents" bg="#ffffff" />
                  <h3 className="bp-card-title-lg text-[#14261d] m-0 text-[28px] md:text-[34px]">
                    Don&apos;t Let School Marks Define Your Child&apos;s Future.
                  </h3>
                  <p className="bp-body m-0 text-[#14261d]">
                    Your child can help begin discovering possibilities now — from
                    AI and Space to Aviation, Languages and Business.
                  </p>
                </div>
                <div className="flex flex-wrap gap-[12px]">
                  <TactileButton href="/contact?type=parent" variant="primary">
                    Enrol Your Child
                  </TactileButton>
                  <TactileButton href="/parents" variant="white">
                    Explore for Parents
                  </TactileButton>
                </div>
              </div>
            </RevealOnScroll>

            {/* Principals / Schools Card */}
            <RevealOnScroll delay={0.35}>
              <div
                className="rounded-[24px] p-[28px] md:p-[40px] border border-secondary-edge flex flex-col justify-between gap-[24px] h-full text-[#f4f0e5]"
                style={{
                  backgroundColor: "var(--bp-secondary)",
                  boxShadow: "4px 6px 0px 0px var(--bp-secondary-edge)",
                }}
              >
                <div className="flex flex-col gap-[14px]">
                  <PillBadge text="For School Principals & Management" bg="#cddd8b" />
                  <h3 className="bp-card-title-lg text-[#f4f0e5] m-0 text-[28px] md:text-[34px]">
                    Dear Schools, Your “Yes” Could Become a Part of History.
                  </h3>
                  <p
                    className="bp-body m-0"
                    style={{ color: "rgba(244, 240, 229, 0.86)" }}
                  >
                    School Education + Future Education, inside your own school
                    community. One decision today creates more possibilities for
                    your students tomorrow.
                  </p>
                </div>
                <div className="flex flex-wrap gap-[12px]">
                  <TactileButton href="/schools" variant="white">
                    School Partnerships
                  </TactileButton>
                  <Link
                    href="/integrated"
                    className="bp-body-medium inline-flex min-h-11 items-center px-2 text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    Integrated Schools
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 10. KERALA PARTNER SCHOOLS MARQUEE */}
      <PartnerSchoolsMarquee mode="marquee" bgColor="#eae4d3" />

      {/* 11. FOUNDERS & NATIONAL MISSION */}
      <FoundersMissionSection bgColor="#f4f0e5" />

      {/* 12. FAQS */}
      <FaqSection items={GENERAL_FAQS} />

      {/* 13. FINAL PEACH CTA */}
      <CTABanner variant="home" />
    </>
  );
}
