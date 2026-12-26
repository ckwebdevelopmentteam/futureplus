"use client";

import { ArrowUpRight, Compass, MapPin, Video, Waypoints } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  BASIC_FOUNDATION_PROGRAMME,
  FOUNDERS,
  OFFICES,
  PATHWAY_STAGES,
  SITE_ASSETS,
  SITE_CONFIG,
  STEM_KITS,
} from "@/data/site-data";
import {
  AnimatedStat,
  AppearOnMount,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { CTABanner } from "@/components/sections/CTABanner";
import { FoundersMissionSection } from "@/components/sections/FoundersMissionSection";
import { ArcTextMarquee } from "@/components/ui/ArcTextMarquee";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";

const ABOUT_COUNTERS = [
  {
    value: "15",
    label: "Industry foundations to explore",
    bg: "#bcd7ec",
    accent: "#5488b2",
  },
  {
    value: "5–10",
    label: "Built for school Classes 5–10",
    bg: "#cddd8b",
    accent: "#a0af64",
  },
  {
    value: "4",
    label: "Progressive pathway stages",
    bg: "#f0c9df",
    accent: "#be8fa9",
  },
  {
    value: BASIC_FOUNDATION_PROGRAMME.durationLabel,
    label: "3 classes and 1 assignment in Basic Foundation",
    bg: "#f5ccb0",
    accent: "#ba9275",
  },
];

const FIRST_WEEK_STEPS = [
  {
    icon: Compass,
    title: "Pick a field to explore",
    description:
      "Try Space, Satellites & Rockets, or choose another of our 15 foundations. If your child is unsure, free Future+ Scanning can help you decide where to start.",
  },
  {
    icon: Video,
    title: "Attend three live classes and complete one assignment",
    description:
      "Each online class lasts 60 minutes. In the space course, students explore how rockets launch, what satellites do, and how India’s space missions work.",
  },
  {
    icon: Waypoints,
    title: "Choose what to explore next",
    description:
      "At the end of the week, ask what your child wants to learn more about. They can look into a deeper foundation or try another subject.",
  },
];

const OFFICE_ACCENTS = [
  { bg: "#bcd7ec", border: "#5488b2" },
  { bg: "#cddd8b", border: "#a0af64" },
  { bg: "#f0c9df", border: "#be8fa9" },
];

const telescope = STEM_KITS.find((kit) => kit.id === "telescope");

export function AboutPageClient() {
  return (
    <>
      {/* 1. ABOUT HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "var(--bp-stone)" }}
      >
        <div className="bp-container flex flex-col items-center text-center">
          <div className="max-w-[920px] w-full flex flex-col items-center gap-[22px] md:gap-[28px] pb-[20px]">
            <AppearOnMount delay={0.15} y={30}>
              <PillBadge
                text="Live online learning · Classes 5–10"
                bg="#ffffff"
              />
            </AppearOnMount>

            <AppearOnMount delay={0.28} y={30}>
              <h1 className="bp-h1 m-0 flex flex-col items-center gap-[8px]">
                <span>{SITE_CONFIG.name}</span>
                <span className="flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px]">
                  <span>Explore What’s</span>
                  <HighlightWord>Possible.</HighlightWord>
                </span>
              </h1>
            </AppearOnMount>

            <AppearOnMount
              delay={0.36}
              y={30}
              className="max-w-[680px]"
            >
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                Give your child the chance to explore AI, space, aviation,
                business and other fields while they are still in school.
              </p>
            </AppearOnMount>

            <AppearOnMount delay={0.44} y={30}>
              <TactileButton href="/courses" variant="primary">
                Explore 15 Industry Foundations
              </TactileButton>
            </AppearOnMount>
          </div>
        </div>

        <div className="relative mt-2 w-full md:mt-6">
          <div className="pointer-events-none absolute -inset-x-20 bottom-0 z-0 md:top-[60%] md:bottom-auto md:-translate-y-1/2">
            <ArcTextMarquee height={220} />
          </div>

          <AppearOnMount
            delay={0.08}
            y={12}
            className="relative z-10 mx-auto max-w-[1780px] px-[20px] pb-5 md:max-w-[min(1780px,calc(100%_-_5rem))] md:px-[30px] md:pt-6 md:pb-8"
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
                    <Image
                      src={SITE_ASSETS.heroLeft}
                      width={518}
                      height={626}
                      alt="Student working on a laptop in a classroom"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Center Featured Card */}
              <div className="col-span-2 md:flex-1 flex justify-center order-1 md:order-2">
                <div className="w-[min(56vw,15rem)] md:w-full md:max-w-[370px] rounded-[20px] overflow-hidden aspect-[553/662] -rotate-[4deg] shadow-md">
                  <Image
                    src={SITE_ASSETS.heroCenter}
                    width={1106}
                    height={1324}
                    alt="Students assembling a robotics project together"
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
                    <Image
                      src={SITE_ASSETS.heroRight}
                      width={518}
                      height={626}
                      alt="Student looking through a microscope"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </AppearOnMount>
        </div>

        <WaveDivider variant="default" />
      </section>

      <section aria-labelledby="about-story" className="w-full bg-(--bp-cream) py-[64px] md:py-[88px] xl:py-[108px]">
        <div className="bp-container flex flex-col gap-[36px] md:gap-[50px]">
          <div className="grid items-center gap-[28px] lg:grid-cols-2 lg:gap-[56px]">
            <RevealOnScroll className="flex flex-col items-start gap-[14px]">
              <PillBadge text="Why we started Future+" bg="#f0c9df" />
              <h2 id="about-story" className="bp-h2 m-0">Give children time to explore before they choose.</h2>
              <p className="bp-body m-0 text-[#45564b]">
                School gives children an academic foundation. We started Future+
                Foundery to give them a chance to try fields they might otherwise
                discover only when it is time to choose what to study next.
              </p>
              <p className="bp-body m-0 text-[#45564b]">
                That purpose guides our live online courses and school partnerships.
                We want children to start with something they are curious about and
                build on the interests they discover along the way.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.12}>
              <figure className="m-0 rounded-[24px] bg-secondary px-[24px] py-[30px] text-white md:px-[38px] md:py-[40px]">
                <blockquote className="bp-card-title-lg m-0 text-white">
                  “{FOUNDERS[0].quoteHighlight}”
                </blockquote>
                <figcaption className="bp-body-medium mt-[18px] text-[#d6e59a]">
                  {FOUNDERS[0].name}, Founder
                </figcaption>
              </figure>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] md:gap-[30px]">
            {ABOUT_COUNTERS.map((stat, idx) => (
              <RevealOnScroll key={stat.label} delay={0.18 + idx * 0.08}>
                <div
                  className="rounded-[20px] border p-[24px] md:p-[30px] flex flex-col gap-[10px] items-start h-full"
                  style={{
                    backgroundColor: stat.bg,
                    borderColor: stat.accent,
                    boxShadow: `4px 5px 0px 0px ${stat.accent}`,
                  }}
                >
                  <span className="bp-stat text-[#14261d]">
                    {stat.value.includes("–") ? (
                      stat.value
                    ) : (
                      <AnimatedStat value={stat.value} />
                    )}
                  </span>
                  <p className="bp-body m-0 text-[#45564b]">{stat.label}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRESSIVE LEARNING JOURNEY */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[130px]"
        style={{ backgroundColor: "var(--bp-section-blue)" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll delay={0.18} className="text-center max-w-[820px] mx-auto">
            <h2 className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
              <span>Progressive</span>
              <HighlightWord>Pathway</HighlightWord>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[24px]">
            {PATHWAY_STAGES.map((stage, idx) => (
              <RevealOnScroll key={stage.step} delay={0.22 + idx * 0.1}>
                <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[24px] flex flex-col gap-[18px] h-full">
                  <div
                    className="w-[46px] h-[46px] rounded-[10px] border flex items-center justify-center bp-body-medium text-[#14261d]"
                    style={{
                      backgroundColor: stage.badge.bg,
                      borderColor: stage.badge.border,
                      boxShadow: stage.badge.shadow,
                    }}
                  >
                    {stage.step}
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em] fp-gradient-text-readable">
                      {stage.eyebrow}
                    </span>
                    <h3 className="bp-card-title text-[#14261d] m-0">
                      {stage.title}
                    </h3>
                    <p className="bp-body text-[15px] m-0" style={{ color: "#45564b" }}>
                      {stage.description}
                    </p>
                    <p className="bp-body-medium m-0 mt-2 text-[14px] text-secondary">
                      {stage.suffix.replace(/^— /, "")}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-first-week" className="w-full bg-(--bp-section-green) py-[64px] md:py-[88px] xl:py-[108px]">
        <div className="bp-container grid items-center gap-[30px] lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-[64px]">
          <RevealOnScroll className="flex flex-col items-start gap-[16px]">
            <h2 id="about-first-week" className="bp-h2 m-0">Your Child’s First Week</h2>
            <p className="bp-body m-0 max-w-[470px] text-[#45564b]">
              Basic Foundation gives students in Classes 5–10 a week to try
              one subject. No previous experience is needed.
            </p>
            <div className="flex flex-wrap items-center gap-[14px]">
              <TactileButton href="/contact?type=scanning" variant="primary">
                Book Free Future+ Scanning
              </TactileButton>
              <Link href="/courses/space-satellites-and-rockets" className="bp-body-medium inline-flex items-center gap-1 text-secondary underline underline-offset-4">
                See the space course <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.12}>
            <ol className="m-0 list-none divide-y divide-[#14261d]/15 rounded-[24px] border border-[#a0af64] bg-white px-[20px] shadow-[4px_5px_0_#a0af64] md:px-[30px]" role="list">
              {FIRST_WEEK_STEPS.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex items-start gap-[14px] py-[20px] md:gap-[20px] md:py-[24px]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#e9efcf] text-[#14261d]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="bp-card-title m-0">{title}</h3>
                    <p className="bp-body m-0 mt-2 text-[#45564b]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </RevealOnScroll>
        </div>
      </section>

      <FoundersMissionSection bgColor="var(--bp-cream)" />

      <section aria-labelledby="about-in-action" className="w-full bg-(--bp-section-blue) py-[64px] md:py-[88px]">
        <div className="bp-container grid items-center gap-[28px] lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-[60px]">
          <RevealOnScroll className="flex flex-col items-start gap-[14px]">
            <PillBadge text="Sample STEM activity · Ages 10+" bg="#ffffff" />
            <h2 id="about-in-action" className="bp-h2 m-0">Future+ in Action</h2>
            <h3 className="bp-card-title-lg m-0">Build a telescope and compare what you see.</h3>
            <p className="bp-body m-0 max-w-[540px] text-[#45564b]">
              Assemble the Future+ telescope kit, then pick a distant object.
              Look at it with and without the telescope and sketch a detail you
              can see more clearly through the lens.
            </p>
            <TactileButton href="/#stem-kits" variant="white">
              Explore the STEM kits
            </TactileButton>
          </RevealOnScroll>
          {telescope && (
            <RevealOnScroll delay={0.12} className="flex justify-center">
              <Image src={telescope.image} alt="Future+ Foundery DIY telescope kit packaging" width={640} height={495} className="h-auto w-full max-w-[490px] rounded-[20px] border border-[#5488b2] shadow-[5px_6px_0_#5488b2]" />
            </RevealOnScroll>
          )}
        </div>
      </section>

      <section
        aria-labelledby="about-offices"
        className="w-full py-[64px] md:py-[88px] xl:py-[108px]"
        style={{ backgroundColor: "var(--bp-stone)" }}
      >
        <div className="bp-container flex flex-col gap-[30px] md:gap-[36px]">
          <RevealOnScroll delay={0.18}>
            <h2 id="about-offices" className="bp-h2 m-0 text-[#14261d]">
              Our Offices Across India
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office, index) => {
              const accent = OFFICE_ACCENTS[index % OFFICE_ACCENTS.length];
              const mapQuery = encodeURIComponent(office.streetLines.join(", "));

              return (
                <RevealOnScroll key={office.label} delay={0.15 + index * 0.07}>
                  <article className="flex h-full flex-col rounded-[24px] border bg-white p-[24px] md:p-[28px]" style={{ borderColor: accent.border, boxShadow: `4px 5px 0 ${accent.border}` }}>
                    <span className="grid h-12 w-12 place-items-center rounded-[14px] text-[#14261d]" style={{ backgroundColor: accent.bg }}>
                      <MapPin size={23} aria-hidden="true" />
                    </span>
                    <p className="m-0 mt-[16px] text-[13px] font-semibold uppercase tracking-[0.06em] text-secondary">{office.label}</p>
                    <h3 className="bp-card-title-lg m-0 mt-1">{office.city}</h3>
                    <address className="bp-body m-0 mt-[14px] flex-1 not-italic text-[#45564b]">
                      {office.streetLines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} aria-label={`Get directions to the ${office.city} office`} className="bp-body-medium mt-[18px] inline-flex items-center justify-between gap-2 border-t border-[#14261d]/15 pt-[14px] text-secondary hover:underline">
                      Get directions <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <CTABanner variant="home" />
    </>
  );
}
