"use client";

import { motion } from "framer-motion";
import {
  OFFICES,
  PATHWAY_STAGES,
  SITE_CONFIG,
} from "@/data/site-data";
import {
  AnimatedStat,
  AppearOnMount,
  FRAMER_TWEEN,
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
    bg: "#c9e0f2",
    accent: "#5488b2",
  },
  {
    value: "5–10",
    label: "Built for school Classes 5–10",
    bg: "#d6e59a",
    accent: "#a0af64",
  },
  {
    value: "4",
    label: "Progressive pathway stages",
    bg: "#f6d7e8",
    accent: "#be8fa9",
  },
  {
    value: "4 Classes",
    label: "1-month Basic Foundation Discovery",
    bg: "#f9d8c0",
    accent: "#ba9275",
  },
];

export function AboutPageClient() {
  return (
    <>
      {/* 1. ABOUT HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col items-center text-center">
          <div className="max-w-[920px] w-full flex flex-col items-center gap-[22px] md:gap-[28px] pb-[20px]">
            <AppearOnMount delay={0.15} y={30}>
              <PillBadge
                text={`About ${SITE_CONFIG.name} · ${SITE_CONFIG.parentOrg}`}
                bg="#ffffff"
              />
            </AppearOnMount>

            <AppearOnMount delay={0.28} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>Every</span>
                <span>Child</span>
                <span>Has</span>
                <HighlightWord>Potential</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount
              delay={0.36}
              y={30}
              className="max-w-[700px] flex flex-col gap-[12px]"
            >
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                The world is changing rapidly, creating new industries, careers
                and possibilities for the next generation. Future+ Foundery aims
                to connect school education with the opportunities of tomorrow.
              </p>
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                Our progressive learning journey takes students from{" "}
                <strong className="text-[#14261d]">
                  Discovery to Foundation, Advanced Learning and Real Industry
                  Learning
                </strong>{" "}
                — contributing to a generation of curious, confident and
                future-ready young Indians.
              </p>
            </AppearOnMount>

            <AppearOnMount delay={0.44} y={30}>
              <TactileButton href="/courses" variant="primary">
                Explore 15 Industry Foundations
              </TactileButton>
            </AppearOnMount>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ ...FRAMER_TWEEN, delay: 0.15 }}
          className="relative z-10 -mx-[80px] my-[10px] pb-[14px]"
        >
          <ArcTextMarquee height={190} />
        </motion.div>

        <WaveDivider variant="default" />
      </section>

      {/* 2. COUNTERS */}
      <section className="w-full py-[70px] md:py-[90px] xl:py-[120px] bg-[#f4f0e5]">
        <div className="bp-container">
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
        style={{ backgroundColor: "#c9e0f2" }}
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
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOUNDERS & NATIONAL MISSION */}
      <FoundersMissionSection bgColor="#f4f0e5" />

      {/* 5. OUR PRESENCE ACROSS INDIA */}
      <section
        className="w-full py-[70px] md:py-[90px]"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col gap-[32px]">
          <RevealOnScroll delay={0.18}>
            <h2 className="bp-card-title-lg text-[#14261d] m-0 text-[28px] md:text-[36px]">
              Regional Offices Across India
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px]">
            {OFFICES.map((office) => (
              <RevealOnScroll key={office.label} delay={0.22}>
                <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.16)] p-[24px] h-full flex flex-col gap-[8px]">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.06em] fp-gradient-text-readable">
                    {office.label}
                  </span>
                  <p className="bp-body m-0 text-[#14261d]">
                    {office.streetLines.join(", ")}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <CTABanner variant="home" />
    </>
  );
}
