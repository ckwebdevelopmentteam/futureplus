"use client";

import Link from "next/link";
import { MentorItem } from "@/data/site-data";
import {
  AppearOnMount,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { TactileButton } from "@/components/ui/TactileButton";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { CTABanner } from "@/components/sections/CTABanner";

export function MentorDetailClient({ mentor }: { mentor: MentorItem }) {
  return (
    <>
      {/* 1. HERO */}
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[140px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[30px] md:gap-[40px]">
          {/* Breadcrumb + Rating Pill */}
          <AppearOnMount
            delay={0.15}
            y={20}
            className="flex flex-wrap items-center justify-between gap-[16px]"
          >
            <div className="flex items-center gap-[10px] bp-body text-[#45564b]">
              <Link
                href="/mentor"
                className="text-[#14261d] hover:text-[#e8722c] transition-colors font-medium"
              >
                Mentors
              </Link>
              <span>→</span>
              <span>{mentor.name}</span>
            </div>

            <div
              className="inline-flex items-center gap-[8px] rounded-full px-[18px] py-[8px] border bp-body-medium text-[#14261d]"
              style={{
                backgroundColor: "#d6e59a",
                borderColor: "#a0af64",
                boxShadow: "0px 3px 0px 0px #a0af64",
              }}
            >
              <span>{mentor.rating}</span>
              <span className="text-[#e8722c]">★</span>
              <span>{mentor.reviewsLabel}</span>
            </div>
          </AppearOnMount>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[60px] items-start">
            {/* Left Portrait + 3 Stat Info Cards */}
            <AppearOnMount
              delay={0.25}
              y={30}
              className="lg:col-span-5 flex flex-col gap-[20px]"
            >
              <div className="rounded-[20px] overflow-hidden aspect-[800/768] w-full">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-full object-cover rounded-[20px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-[12px] md:gap-[16px]">
                {mentor.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-[20px] border p-[14px] md:p-[18px] flex flex-col items-center justify-center text-center gap-[4px]"
                    style={{
                      backgroundColor: st.bg,
                      borderColor: st.accent,
                      boxShadow: `3px 4px 0px 0px ${st.accent}`,
                    }}
                  >
                    <span className="bp-card-title text-[#14261d]">
                      {st.value}
                    </span>
                    <span className="bp-body text-[13px] md:text-[14px] text-[#14261d]">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </AppearOnMount>

            {/* Right Bio & Specialties */}
            <div className="lg:col-span-7 flex flex-col gap-[24px] md:gap-[30px] lg:pt-[10px]">
              <AppearOnMount delay={0.3} y={30}>
                <div className="flex items-center gap-[10px] bp-body-medium text-[#497e64]">
                  <span>{mentor.subject}</span>
                  <span>•</span>
                  <span>{mentor.role}</span>
                </div>
              </AppearOnMount>

              <AppearOnMount delay={0.35} y={30}>
                <h1 className="bp-h1 m-0">{mentor.name}</h1>
              </AppearOnMount>

              <AppearOnMount
                delay={0.4}
                y={30}
                className="flex flex-wrap gap-[10px]"
              >
                {mentor.specialties.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full px-[18px] py-[8px] bp-body text-[15px] bg-[#eae4d3] text-[#14261d]"
                  >
                    {tag}
                  </span>
                ))}
                <span className="inline-flex items-center rounded-full px-[18px] py-[8px] bp-body text-[15px] bg-[#f6d7e8] text-[#14261d]">
                  {mentor.ageRange}
                </span>
              </AppearOnMount>

              <AppearOnMount delay={0.45} y={30}>
                <p
                  className="bp-body m-0 max-w-[620px]"
                  style={{ color: "#45564b" }}
                >
                  {mentor.fullBio}
                </p>
              </AppearOnMount>

              <AppearOnMount
                delay={0.55}
                y={30}
                className="flex flex-wrap items-center gap-[14px]"
              >
                <TactileButton href="/contact" variant="primary">
                  Book a session
                </TactileButton>
                <TactileButton href="/program" variant="white">
                  View all program
                </TactileButton>
              </AppearOnMount>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW MENTOR RUNS A SESSION (LIME GREEN) */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
        style={{ backgroundColor: "#d6e59a" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll delay={0.2}>
            <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
              <span>How</span>
              <span>{mentor.name}</span>
              <span>runs</span>
              <span>a</span>
              <HighlightWord>session</HighlightWord>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[30px]">
            {mentor.sessionFlow.map((block, idx) => (
              <RevealOnScroll key={block.title} delay={0.3 + idx * 0.12}>
                <div className="rounded-[20px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[30px] flex flex-col gap-[20px] h-full">
                  <span
                    className="inline-flex items-center rounded-full px-[16px] py-[6px] bp-body-medium text-[14px] text-[#14261d] w-fit border"
                    style={{
                      backgroundColor: "#ffffff",
                      borderColor: block.accent,
                      boxShadow: `3px 3px 0px 0px ${block.accent}`,
                    }}
                  >
                    {block.timeLabel}
                  </span>
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="bp-card-title text-[#14261d] m-0">
                      {block.title}
                    </h3>
                    <p className="bp-body m-0" style={{ color: "#45564b" }}>
                      {block.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIALS */}
      <TestimonialSection showBottomPill={false} />

      {/* 4. CTA */}
      <CTABanner variant="intro" mentorFirstName={mentor.name} />
    </>
  );
}
