"use client";

import { SITE_ASSETS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

interface CTABannerProps {
  variant?: "home" | "alt" | "review" | "intro";
  mentorFirstName?: string;
}

export function CTABanner({
  variant = "home",
  mentorFirstName,
}: CTABannerProps) {
  return (
    <section
      className="relative w-full overflow-hidden py-[80px] md:py-[120px] xl:py-[160px]"
      style={{ backgroundColor: "#f9d8c0" }}
    >
      {/* Background decorative illustrations per variant */}
      {variant === "home" && (
        <div
          className="pointer-events-none select-none hidden md:block"
          aria-hidden="true"
        >
          <img
            src={SITE_ASSETS.ctaHomeLeftSun}
            alt=""
            className="hidden xl:block absolute left-[6%] top-[46%] w-[96px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaHomeLeftBooks}
            alt=""
            className="absolute -left-[80px] xl:-left-[40px] bottom-0 w-[260px] md:w-[340px] xl:w-[440px] h-auto opacity-95"
          />
          <img
            src={SITE_ASSETS.ctaHomeLeftBooklet}
            alt=""
            className="hidden lg:block absolute left-[24%] -bottom-[10px] w-[140px] xl:w-[190px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaHomeRightPencils}
            alt=""
            className="absolute -right-[40px] xl:right-0 bottom-0 w-[220px] md:w-[300px] xl:w-[400px] h-auto opacity-95"
          />
        </div>
      )}

      {variant === "alt" && (
        <div
          className="pointer-events-none select-none hidden md:block"
          aria-hidden="true"
        >
          <img
            src={SITE_ASSETS.ctaAltLeftHand}
            alt=""
            className="absolute left-0 bottom-0 w-[240px] md:w-[320px] xl:w-[420px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaAltPencil}
            alt=""
            className="hidden lg:block absolute right-[22%] top-[14%] w-[120px] xl:w-[160px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaAltNotebook}
            alt=""
            className="absolute right-[4%] bottom-[20px] w-[140px] xl:w-[200px] h-auto"
          />
        </div>
      )}

      {variant === "review" && (
        <div
          className="pointer-events-none select-none hidden md:block"
          aria-hidden="true"
        >
          <img
            src={SITE_ASSETS.ctaReviewCap}
            alt=""
            className="absolute left-[4%] top-[18%] w-[120px] xl:w-[190px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaReviewBadge}
            alt=""
            className="absolute left-[8%] bottom-[14%] w-[90px] xl:w-[130px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaAltNotebook}
            alt=""
            className="absolute right-[5%] bottom-[16%] w-[130px] xl:w-[200px] h-auto"
          />
        </div>
      )}

      {variant === "intro" && (
        <div
          className="pointer-events-none select-none hidden md:block"
          aria-hidden="true"
        >
          <img
            src={SITE_ASSETS.ctaHomeLeftBooks}
            alt=""
            className="absolute -left-[60px] bottom-0 w-[260px] md:w-[360px] xl:w-[480px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaIntroBooks}
            alt=""
            className="absolute -right-[40px] bottom-[-12px] w-[260px] md:w-[360px] xl:w-[480px] h-auto"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="bp-container relative z-10 flex flex-col items-center text-center">
        <div className="max-w-[900px] w-full flex flex-col items-center gap-[30px] md:gap-[40px] xl:gap-[50px]">
          <div className="flex flex-col items-center gap-[16px]">
            <RevealOnScroll delay={0.2}>
              <PillBadge
                text={
                  variant === "home"
                    ? "Free intro Session"
                    : variant === "intro"
                      ? "Free intro session"
                      : "Better tomorrow. No commitment."
                }
                bg={variant === "home" ? "#ffffff" : "#f6d7e8"}
              />
            </RevealOnScroll>

            <RevealOnScroll delay={0.3}>
              {variant === "home" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
                  <span>Start</span>
                  <span>learning</span>
                  <span>with</span>
                  <HighlightWord>confidence</HighlightWord>
                </h2>
              )}

              {variant === "alt" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
                  <span>Turn</span>
                  <span>learning</span>
                  <span>into</span>
                  <span>lasting</span>
                  <HighlightWord>success</HighlightWord>
                </h2>
              )}

              {variant === "review" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
                  <span>Turn</span>
                  <span>learning</span>
                  <span>Into</span>
                  <span>deeper</span>
                  <HighlightWord>understanding</HighlightWord>
                </h2>
              )}

              {variant === "intro" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
                  <span>Meet</span>
                  <span>{mentorFirstName || "your tutor"}</span>
                  <span>for</span>
                  <HighlightWord>free</HighlightWord>
                  <span>anytime</span>
                </h2>
              )}
            </RevealOnScroll>
          </div>

          <div className="flex flex-col items-center gap-[30px] w-full">
            <RevealOnScroll delay={0.4} className="max-w-[580px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                {variant === "home" &&
                  "Meet a mentor, find your level, and get a personal learning plan no commitment, no card required."}
                {variant === "alt" &&
                  "Meet a mentor, find your level, and get a personal learning plan, no commitment, no card required."}
                {variant === "review" &&
                  "Start with a free session, meet your tutor, find the right level, and get a plan."}
                {variant === "intro" &&
                  "Your first session is completely free, No hidden fees, no pressure, no strings attached. Walk away with a personalised learning plan built around your child's goals and learning style."}
              </p>
            </RevealOnScroll>

            {/* Buttons / Action Card */}
            {variant === "home" && (
              <RevealOnScroll
                delay={0.5}
                className="flex flex-wrap items-center justify-center gap-[16px]"
              >
                <TactileButton href="/contact" variant="primary">
                  Claim your free session
                </TactileButton>
                <TactileButton href="/contact" variant="white">
                  Talk to an advisor
                </TactileButton>
              </RevealOnScroll>
            )}

            {variant === "alt" && (
              <RevealOnScroll
                delay={0.5}
                className="flex flex-wrap items-center justify-center gap-[16px]"
              >
                <TactileButton href="/mentor" variant="primary">
                  Meet a mentor
                </TactileButton>
                <TactileButton href="/program" variant="white">
                  Browse programs
                </TactileButton>
              </RevealOnScroll>
            )}

            {variant === "review" && (
              <RevealOnScroll delay={0.6} className="w-full max-w-[760px]">
                <div className="rounded-[20px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.12)] px-[20px] md:px-[30px] py-[20px] flex flex-col md:flex-row items-center justify-between gap-[20px] md:gap-[24px]">
                  <div className="flex flex-col sm:flex-row items-center gap-[18px] md:gap-[28px] flex-1">
                    {/* Overlapping avatars */}
                    <div className="flex items-center -space-x-3">
                      {[
                        SITE_ASSETS.avatar1,
                        SITE_ASSETS.avatar2,
                        SITE_ASSETS.avatar3,
                      ].map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt="Parent avatar"
                          className="w-[52px] h-[52px] rounded-full object-cover border-2 border-[#f4f0e5]"
                        />
                      ))}
                    </div>

                    <div className="flex flex-col items-center sm:items-start gap-[6px]">
                      <img
                        src={SITE_ASSETS.ratingStars}
                        alt="5 star rating"
                        className="h-[14px] w-auto"
                      />
                      <p className="bp-body m-0 text-[15px]" style={{ color: "#14261d" }}>
                        4.9 / 5 Based on 200+ reviews
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-[2px] md:w-[2px] md:h-[52px] bg-[rgba(20,38,29,0.12)]" />

                  <div className="md:pl-[20px] w-full md:w-auto flex justify-center">
                    <TactileButton href="/contact" variant="primary" className="w-full md:w-auto">
                      Book your spot
                    </TactileButton>
                  </div>
                </div>
              </RevealOnScroll>
            )}

            {variant === "intro" && (
              <RevealOnScroll delay={0.6} className="w-full max-w-[810px]">
                <div className="rounded-[20px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.12)] px-[20px] md:px-[30px] py-[20px] flex flex-col md:flex-row items-center justify-between gap-[20px] md:gap-[24px]">
                  <div className="flex items-center gap-[16px] md:gap-[20px] flex-1 w-full">
                    <div
                      className="w-[46px] h-[46px] md:w-[60px] md:h-[60px] rounded-[12px] bg-[#f6d7e8] border border-[#be8fa9] flex items-center justify-center shrink-0"
                      style={{ boxShadow: "3px 4px 0px 0px #be8fa9" }}
                    >
                      <img
                        src={SITE_ASSETS.ctaIntroClockIcon}
                        alt=""
                        className="w-[22px] md:w-[28px] h-auto"
                      />
                    </div>
                    <div className="flex flex-col items-start gap-[4px] text-left">
                      <h3 className="bp-card-title text-[#14261d] m-0">
                        Book your free intro session
                      </h3>
                      <div className="flex items-center gap-[10px]">
                        <span className="bp-body text-[15px]">15-30 min</span>
                        <span className="w-[4px] h-[4px] rounded-full bg-[#45564b]" />
                        <span className="bp-body text-[15px]">One-on-one</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] md:w-[2px] md:h-[52px] bg-[rgba(20,38,29,0.12)]" />

                  <div className="w-full md:w-auto flex justify-center">
                    <TactileButton href="/contact" variant="primary" className="w-full md:w-auto">
                      Book the intro session
                    </TactileButton>
                  </div>
                </div>
              </RevealOnScroll>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
