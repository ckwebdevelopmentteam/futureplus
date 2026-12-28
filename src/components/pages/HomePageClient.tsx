"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  ChevronDown,
  Compass,
  Pause,
  PencilRuler,
  Play,
  Signpost,
  Sparkles,
  Telescope,
} from "lucide-react";
import {
  BASIC_FOUNDATION_PROGRAMME,
  COURSE_DIRECTORY_ID,
  COURSE_TRACKS,
  COURSES,
  FUTURE_SCANNING,
  GENERAL_FAQS,
  SITE_ASSETS,
} from "@/data/site-data";
import { RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FlipCardsSection } from "@/components/sections/FlipCardsSection";
import { FounderyHero } from "@/components/sections/FounderyHero";
import { FoundersMissionSection } from "@/components/sections/FoundersMissionSection";
import { PartnerSchoolsMarquee } from "@/components/sections/PartnerSchoolsMarquee";
import { SchoolSpotlight } from "@/components/sections/SchoolSpotlight";
import { LearningPathway } from "@/components/sections/LearningPathway";
import { StemKitsSection } from "@/components/sections/StemKitsSection";

// Show one course from each track per row on wide screens.
const coursesByTrack = COURSE_TRACKS.map((track) =>
  COURSES.filter((course) => course.trackId === track.id),
);
const foundationCourses = Array.from(
  { length: Math.max(...coursesByTrack.map((track) => track.length)) },
  (_, index) => coursesByTrack.flatMap((track) => track.slice(index, index + 1)),
).flat();

const initialCourseCount = 8;

const foundationColors = [
  "#bcd7ec", "#f5ccb0", "#cddd8b", "#f0c9df",
  "#ffe193", "#c6bdee", "#aee1d1", "#ffb9ae",
  "#dcbcef", "#b7dfac", "#f7c4c9", "#a8dce9",
  "#f7dcae", "#bfcdf4", "#d9e8ac",
];

const earlyBenefits = [
  {
    icon: Telescope,
    title: "Explore possibilities",
    description: "Introduce children to fields beyond their regular subjects.",
    color: "bg-(--bp-section-blue) text-(--bp-forest)",
    href: "/about",
    link: "About Us",
  },
  {
    icon: Compass,
    title: "Discover interests",
    description: "Help them understand what excites them.",
    color: "bg-secondary text-white",
    href: "/parents",
    link: "For Parents",
  },
  {
    icon: PencilRuler,
    title: "Develop skills",
    description: "Give them time to practise and improve.",
    color: "bg-[#fff4cd] text-(--bp-forest)",
    href: "/#basic-foundation",
    link: "Basic Foundation",
  },
  {
    icon: BriefcaseBusiness,
    title: "Understand industries",
    description: "Show how knowledge is used in the real world.",
    color: "bg-[#f5ccb0] text-(--bp-forest)",
    href: `/#${COURSE_DIRECTORY_ID}`,
    link: "View Courses",
  },
  {
    icon: Signpost,
    title: "Make informed choices",
    description: "Help children and parents consider future learning pathways.",
    color: "bg-[#cddd8b] text-(--bp-forest)",
    href: "/contact?type=parent#enquiry",
    link: "Course Enquiry",
  },
  {
    icon: Sparkles,
    title: "Prepare for tomorrow",
    description: "Encourage curiosity, creativity and a willingness to keep learning.",
    color: "bg-[#f0c9df] text-(--bp-forest)",
    href: "/schools",
    link: "For Schools",
  },
];

function EarlyBenefitsCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = !paused && !hovered && !focused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const updateRange = () => {
      const step = list.children[1].getBoundingClientRect().left
        - list.children[0].getBoundingClientRect().left;
      if (!step) return;
      setFirst(Math.round(list.scrollLeft / step));
      setVisible(Math.round(list.clientWidth / step));
    };

    const observer = new ResizeObserver(updateRange);
    observer.observe(list);
    list.addEventListener("scroll", updateRange);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateRange);
    };
  }, []);

  const move = useCallback((direction: number) => {
    const list = track.current;
    if (!list) return;
    const positions = earlyBenefits.length - visible + 1;
    const target = list.children[(first + direction + positions) % positions];
    if (target) {
      list.scrollBy({ left: target.getBoundingClientRect().left - list.getBoundingClientRect().left });
    }
  }, [first, visible]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => move(1), 2500);
    return () => window.clearTimeout(timer);
  }, [playing, move]);

  const buttonClass = "grid size-11 cursor-pointer place-items-center rounded-full border border-secondary text-secondary hover:bg-secondary hover:text-white";

  return (
    <div role="group" aria-roledescription="carousel" aria-labelledby="early-title" className="mt-8 md:mt-12">
      <ul
        ref={track}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
        className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] md:auto-cols-[calc((100%_-_1rem)/2)] lg:auto-cols-[calc((100%_-_3rem)/3)] lg:gap-6"
      >
        {earlyBenefits.map(({ icon: Icon, title, description, color, href, link }) => (
          <li key={title} className={`flex snap-start flex-col items-start rounded-[24px] p-6 md:p-5 lg:p-7 xl:p-8 ${color}`}>
            <span className="grid size-12 place-items-center rounded-full bg-white text-secondary">
              <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="bp-card-title-lg mt-5 font-semibold text-balance text-inherit lg:mt-8">{title}</h3>
            <p className="mt-3 mb-4 text-base leading-relaxed text-pretty lg:text-[17px]">
              {description}
            </p>
            <Link
              href={href}
              className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {link} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          aria-label={paused ? "Play carousel" : "Pause carousel"}
          className={buttonClass}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Previous benefit" className={buttonClass} onClick={() => move(-1)}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <span aria-live={playing ? "off" : "polite"} aria-atomic="true" className="text-sm font-semibold tabular-nums">
          {first + 1}{visible > 1 && `–${first + visible}`} of {earlyBenefits.length}
        </span>
        <button type="button" aria-label="Next benefit" className={buttonClass} onClick={() => move(1)}>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function HomePageClient() {
  const [showAllCourses, setShowAllCourses] = useState(false);
  const visibleCourses = showAllCourses
    ? foundationCourses
    : foundationCourses.slice(0, initialCourseCount);

  return (
    <>
      <FounderyHero />

      <section id="why-start-early" aria-labelledby="early-title" className="bg-white py-14 md:py-20 xl:py-24">
        <div className="bp-container">
          <div className="mx-auto max-w-[1240px] md:px-9 min-[1400px]:px-0">
            <div className="flex flex-col items-center gap-4 text-center">
              <h2 id="early-title" className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
                <span>Why Start</span>
                <HighlightWord>Early?</HighlightWord>
              </h2>
              <p className="bp-body max-w-[80ch] text-balance">
                Starting in school gives children time to try different fields and
                discover what they enjoy before choosing what to study. At Future+
                Foundery, we help them explore through live classes and hands-on
                projects, from writing a short video script to exploring how rockets lift off.
              </p>
            </div>

            <EarlyBenefitsCarousel />
          </div>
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
              Explore {foundationCourses.length} fields. See what your child can try
              and how big each field is in India or worldwide.
            </p>
          </RevealOnScroll>

          <div className="mt-10 grid gap-x-4 gap-y-6 sm:grid-cols-2 md:mt-[50px] md:gap-y-8 lg:grid-cols-3 xl:grid-cols-4">
            {visibleCourses.map((course, index) => (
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
                <p className="mt-2 mb-4 text-base leading-relaxed text-[#34453b]">
                  {course.foundationCaption}
                </p>
                <p className="mt-auto text-note font-semibold text-[#402063]">
                  {course.trackLabel}
                </p>
                <div className="@container mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-black/15 pt-3">
                  <div className="flex-[1_1_9rem]">
                    <p className="font-display text-[22px] leading-tight font-bold tracking-tight @min-[270px]:text-2xl">
                      {course.bigStat}
                    </p>
                    <p className="mt-1 min-h-[2lh] text-note leading-normal text-pretty text-[#34453b]">
                      {course.bigCaption}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-secondary bg-(--bp-cream) px-3 py-2.5 text-note leading-tight font-semibold text-[#402063] shadow-[0_3px_0_var(--bp-secondary)] transition-colors group-hover:bg-secondary group-hover:text-white group-focus-visible:bg-secondary group-focus-visible:text-white">
                    View Course <ArrowRight size={14} className="hidden @min-[270px]:block" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
            {visibleCourses.length === foundationCourses.length && (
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
                <span className="mb-1 inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-(--bp-cream) px-5 py-2.5 text-note font-semibold text-[#402063] shadow-[0_4px_0_#402063] transition-colors group-hover:bg-[#d8e896] group-focus-visible:bg-[#d8e896] lg:max-xl:self-center">
                  Enquire Now <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
          {visibleCourses.length < foundationCourses.length && (
            <button
              type="button"
              onClick={() => setShowAllCourses(true)}
              className="mx-auto mt-8 flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-secondary px-6 font-semibold text-white hover:bg-(--bp-secondary-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary md:mt-10"
            >
              Show more <ChevronDown size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {/* 4. INTERACTIVE MYTH-BUSTER FLIP CARDS */}
      <FlipCardsSection />

      {/* 5. 4-LEVEL LEARNING PATHWAY + BASIC FOUNDATION PROGRAMME */}
      <section
        id="pathway"
        className="w-full py-[80px] md:py-[100px] xl:py-[140px] bg-(--bp-cream)"
      >
        <div className="bp-container flex flex-col gap-[44px] md:gap-[60px]">
          <LearningPathway />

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
                      <span className="bp-body-medium text-[#14261d]">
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
                <dl className="my-5 grid grid-cols-3 divide-x divide-(--bp-forest-20) [overflow-wrap:anywhere]">
                  {BASIC_FOUNDATION_PROGRAMME.scheduleDetails.map(({ value, label }) => (
                    <div key={label} className="flex flex-col-reverse justify-end gap-1">
                      <dt className="text-note text-(--bp-sage-muted)">{label}</dt>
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
                  <span className="font-display font-bold text-base fp-gradient-text">
                    {FUTURE_SCANNING.badge}
                  </span>
                  <span className="bp-body-medium text-note text-[#14261d]">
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
                    <p className="bp-body m-0 text-base">
                      {out.description}
                    </p>
                  </div>
                ))}
              </RevealOnScroll>

              <RevealOnScroll delay={0.42} className="flex flex-wrap items-center gap-[14px]">
                <TactileButton href="/contact?type=scanning" variant="primary">
                  Book Your Free Session
                </TactileButton>
                <span className="bp-body text-base text-[#14261d]">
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
