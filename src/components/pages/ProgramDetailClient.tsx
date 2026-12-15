"use client";

import Link from "next/link";
import { MentorItem, ProgramItem, SITE_ASSETS } from "@/data/site-data";
import {
  AppearOnMount,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { FaqSection } from "@/components/sections/FaqSection";
import { CTABanner } from "@/components/sections/CTABanner";

export function ProgramDetailClient({
  program,
  mentor,
}: {
  program: ProgramItem;
  mentor: MentorItem;
}) {
  return (
    <>
      {/* 1. HERO */}
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[140px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[30px] md:gap-[40px]">
          {/* Breadcrumb */}
          <AppearOnMount delay={0.15} y={20}>
            <div className="flex items-center gap-[10px] bp-body text-[#45564b]">
              <Link
                href="/program"
                className="text-[#14261d] hover:text-[#e8722c] transition-colors font-medium"
              >
                Program
              </Link>
              <span>→</span>
              <span>{program.title}</span>
            </div>
          </AppearOnMount>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[60px] items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col gap-[24px] md:gap-[30px]">
              <AppearOnMount delay={0.2} y={30}>
                <PillBadge text={program.heroBadge} bg={program.cardBg} />
              </AppearOnMount>

              <AppearOnMount delay={0.3} y={30}>
                <h1 className="bp-h1 m-0">{program.title}</h1>
              </AppearOnMount>

              <AppearOnMount delay={0.4} y={30}>
                <p
                  className="bp-body m-0 max-w-[560px]"
                  style={{ color: "#45564b" }}
                >
                  {program.heroDescription}
                </p>
              </AppearOnMount>

              <AppearOnMount
                delay={0.45}
                y={30}
                className="flex flex-wrap items-center gap-[14px]"
              >
                <TactileButton href="/contact" variant="primary">
                  Try a free session
                </TactileButton>
                <TactileButton href="/pricing" variant="white">
                  See pricing
                </TactileButton>
              </AppearOnMount>

              {/* 3 Colored Stat Info Cards (Bl8pglPJK) */}
              <AppearOnMount
                delay={0.55}
                y={30}
                className="grid grid-cols-3 gap-[12px] md:gap-[20px] pt-[10px]"
              >
                {program.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-[20px] border p-[16px] md:p-[20px] flex flex-col items-center justify-center text-center gap-[6px]"
                    style={{
                      backgroundColor: st.bg,
                      borderColor: st.accent,
                      boxShadow: `3px 4px 0px 0px ${st.accent}`,
                    }}
                  >
                    <span className="bp-card-title-lg text-[#14261d]">
                      {st.value}
                    </span>
                    <span className="bp-body text-[13px] md:text-[15px] text-[#14261d]">
                      {st.label}
                    </span>
                  </div>
                ))}
              </AppearOnMount>
            </div>

            {/* Right Photo */}
            <AppearOnMount delay={0.35} y={30} className="lg:col-span-6">
              <div className="rounded-[20px] overflow-hidden aspect-[800/732] w-full">
                <img
                  src={program.heroImage}
                  alt={program.title}
                  className="w-full h-full object-cover rounded-[20px]"
                />
              </div>
            </AppearOnMount>
          </div>
        </div>
      </section>

      {/* 2. COURSE / WHAT'S COVERED */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[60px]">
          <RevealOnScroll delay={0.2}>
            <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
              <span>What&apos;s</span>
              <HighlightWord>covered</HighlightWord>
            </h2>
          </RevealOnScroll>

          {/* 4 Syllabus Track Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] md:gap-[30px]">
            {program.tracks.map((track, idx) => (
              <RevealOnScroll key={track.title} delay={0.25 + idx * 0.1}>
                <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[30px] flex flex-col gap-[20px] h-full">
                  <div className="flex flex-col gap-[12px]">
                    <span
                      className="inline-flex items-center rounded-full px-[14px] py-[4px] bp-body text-[14px] text-[#14261d] w-fit border"
                      style={{
                        backgroundColor: track.badgeBg,
                        borderColor: track.badgeBorder,
                      }}
                    >
                      {track.badge}
                    </span>
                    <h3 className="bp-card-title text-[#14261d] m-0">
                      {track.title}
                    </h3>
                  </div>

                  <ul className="flex flex-col gap-[12px] m-0 p-0 list-none">
                    {track.items.map((item) => (
                      <li key={item} className="flex items-center gap-[8px]">
                        <img
                          src={SITE_ASSETS.checkIcon}
                          alt=""
                          aria-hidden="true"
                          className="w-[16px] h-[16px] shrink-0"
                        />
                        <span className="bp-body text-[#45564b]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Learning Formats */}
          <div
            className={`grid grid-cols-1 ${
              program.formats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            } gap-[24px] md:gap-[30px]`}
          >
            {program.formats.map((fmt, idx) => (
              <RevealOnScroll key={fmt.title} delay={0.35 + idx * 0.1}>
                <div className="rounded-[20px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[30px] flex items-start gap-[20px] h-full">
                  <div
                    className="w-[46px] h-[46px] rounded-[10px] bg-white border flex items-center justify-center shrink-0"
                    style={{
                      borderColor: program.iconBorder,
                      boxShadow: `3px 4px 0px 0px ${program.iconShadow}`,
                    }}
                  >
                    <img
                      src={fmt.icon}
                      alt=""
                      className="w-[22px] h-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="bp-card-title text-[#14261d] m-0">
                      {fmt.title}
                    </h3>
                    <p className="bp-body m-0" style={{ color: "#45564b" }}>
                      {fmt.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED MENTOR */}
      <section className="w-full pt-[80px] md:pt-[100px] xl:pt-[140px] bg-[#f4f0e5]">
        <div className="bp-container">
          <RevealOnScroll delay={0.2}>
            <div
              className="rounded-[24px] p-[24px] md:p-[40px] grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-[50px] items-center"
              style={{ backgroundColor: mentor.cardBg }}
            >
              <div className="lg:col-span-5">
                <div className="rounded-[16px] overflow-hidden aspect-[800/768] w-full">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-[20px]">
                <PillBadge
                  text={mentor.role}
                  bg="#f4f0e5"
                  textColor="#14261d"
                />
                <h2
                  className="bp-h2 m-0"
                  style={{ color: mentor.textColor }}
                >
                  {mentor.name}
                </h2>
                <p
                  className="bp-body m-0 max-w-[600px]"
                  style={{ color: mentor.subTextColor }}
                >
                  {mentor.fullBio}
                </p>

                <div className="flex flex-wrap gap-[8px]">
                  {mentor.specialties.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full px-[16px] py-[6px] bp-body text-[14px] bg-[#f4f0e5] text-[#14261d]"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="inline-flex items-center rounded-full px-[16px] py-[6px] bp-body text-[14px] bg-[#eae4d3] text-[#14261d]">
                    {mentor.ageRange}
                  </span>
                </div>

                <div className="pt-[10px] flex flex-wrap gap-[14px]">
                  <TactileButton href="/contact" variant="primary">
                    Try a free session
                  </TactileButton>
                  <TactileButton
                    href={`/mentor/${mentor.slug}`}
                    variant="white"
                  >
                    View mentor profile
                  </TactileButton>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. PROGRAM FAQs */}
      <FaqSection
        items={program.faqs}
        headingPrefix={[program.title]}
        headingHighlight="answered"
      />

      {/* 5. CTA */}
      <CTABanner variant="review" />
    </>
  );
}
