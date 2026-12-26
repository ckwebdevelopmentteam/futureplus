"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  BASIC_FOUNDATION_PROGRAMME,
  COURSE_DIRECTORY_ID,
  COURSE_TRACKS,
  COURSES,
  FUTURE_SCANNING,
  GENERAL_FAQS,
  PATHWAY_STAGES,
  SITE_ASSETS,
  SITE_CONFIG,
  WHY_START_EARLY_PILLARS,
} from "@/data/site-data";
import {
  AnimatedStat,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { InteractiveInfoCard } from "@/components/ui/InteractiveInfoCard";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FlipCardsSection } from "@/components/sections/FlipCardsSection";
import { FounderyHero } from "@/components/sections/FounderyHero";
import { FoundersMissionSection } from "@/components/sections/FoundersMissionSection";
import { PartnerSchoolsMarquee } from "@/components/sections/PartnerSchoolsMarquee";
import { SchoolSpotlight } from "@/components/sections/SchoolSpotlight";
import { StemKitsSection } from "@/components/sections/StemKitsSection";

// Show one course from each track per row on wide screens.
const coursesByTrack = COURSE_TRACKS.map((track) =>
  COURSES.filter((course) => course.trackId === track.id),
);
const foundationCourses = Array.from(
  { length: Math.max(...coursesByTrack.map((track) => track.length)) },
  (_, index) => coursesByTrack.flatMap((track) => track.slice(index, index + 1)),
).flat();

const foundationColors = [
  "#bcd7ec", "#f5ccb0", "#cddd8b", "#f0c9df",
  "#ffe193", "#c6bdee", "#aee1d1", "#ffb9ae",
  "#dcbcef", "#b7dfac", "#f7c4c9", "#a8dce9",
  "#f7dcae", "#bfcdf4", "#d9e8ac",
];

