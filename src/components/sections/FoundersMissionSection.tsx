"use client";

import { FOUNDERS, NATIONAL_MISSION, TEAM_SHOWCASE } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

export function FoundersMissionSection({
  bgColor = "var(--bp-cream)",
}: {
  bgColor?: string;
}) {
  return (
    <section
      id="founders"
      className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="bp-container flex flex-col gap-[50px] md:gap-[70px]">
        {/* Founders Heading */}
        <RevealOnScroll
          delay={0.15}
          className="flex flex-col items-center text-center gap-[14px] max-w-[740px] mx-auto"
        >
          <PillBadge text="Leadership & Vision" bg="#ffffff" />
          <h2 className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
            <span>Our</span>
            <HighlightWord>Founders</HighlightWord>
          </h2>
          <p className="bp-body m-0" style={{ color: "#45564b" }}>
            The people behind Future+ Foundery, and the vision that brought it
            to life.
          </p>
        </RevealOnScroll>

        {/* Founder Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-[24px] md:gap-[32px]">
          {FOUNDERS.map((founder, idx) => {
            const quoteBelowPortrait = idx === 1;
            const quote = (
              <blockquote className="rounded-[16px] bg-[#f4f0e5] p-[18px] border-l-4 border-[#0866f5] m-0">
                <p className="bp-card-title text-[20px] text-[#14261d] m-0 leading-[1.3]">
                  “{founder.quoteHighlight}”
                </p>
              </blockquote>
            );

            return (
              <RevealOnScroll key={founder.name} delay={0.22 + idx * 0.12}>
                <div
                  className="rounded-[24px] bg-white border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[34px] flex flex-col gap-[20px] h-full"
                  style={{ boxShadow: `4px 6px 0px 0px ${founder.accent}` }}
                >
                  <div className="grid items-start gap-[24px] sm:grid-cols-[176px_minmax(0,1fr)] xl:grid-cols-[192px_minmax(0,1fr)] 2xl:grid-cols-[208px_minmax(0,1fr)]">
                    <div
                      className="mx-auto w-full max-w-[192px] aspect-square overflow-hidden rounded-[20px] border pt-[8px] sm:max-w-none"
                      style={{
                        backgroundColor: founder.badgeBg,
                        borderColor: founder.accent,
                        boxShadow: `3px 4px 0px 0px ${founder.accent}`,
                      }}
                    >
                      <img
                        src={founder.image}
                        alt={`${founder.name} — ${founder.role}`}
                        className="w-full h-full object-contain object-bottom"
                      />
                    </div>

                    <div className="flex flex-col gap-[12px]">
                      <PillBadge text={founder.label} bg={founder.badgeBg} />
                      <div className="flex flex-col gap-[4px]">
                        <h3 className="bp-card-title-lg text-[#14261d] m-0">
                          {founder.name}
                        </h3>
                        <p className="bp-body text-[15px] text-[#45564b] m-0">
                          {founder.role}
                        </p>
                      </div>
                      {!quoteBelowPortrait && quote}
                    </div>
                  </div>

                  {quoteBelowPortrait && quote}

                  <div className="flex flex-col gap-[12px]">
                    {founder.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="bp-body m-0" style={{ color: "#45564b" }}>
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Our Team Editorial Card */}
        <RevealOnScroll delay={0.28}>
          <div className="rounded-[24px] bg-[#bcd7ec] border border-[#5488b2] p-[22px] md:p-[36px] grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[44px] items-center shadow-[4px_6px_0px_0px_#5488b2]">
            <div className="lg:col-span-6 rounded-[18px] overflow-hidden border border-[rgba(20,38,29,0.16)] bg-white">
              <img
                src={TEAM_SHOWCASE.image}
                alt="Future+ Foundery mentors and operations team"
                className="w-full h-full object-cover aspect-[16/10]"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-[14px]">
              <PillBadge text={TEAM_SHOWCASE.eyebrow} bg="#ffffff" />
              <h3 className="bp-card-title-lg text-[#14261d] m-0 text-[28px] md:text-[36px]">
                {TEAM_SHOWCASE.title}
              </h3>
              <p className="bp-body m-0 text-[#14261d]">
                {TEAM_SHOWCASE.description}
              </p>
              <div className="pt-[6px] flex flex-wrap gap-[12px]">
                <TactileButton href="/contact?type=parent" variant="primary">
                  Enrol Your Child
                </TactileButton>
                <TactileButton href="/schools#partnership" variant="white">
                  School Partnership
                </TactileButton>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* National Mission Dark Forest Block */}
        <RevealOnScroll delay={0.35}>
          <div
            className="rounded-[28px] p-[28px] md:p-[48px] xl:p-[56px] text-[#f4f0e5] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center"
            style={{ backgroundColor: "var(--bp-secondary)" }}
          >
            <div className="lg:col-span-5 flex flex-col gap-[18px]">
              <PillBadge text={NATIONAL_MISSION.eyebrow} bg="#cddd8b" />
              <h2 className="font-display font-bold text-[42px] md:text-[62px] leading-[1.02] tracking-[-0.05em] m-0 text-[#f4f0e5]">
                We Make India{" "}
                <span className="block whitespace-nowrap text-[#FF9933]">No. 1</span>
              </h2>
              <p className="font-display font-medium text-[20px] text-[#d6e59a] m-0">
                {NATIONAL_MISSION.tagline}
              </p>
              <div className="flex flex-wrap gap-[12px] pt-[8px]">
                <TactileButton href="/courses" variant="orange" className="focus-visible:outline-white!">
                  Explore Our Courses
                </TactileButton>
                <TactileButton href="/schools" variant="white">
                  School Partnership
                </TactileButton>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-[16px]">
              {NATIONAL_MISSION.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="bp-body m-0 text-[16px] md:text-[17px] leading-[1.6]"
                  style={{ color: "rgba(244, 240, 229, 0.88)" }}
                >
                  {p}
                </p>
              ))}
              <div className="pt-[8px] flex flex-wrap gap-[10px]">
                <span className="inline-flex rounded-full bg-(--bp-peach) px-[16px] py-[6px] text-[14px] text-(--bp-forest)">
                  One child at a time.
                </span>
                <span className="inline-flex rounded-full bg-(--bp-peach) px-[16px] py-[6px] text-[14px] text-(--bp-forest)">
                  One school at a time.
                </span>
                <span className="inline-flex rounded-full bg-[#ff9933] px-[16px] py-[6px] text-[14px] text-(--bp-forest)">
                  One stronger India.
                </span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
