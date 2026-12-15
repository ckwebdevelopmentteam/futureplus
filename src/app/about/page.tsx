"use client";

import {
  ABOUT_COUNTERS,
  ABOUT_PRINCIPLES,
  ABOUT_TEACH_STEPS,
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
import { WaveDivider } from "@/components/ui/WaveDivider";
import { OnlineSection } from "@/components/sections/OnlineSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <>
      {/* 1. ABOUT HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col items-center text-center">
          <div className="max-w-[900px] w-full flex flex-col items-center gap-[24px] md:gap-[30px] pb-[20px]">
            <AppearOnMount delay={0.2} y={30}>
              <PillBadge text="Since 2018" bg="#f6d7e8" />
            </AppearOnMount>

            <AppearOnMount delay={0.35} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>We</span>
                <span>started</span>
                <span>with</span>
                <span>one</span>
                <span>stubborn</span>
                <HighlightWord>belief</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount delay={0.45} y={30} className="max-w-[680px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                There&apos;s no such thing as a kid who &quot;just isn&apos;t good at&quot;
                math, or reading, or code. There are only explanations that
                haven&apos;t clicked yet. BrightPath exists to find the one that
                does.
              </p>
            </AppearOnMount>
          </div>
        </div>

        {/* Curved Ticker + Scallop Transition */}
        <motion.div
          initial={{ opacity: 0.001 }}
          animate={{ opacity: 1 }}
          transition={{ ...FRAMER_TWEEN, delay: 0.25 }}
          className="relative z-10 -mx-[80px] my-[10px] pb-[14px]"
        >
          <ArcTextMarquee height={190} />
        </motion.div>

        <WaveDivider variant="default" />
      </section>

      {/* 2. COUNTERS */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
        <div className="bp-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] md:gap-[30px]">
            {ABOUT_COUNTERS.map((stat, idx) => (
              <RevealOnScroll key={stat.label} delay={0.2 + idx * 0.1}>
                <div
                  className="rounded-[20px] border p-[24px] md:p-[30px] flex flex-col gap-[10px] items-start h-full"
                  style={{
                    backgroundColor: stat.bg,
                    borderColor: stat.accent,
                    boxShadow: `4px 5px 0px 0px ${stat.accent}`,
                  }}
                >
                  <span className="bp-stat text-[#14261d]">
                    <AnimatedStat value={stat.value} />
                  </span>
                  <p className="bp-body m-0 text-[#45564b]">{stat.label}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW WE TEACH */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
        style={{ backgroundColor: "#c9e0f2" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll delay={0.2}>
            <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
              <span>How</span>
              <span>we</span>
              <HighlightWord>teach</HighlightWord>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[30px]">
            {ABOUT_TEACH_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.num} delay={0.3 + idx * 0.12}>
                <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[30px] flex flex-col gap-[24px] h-full">
                  <div
                    className="w-[46px] h-[46px] rounded-[10px] border flex items-center justify-center bp-body text-[#14261d]"
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.accent,
                      boxShadow: `4px 4px 0px 0px ${item.accent}`,
                    }}
                  >
                    {item.num}
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="bp-card-title text-[#14261d] m-0">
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
        </div>
      </section>

      {/* 4. ONLINE / IN-CENTER */}
      <OnlineSection variant="about" />

      {/* 5. TEAM */}
      <TeamSection bgColor="#f4f0e5" />

      {/* 6. PRINCIPLES */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll delay={0.2}>
            <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
              <span>Start</span>
              <span>where</span>
              <HighlightWord>you are</HighlightWord>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[30px]">
            {ABOUT_PRINCIPLES.map((item, idx) => (
              <RevealOnScroll key={item.num} delay={0.3 + idx * 0.1}>
                <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[30px] flex items-start gap-[20px] md:gap-[24px] h-full">
                  <div
                    className="w-[46px] h-[46px] rounded-[10px] border flex items-center justify-center shrink-0 bp-body text-[#14261d]"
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
        </div>
      </section>

      {/* 7. CTA */}
      <CTABanner variant="alt" />
    </>
  );
}
