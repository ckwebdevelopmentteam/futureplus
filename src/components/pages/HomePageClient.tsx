"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useEffectEvent, useRef, useState, type HTMLAttributes } from "react";
import { useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  Clapperboard,
  Compass,
  PencilRuler,
  Signpost,
  Sparkles,
  Telescope,
} from "lucide-react";
import {
  COURSE_DIRECTORY_ID,
  FUTURE_SCANNING,
  GENERAL_FAQS,
  SITE_ASSETS,
} from "@/data/site-data";
import { RevealDirection, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { CourseCard, CourseGrid, CourseHelpCard, foundationCourses } from "@/components/sections/CourseGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FlipCardsSection } from "@/components/sections/FlipCardsSection";
import { FounderyHero } from "@/components/sections/FounderyHero";
import { FoundersMissionSection } from "@/components/sections/FoundersMissionSection";
import { ParentsAndSchools } from "@/components/sections/ParentsAndSchools";
import { PartnerSchoolsMarquee } from "@/components/sections/PartnerSchoolsMarquee";
import { SchoolSpotlight } from "@/components/sections/SchoolSpotlight";
import { LearningPathwaySection } from "@/components/sections/BasicFoundation";
import { StemKitsSection } from "@/components/sections/StemKitsSection";

const initialCourseCount = 8;

const earlyBenefits = [
  {
    icon: Telescope,
    title: "Explore possibilities",
    description: "Introduce children to fields beyond their regular subjects.",
    color: "bg-(--bp-section-blue) text-(--bp-forest)",
    href: "/courses",
    link: "Explore Courses",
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

function useCarousel(count: number, intervalMs: number) {
  const track = useRef<HTMLUListElement>(null);
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(1);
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
    const positions = count - visible + 1;
    const target = list.children[(first + direction + positions) % positions];
    if (target) {
      list.scrollBy({ left: target.getBoundingClientRect().left - list.getBoundingClientRect().left });
    }
  }, [count, first, visible]);

  const inView = useInView(track);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = inView && !paused && !interacting && !focused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  const advance = useEffectEvent(() => move(1));

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(advance, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, intervalMs]);

  const trackProps: HTMLAttributes<HTMLUListElement> = {
    onPointerEnter: () => setInteracting(true),
    onPointerLeave: () => setInteracting(false),
    onPointerCancel: () => setInteracting(false),
    onFocus: () => setFocused(true),
    onBlur: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
  };

  return { track, trackProps, first, visible, move, count, playing };
}

const buttonClass = "grid size-11 cursor-pointer place-items-center rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-white";

function CarouselControls({
  carousel, item,
}: {
  carousel: ReturnType<typeof useCarousel>;
  item: string;
}) {
  const { first, visible, count, move, playing } = carousel;
  return (
    <>
      <button type="button" aria-label={`Previous ${item}`} className={buttonClass} onClick={() => move(-1)}>
        <ArrowLeft size={20} aria-hidden="true" />
      </button>
      <span aria-live={playing ? "off" : "polite"} aria-atomic="true" className="text-sm font-semibold tabular-nums">
        {first + 1}{visible > 1 && `–${first + visible}`} of {count}
      </span>
      <button type="button" aria-label={`Next ${item}`} className={buttonClass} onClick={() => move(1)}>
        <ArrowRight size={20} aria-hidden="true" />
      </button>
    </>
  );
}