export function HomePageClient() {
  return (
    <>
      <FounderyHero />

      <section id="why-start-early" aria-labelledby="early-title" className="w-full bg-(--bp-section-lavender) py-6 md:py-8 xl:py-10">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[54px]">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <RevealOnScroll className="flex flex-col items-start gap-5">
              <h2 id="early-title" className="font-display text-[clamp(2.25rem,10vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.065em] lg:text-[min(5.75vw,5.5rem)]">
                Why Start <HighlightWord>Early?</HighlightWord>
              </h2>
              <p className="bp-card-title-lg max-w-[30ch] text-balance">
                Why Should Children Wait Until College to Discover Their Future?
              </p>
              <p className="max-w-[52ch] text-base leading-relaxed text-(--bp-sage-muted) md:text-lg">
                Many students spend years studying without a chance to explore
                the industries and technologies that may shape their future.
                They may choose a degree or career without understanding what
                different fields involve.
              </p>
              <p className="bp-card-title max-w-[38ch] text-balance">
                What if children could explore these possibilities while they
                are still at school?
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                <TactileButton href="/parents">For Parents</TactileButton>
                <Link href="/about" className="bp-body-medium inline-flex min-h-11 items-center gap-2 text-secondary underline-offset-4 hover:underline">
                  About Future+ Foundery <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </RevealOnScroll>
            <RevealOnScroll className="relative aspect-[4/3] overflow-hidden rounded-[24px] rounded-bl-[64px] lg:aspect-[7/5] lg:w-full lg:min-h-[370px]">
              <Image
                src={SITE_ASSETS.heroCenter}
                alt="Students fitting wheels and wiring to a model robot"
                fill
                sizes="(min-width: 1460px) 676px, (min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[center_52%]"
              />
            </RevealOnScroll>
          </div>

          {/* 6 Why-Start-Early Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px] md:gap-[24px]">
            {WHY_START_EARLY_PILLARS.map((item, idx) => (
              <RevealOnScroll key={item.num} delay={0.18 + idx * 0.06}>
                <InteractiveInfoCard
                  labelledBy={`pillar-${item.num}`}
                  label={`Highlight ${item.title.toLowerCase()}`}
                  className="fp-pillar-card rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[22px] md:p-[26px] flex items-start gap-[16px] h-full"
                  style={{
                    "--fp-pillar-accent": item.accent,
                    "--fp-pillar-hover-bg": item.bg,
                  } as CSSProperties}
                >
                  <div
                    className="fp-card-badge w-[42px] h-[42px] rounded-[10px] border flex items-center justify-center shrink-0 bp-body-medium text-[#14261d]"
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.accent,
                      boxShadow: `3px 4px 0px 0px ${item.accent}`,
                    }}
                  >
                    {item.num}
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <h3 id={`pillar-${item.num}`} className="bp-card-title text-[#14261d] m-0">
                      {item.title}
                    </h3>
                    <p className="bp-body text-[15px] m-0" style={{ color: "#45564b" }}>
                      {item.description}
                    </p>
                  </div>
                </InteractiveInfoCard>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll className="grid gap-6 rounded-[24px] bg-secondary p-6 text-white sm:grid-cols-3 md:p-8 xl:grid-cols-[repeat(3,1fr)_auto] xl:px-12">
            <div>
              <p className="bp-stat text-[clamp(2rem,4.8vw,3rem)]"><AnimatedStat value="15" /></p>
              <p className="mt-2">Industry foundations to explore</p>
            </div>
            <div>
              <p className="bp-stat text-[clamp(2rem,4.8vw,3rem)]"><AnimatedStat value="4" /> Stages</p>
              <p className="mt-2">From exploration to industry projects</p>
            </div>
            <div>
              <p className="bp-stat text-[clamp(2rem,4.8vw,3rem)] text-[#d6e59a]">{SITE_CONFIG.foundationClassRange}</p>
              <p className="mt-2">Basic Foundation and school partnerships</p>
            </div>
            <TactileButton href="/contact?type=parent#enquiry" variant="white" className="self-center focus-visible:outline-white! sm:col-span-3 xl:col-span-1">
              Ask About Courses <ArrowRight className="ml-2 size-4 shrink-0" aria-hidden="true" />
            </TactileButton>
          </RevealOnScroll>
        </div>
      </section>

      <SchoolSpotlight />

      <section
        id={COURSE_DIRECTORY_ID}
        aria-labelledby="foundations-title"
        className="w-full bg-(--bp-stone) py-[80px] md:py-[100px] xl:py-[140px]"
      >
        <div className="bp-container">
          <RevealOnScroll delay={0.18} className="flex flex-col items-center gap-4 text-center">
            <PillBadge text={`${foundationCourses.length} Industry Foundations`} />
            <h2
              id="foundations-title"
              className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1"
            >
              <span>A World of</span>
              <HighlightWord>Possibilities.</HighlightWord>
            </h2>
            <p className="bp-body m-0 max-w-[720px] text-balance text-(--bp-sage-muted)">
              Future+ Foundery offers students opportunities to explore a range
              of fields through these {foundationCourses.length} industry foundations.
              Each card shows how big that field is in India and the world.
            </p>
          </RevealOnScroll>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-[50px] lg:grid-cols-3 xl:grid-cols-4">
            {foundationCourses.map((course, index) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                style={{ backgroundColor: foundationColors[index] ?? course.cardBg }}
                className="group flex flex-col rounded-[20px] p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary md:p-5"
              >
                <div className="aspect-[87/60] overflow-hidden rounded-xl">
                  <Image
                    src={course.foundationImage}
                    alt=""
                    width={870}
                    height={600}
                    sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <h3 className="bp-card-title mt-4 mb-0 text-balance font-semibold group-hover:underline">
                  {course.title}
                </h3>
                <p className="mt-2 mb-4 text-[15px] leading-relaxed text-[#34453b]">
                  {course.foundationCaption}
                </p>
                <p className="mt-auto text-sm font-semibold text-[#402063]">
                  {course.trackLabel}
                </p>
                <div className="@container mt-3 flex items-center justify-between gap-2 border-t border-black/15 pt-3">
                  <div>
                    <p className="font-display text-[22px] leading-tight font-bold tracking-tight @min-[270px]:text-2xl">
                      {course.bigStat}
                    </p>
                    <p className="mt-1 min-h-[2lh] text-xs leading-snug text-pretty text-[#34453b]">
                      {course.bigCaption}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-secondary bg-(--bp-cream) px-3 py-2.5 text-[13px] leading-tight font-semibold text-[#402063] shadow-[0_3px_0_var(--bp-secondary)] transition-colors group-hover:bg-secondary group-hover:text-white group-focus-visible:bg-secondary group-focus-visible:text-white">
                    View Course <ArrowRight size={14} className="hidden @min-[270px]:block" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
            <Link
              href="/contact?type=parent#enquiry"
              className="group flex flex-col justify-center gap-6 overflow-hidden rounded-[20px] bg-secondary p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:justify-between lg:max-xl:col-span-full lg:max-xl:flex-row lg:max-xl:items-center lg:max-xl:gap-10"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 300 150"
                className="-ml-6 w-full max-w-[290px] lg:max-xl:w-[22%]"
                fill="none"
              >
                <path
                  d="M-5 122C65 159 135 75 94 64C51 52 76 165 189 87"
                  stroke="#f4f0e5"
                  strokeWidth="2.5"
                  strokeDasharray="6 7"
                  strokeLinecap="round"
                />
                <g stroke="#402063" strokeWidth="2.5" strokeLinejoin="round" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">
                  <path d="M181 71L188 96L271 21Z" fill="#bcd7ec" />
                  <path d="M188 96L200 79L271 21Z" fill="#5488b2" />
                  <path d="M145 55L181 71L271 21Z" fill="#faf7f3" />
                  <path d="M200 79L231 104L271 21Z" fill="#faf7f3" />
                </g>
                <path d="M140 32L127 20M151 26L146 10M130 43L116 40" stroke="#ff9933" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <div>
                <h3 className="font-display text-[clamp(2.25rem,3.2vw,3rem)] leading-[1.05] font-semibold tracking-[-0.05em] text-balance">
                  Need help <span className="text-[#d8e896]">choosing?</span>
                </h3>
                <p className="mt-4 max-w-[46ch] text-base leading-relaxed">
                  Tell us what your child enjoys. We’ll help you find a course that fits their interests.
                </p>
              </div>
              <span className="mb-1 inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-(--bp-cream) px-5 py-2.5 text-sm font-semibold text-[#402063] shadow-[0_4px_0_#402063] transition-colors group-hover:bg-[#d8e896] group-focus-visible:bg-[#d8e896] lg:max-xl:self-center">
                Enquire Now <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE MYTH-BUSTER FLIP CARDS */}
      <FlipCardsSection />

      {/* 5. 4-STAGE LEARNING PATHWAY + BASIC FOUNDATION PROGRAMME */}
      <section
        id="pathway"
        className="w-full py-[80px] md:py-[100px] xl:py-[140px] bg-(--bp-cream)"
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
                <div className="fp-image-reveal rounded-[20px] overflow-hidden aspect-[4/3] w-full shadow-xs border border-[rgba(20,38,29,0.12)]">
                  <img
                    src={SITE_ASSETS.stepImage}
                    alt="Indian middle-school students collaborating on a robotics project at a study table"
                    className="w-full h-full object-cover rounded-[20px]"
                  />
                </div>
              </RevealOnScroll>
            </div>

            {/* Right Column: 4 Progressive Stage Cards */}
            <div className="flex flex-col gap-[20px] lg:self-center">
              {PATHWAY_STAGES.map((stage, idx) => (
                <RevealOnScroll key={stage.step} delay={0.2 + idx * 0.1}>
                  <InteractiveInfoCard
                    labelledBy={`pathway-stage-${stage.step}`}
                    label={`${stage.title} programme details`}
                    detailsId={`pathway-facts-${stage.step}`}
                    className="fp-pathway-card rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[20px] md:p-[26px] flex items-start gap-[18px] md:gap-[24px]"
                  >
                    <div
                      className="fp-card-badge w-[44px] md:w-[48px] aspect-square rounded-[10px] border flex items-center justify-center shrink-0 bp-body-medium text-[#14261d]"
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
                        <h3 id={`pathway-stage-${stage.step}`} className="bp-card-title text-[#14261d] m-0">
                          {stage.title}
                        </h3>
                        <span className="bp-body italic text-[14px] text-[#45564b]">
                          {stage.suffix}
                        </span>
                      </div>
                      <p className="bp-body text-[15px] m-0" style={{ color: "#45564b" }}>
                        {stage.description}
                      </p>
                      <div id={`pathway-facts-${stage.step}`} className="fp-pathway-facts">
                        <div>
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
                    </div>
                  </InteractiveInfoCard>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Basic Foundation Programme */}
          <RevealOnScroll delay={0.35}>
            <div
              id="basic-foundation"
              className="grid scroll-mt-10 items-center gap-8 rounded-[24px] border border-(--bp-pink-accent) bg-(--bp-pink) p-5 shadow-[4px_6px_0_var(--bp-pink-accent)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(21rem,34%)] xl:gap-14 xl:px-10"
            >
              <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
                <h3 className="bp-card-title-lg text-[26px] text-balance md:text-[34px]">
                  {BASIC_FOUNDATION_PROGRAMME.title}{" "}
                  <span className="fp-gradient-text-readable block">
                    {BASIC_FOUNDATION_PROGRAMME.subtitle}
                  </span>
                </h3>
                <p className="bp-body max-w-[74ch] text-(--bp-forest) text-pretty">
                  {BASIC_FOUNDATION_PROGRAMME.description}
                </p>
                <ul className="grid gap-3 pt-1 sm:grid-cols-2">
                  {BASIC_FOUNDATION_PROGRAMME.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <img
                        src={SITE_ASSETS.checkIcon}
                        alt=""
                        aria-hidden="true"
                        className="w-[16px] h-[16px] shrink-0"
                      />
                      <span className="bp-body-medium text-[15px] text-[#14261d]">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative rounded-[20px] border border-(--bp-pink-accent) bg-white px-3 pt-6 pb-6 text-center shadow-[0_4px_0_var(--bp-pink-accent)] sm:px-6">
                <div aria-hidden="true" className="absolute inset-x-[16%] -top-3 flex justify-between">
                  <span className="h-6 w-2.5 rounded-full bg-secondary" />
                  <span className="h-6 w-2.5 rounded-full bg-secondary" />
                </div>
                <h4 className="bp-card-title-lg text-[30px] font-semibold">
                  {BASIC_FOUNDATION_PROGRAMME.durationLabel}
                </h4>
                <dl className="my-5 grid grid-cols-3 divide-x divide-(--bp-forest-20)">
                  {BASIC_FOUNDATION_PROGRAMME.scheduleDetails.map(({ value, label }) => (
                    <div key={label} className="flex flex-col-reverse justify-end gap-1">
                      <dt className="text-xs text-(--bp-sage-muted) sm:text-sm">{label}</dt>
                      <dd className="bp-card-title font-semibold text-secondary">{value}</dd>
                    </div>
                  ))}
                </dl>
                <TactileButton href="/contact?type=parent" fullWidth>
                  Register Now <ArrowRight className="ml-2 size-4" aria-hidden="true" />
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
        style={{ backgroundColor: "var(--bp-section-green)" }}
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
                <p className="bp-body-medium m-0 rounded-[16px] border-l-4 border-(--bp-orange) bg-(--bp-cream) p-[18px] text-(--bp-forest)">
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
                    className="flex flex-col gap-[6px] rounded-[16px] border-l-4 p-[18px] odd:border-(--bp-orange) odd:bg-[#fff1e5] odd:text-[#a04413] even:border-secondary even:bg-secondary-soft even:text-secondary"
                  >
                    <h3 className="bp-label-display m-0 text-inherit">
                      {out.title}
                    </h3>
                    <p className="bp-body m-0 text-[14px]">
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

      {/* Homepage explorer hidden while Foundations shows the full catalogue.
          To restore, re-import CourseDirectorySection and move COURSE_DIRECTORY_ID off Foundations.
          <CourseDirectorySection bgColor="var(--bp-cream)" maxCourses={6} />
      */}

      {/* 8. 3 HANDS-ON STEM KITS */}
      <StemKitsSection bgColor="var(--bp-stone)" />

      {/* 9. PARENTS & PRINCIPALS SPLIT + PARTNER SCHOOLS */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[130px] bg-(--bp-cream)">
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
                  <PillBadge text="For School Principals" bg="#cddd8b" />
                  <h3 className="bp-card-title-lg text-[#f4f0e5] m-0 text-[28px] md:text-[34px]">
                    Your Responsibility Is Bigger Than Today’s Education.
                  </h3>
                  <p
                    className="bp-body m-0"
                    style={{ color: "rgba(244, 240, 229, 0.86)" }}
                  >
                    School Education + Future Education, inside your own school
                    community.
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
      <PartnerSchoolsMarquee mode="marquee" bgColor="var(--bp-stone)" />

      {/* 11. FOUNDERS & NATIONAL MISSION */}
      <FoundersMissionSection bgColor="var(--bp-cream)" />

      {/* 12. FAQS */}
      <FaqSection items={GENERAL_FAQS} />

      {/* 13. FINAL PEACH CTA */}
      <CTABanner variant="home" />
    </>
  );
}
