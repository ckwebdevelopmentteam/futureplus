"use client";

import Image from "next/image";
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
                        <p className="bp-body text-base text-[#45564b] m-0">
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

        <section
          aria-labelledby="team-title"
          className="flex flex-col items-center gap-5 pt-6 text-center md:gap-7 md:pt-10"
        >
          <RevealOnScroll className="flex flex-col items-center gap-3">
            <h2 id="team-title" className="bp-h2 m-0 text-[clamp(1.75rem,8.25vw,2rem)] md:text-[clamp(2rem,5vw,4.5rem)]">
              <span className="block">{TEAM_SHOWCASE.title}</span>
              behind <HighlightWord>{TEAM_SHOWCASE.brand}</HighlightWord>
            </h2>
            <p className="bp-body m-0 max-w-[62ch] text-balance text-(--bp-forest)">
              {TEAM_SHOWCASE.description}
            </p>
          </RevealOnScroll>

          <picture className="block -mx-1 w-[calc(100%+0.5rem)] overflow-hidden rounded-[18px] shadow-[0_8px_24px_#23133116] md:mx-auto md:w-full md:rounded-[28px]">
            <source media="(max-width: 767px)" srcSet={TEAM_SHOWCASE.mobileImage} />
            <Image
              src={TEAM_SHOWCASE.image}
              alt="Future+ Foundery team group photo"
              width={1672}
              height={941}
              className="block aspect-[21/10] h-auto w-full object-cover object-[50%_65%]"
            />
          </picture>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <TactileButton href="/contact?type=parent" variant="primary">
              Enrol Your Child
            </TactileButton>
            <TactileButton href="/schools#partnership" variant="white">
              School Partnership
            </TactileButton>
          </div>
        </section>

        <section
          id="national-mission"
          aria-labelledby="mission-title"
          className="grid items-center gap-6 pt-8 lg:grid-cols-[1.06fr_1fr] lg:gap-x-12 xl:gap-x-16 xl:pt-16"
        >
          <RevealOnScroll className="text-center lg:col-start-1 lg:self-end lg:text-left">
            <PillBadge text={NATIONAL_MISSION.eyebrow} />
            <h2 id="mission-title" className="bp-h2 mt-4 text-[clamp(2.5rem,12vw,4rem)] text-balance lg:text-[min(5.35vw,5rem)]">
              We Make India <HighlightWord className="whitespace-nowrap">No. 1</HighlightWord>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3} className="mx-auto w-full max-w-[32rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:max-[1560px]:pr-12">
            <div className="relative">
              <Image
                src="/images/futureplus/national-mission.webp"
                width={1312}
                height={1199}
                alt="Two students with a model rocket and books in front of India Gate, framed by the Indian tricolour"
                className="h-auto w-full"
              />
              {/* A separate static background keeps the paper texture out of the flight animation. */}
              <Image
                src="/images/futureplus/mission-flight.svg"
                alt=""
                width={1312}
                height={320}
                className="pointer-events-none absolute inset-x-0 top-0 hidden h-auto w-full bg-[url('/images/futureplus/mission-sky.svg')] bg-cover motion-safe:block"
              />
            </div>
          </RevealOnScroll>
          <RevealOnScroll className="flex flex-col items-center gap-6 text-center lg:col-start-1 lg:items-start lg:self-start lg:text-left">
            <p className="font-display text-[clamp(1.6rem,2.55vw,2.375rem)] leading-[1.16] font-semibold tracking-[-0.045em]">
              {NATIONAL_MISSION.tagline.map((line) => (
                <span key={line} className="block text-[#21437e] first:text-[#bc510d] last:text-[#167547]">
                  {line}
                </span>
              ))}
            </p>
            <p className="bp-body max-w-[52ch] leading-relaxed text-pretty md:text-lg">
              {NATIONAL_MISSION.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-1 lg:justify-start">
              <TactileButton href="/courses">Explore Our Courses</TactileButton>
              <TactileButton href="/schools" variant="white">School Partnership</TactileButton>
            </div>
          </RevealOnScroll>
        </section>
      </div>
    </section>
  );
}