function EarlyBenefitsCarousel() {
  const carousel = useCarousel(earlyBenefits.length, 2000);

  return (
    <div role="group" aria-roledescription="carousel" aria-labelledby="early-title">
      <ul
        ref={carousel.track}
        {...carousel.trackProps}
        className="grid snap-x snap-mandatory auto-cols-[88%] grid-flow-col gap-4 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] md:auto-cols-[calc((100%_-_1rem)/2)] xl:auto-cols-[calc((100%_-_1.5rem)/2)] xl:gap-6"
      >
        {earlyBenefits.map(({ icon: Icon, title, description, color, href, link }) => (
          <li key={title} className={`flex min-h-72 snap-start flex-col items-start rounded-[24px] p-6 md:min-h-80 xl:p-8 ${color}`}>
            <span className="grid size-14 place-items-center rounded-full bg-white text-secondary">
              <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-display text-[clamp(1.625rem,2.3vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.045em] text-balance lg:mt-8">{title}</h3>
            <p className="mt-3 mb-5 text-base leading-relaxed text-pretty xl:text-lg">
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
        <CarouselControls carousel={carousel} item="benefit" />
      </div>
    </div>
  );
}

const showCreatorReels = false; // Enable when the creator videos are ready.

const reelPosters = [
  SITE_ASSETS.heroCenter,
  SITE_ASSETS.heroRight,
  "/images/futureplus/hero/satellite-workshop.webp",
  SITE_ASSETS.heroLeft,
  "/images/futureplus/pathway_students.jpg",
  "/images/futureplus/early_duo.jpg",
];

function CreatorReels() {
  const carousel = useCarousel(reelPosters.length, 2000);

  return (
    <section aria-labelledby="creator-title" className="bg-(--bp-cream) pb-20 md:pb-24 xl:pb-28">
      <div className="bp-container">
        <RevealOnScroll className="text-center">
          <h2 id="creator-title" className="bp-h2">
            What Creators <HighlightWord compact>Say</HighlightWord>
          </h2>
          <p className="bp-body mt-2">Hear what creators think about exploring careers early with Future+.</p>
        </RevealOnScroll>

        <div role="group" aria-roledescription="carousel" aria-labelledby="creator-title">
          <ul
            ref={carousel.track}
            {...carousel.trackProps}
            className="mt-8 grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-4 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] sm:auto-cols-[calc((100%_-_1rem)/2)] md:auto-cols-[calc((100%_-_2rem)/3)] lg:auto-cols-[calc((100%_-_3rem)/4)]"
          >
            {reelPosters.map((poster, index) => (
              <li key={poster} className="snap-start">
                <RevealOnScroll
                  delay={index * 0.25}
                  className="relative flex aspect-45/64 items-end overflow-hidden rounded-[24px] bg-(--bp-stone) p-5 text-white"
                >
                  <Image src={poster} fill alt="" className="object-cover" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/85 via-transparent to-transparent" />
                  <div className="relative flex items-center gap-3">
                    <Clapperboard aria-hidden="true" size={28} />
                    <div>
                      <h3 className="font-display text-xl font-semibold">Reel 0{index + 1}</h3>
                      <p className="text-sm">Coming soon</p>
                    </div>
                  </div>
                </RevealOnScroll>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-center gap-5">
            <CarouselControls carousel={carousel} item="reel" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePageClient() {
  const [showAllCourses, setShowAllCourses] = useState(false);
  const visibleCourses = showAllCourses
    ? foundationCourses
    : foundationCourses.slice(0, initialCourseCount);

  return (
    <RevealDirection value="left">
      <div data-home className="overflow-x-clip">
        <FounderyHero />

        <section id="why-start-early" aria-labelledby="early-title" className="bg-white py-14 md:py-20 xl:py-24">
          <div className="bp-container">
            <RevealOnScroll className="flex flex-col items-center gap-4 text-center">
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
            </RevealOnScroll>

            <div className="mt-10 grid items-start gap-7 md:mt-12 lg:grid-cols-[minmax(0,9fr)_minmax(0,16fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-4 xl:mt-16 xl:gap-x-16 xl:gap-y-5">
              <RevealOnScroll className="flex flex-col items-start gap-4 lg:pt-3 xl:gap-5">
                <p className="text-sm font-bold tracking-[0.12em] text-secondary uppercase">
                  Our Vision
                </p>
                <h3 className="font-display text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-balance">
                  Why wait until college to discover what you love?
                </h3>
                <p className="bp-body max-w-[64ch] text-pretty">
                  We want every child to have the chance to follow a question that
                  interests them. In a live class, that could mean writing their first
                  video script or finding out how a rocket lifts off.
                </p>
              </RevealOnScroll>

              <RevealOnScroll from="right" delay={0.5} className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <EarlyBenefitsCarousel />
              </RevealOnScroll>

              <Link
                href="/about#about-story"
                className="inline-flex min-h-11 justify-self-center lg:justify-self-start items-center gap-2 font-semibold text-secondary underline underline-offset-4 hover:text-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Our Story <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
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

            <div className="mt-10 md:mt-[50px]">
              <CourseGrid>
                {visibleCourses.map((course, index) => (
                  <RevealOnScroll key={course.slug} delay={(index % 4) * 0.2} className="min-w-0">
                    <CourseCard course={course} />
                  </RevealOnScroll>
                ))}
                {showAllCourses && <CourseHelpCard />}
              </CourseGrid>
            </div>
            {visibleCourses.length < foundationCourses.length && (
              <button
                type="button"
                onClick={() => setShowAllCourses(true)}
                className="mx-auto mt-8 flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-secondary-edge bg-cta px-6 font-semibold text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary md:mt-10"
              >
                Show more <ChevronDown size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* 4. INTERACTIVE MYTH-BUSTER FLIP CARDS */}
        <FlipCardsSection />

        {/* 5. 4-LEVEL LEARNING PATHWAY + BASIC FOUNDATION PROGRAMME */}
        <LearningPathwaySection />

        {/* 6. 100% FREE FUTURE+ SCANNING (LIME GREEN — BrightPath OnlineSection layout) */}
        <section
          id="scanning"
          className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
          style={{ backgroundColor: "var(--bp-section-green)" }}
        >
          <div className="bp-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[70px] items-center">
              {/* Left Photo */}
              <RevealOnScroll from="right" delay={0.18} className="lg:col-span-5">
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

        {/* 8. 3 HANDS-ON STEM KITS */}
        <StemKitsSection bgColor="var(--bp-stone)" />

        <ParentsAndSchools />
        {showCreatorReels && <CreatorReels />}

        <PartnerSchoolsMarquee mode="marquee" bgColor="var(--bp-stone)" />

        {/* 12. FOUNDERS & NATIONAL MISSION */}
        <FoundersMissionSection bgColor="var(--bp-cream)" />

        {/* 13. FAQS */}
        <FaqSection items={GENERAL_FAQS} />

        {/* 14. FINAL PEACH CTA */}
        <CTABanner variant="home" />
      </div>
    </RevealDirection>
  );
}
