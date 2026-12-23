"use client";

import { buildWhatsAppUrl, SITE_ASSETS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

interface CTABannerProps {
  variant?: "home" | "scanning" | "school";
  courseTitle?: string;
}

export function CTABanner({ variant = "home", courseTitle }: CTABannerProps) {
  return (
    <section
      className="relative w-full overflow-hidden py-[80px] md:py-[120px] xl:py-[150px]"
      style={{ backgroundColor: "var(--bp-section-peach)" }}
    >
      {/* Background decorative illustrations matching BrightPath */}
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
            className="absolute -left-[108px] bottom-0 h-auto w-[clamp(192px,24vw,368px)] opacity-95 min-[1024px]:-left-[96px] min-[1280px]:-left-[72px] min-[1740px]:-left-[40px] min-[1740px]:w-[440px]"
          />
          <img
            src={SITE_ASSETS.ctaHomeLeftBooklet}
            alt=""
            className="hidden lg:block absolute left-[24%] -bottom-[10px] w-[140px] xl:w-[190px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaHomeRightPencils}
            alt=""
            className="absolute -right-[64px] bottom-0 h-auto w-[clamp(144px,19vw,320px)] opacity-95 min-[1024px]:-right-[52px] min-[1740px]:right-0 min-[1740px]:w-[400px]"
          />
        </div>
      )}

      {variant === "school" && (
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
            className="hidden xl:block absolute right-[6%] top-[10%] w-[110px] xl:w-[140px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaAltNotebook}
            alt=""
            className="absolute right-[4%] bottom-[20px] w-[140px] xl:w-[200px] h-auto"
          />
        </div>
      )}

      {variant === "scanning" && (
        <div
          className="pointer-events-none select-none hidden md:block"
          aria-hidden="true"
        >
          <img
            src={SITE_ASSETS.ctaHomeLeftBooks}
            alt=""
            className="absolute -left-[60px] bottom-0 w-[260px] md:w-[360px] xl:w-[460px] h-auto"
          />
          <img
            src={SITE_ASSETS.ctaIntroBooks}
            alt=""
            className="absolute -right-[40px] bottom-[-12px] w-[260px] md:w-[360px] xl:w-[460px] h-auto"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="bp-container relative z-10 flex flex-col items-center text-center">
        <div className="max-w-[920px] w-full flex flex-col items-center gap-[30px] md:gap-[40px]">
          <div className="flex flex-col items-center gap-[16px]">
            <RevealOnScroll delay={0.15}>
              <PillBadge
                text={
                  variant === "scanning"
                    ? "100% FREE · Personal Guidance"
                    : variant === "school"
                      ? "School Education + Future Education"
                      : "Start Early. Discover More. Build India's Future."
                }
                bg={variant === "home" ? "#ffffff" : "#f0c9df"}
              />
            </RevealOnScroll>

            <RevealOnScroll delay={0.25}>
              {variant === "home" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
                  <span>Discover</span>
                  <span>the</span>
                  <span>Future</span>
                  <span>Before</span>
                  <span>You</span>
                  <HighlightWord>Choose</HighlightWord>
                </h2>
              )}

              {variant === "school" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
                  <span>Lead</span>
                  <span>Future-Ready</span>
                  <HighlightWord>Education</HighlightWord>
                </h2>
              )}

              {variant === "scanning" && (
                <h2 className="bp-h2-cta text-[#14261d] m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
                  <span>Book</span>
                  <span>Future+</span>
                  <span>Scanning</span>
                  <HighlightWord>Free</HighlightWord>
                </h2>
              )}
            </RevealOnScroll>
          </div>

          <div className="flex flex-col items-center gap-[30px] w-full">
            <RevealOnScroll delay={0.35} className="max-w-[600px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                {variant === "home" &&
                  "Give your child an opportunity to explore 15 future-oriented fields, discover their interests, and build foundational skills from Classes 5–10."}
                {variant === "school" &&
                  "Partner with Future+ Foundery so students in Classes 5–10 explore emerging industries alongside regular academics inside your school community."}
                {variant === "scanning" &&
                  (courseTitle
                    ? `Curious whether ${courseTitle} excites your child? Talk with our specialists in a 100% FREE Future+ Scanning session.`
                    : "Future+ Scanning is our 100% FREE guidance session for parents and students to understand interests and choose the right Basic Foundation course.")}
              </p>
            </RevealOnScroll>

            {variant === "home" && (
              <RevealOnScroll
                delay={0.45}
                className="flex flex-wrap items-center justify-center gap-[16px]"
              >
                <TactileButton href="/contact?type=parent" variant="primary">
                  Enrol Your Child
                </TactileButton>
                <TactileButton href="/schools" variant="white">
                  Partner With Us
                </TactileButton>
              </RevealOnScroll>
            )}

            {variant === "school" && (
              <RevealOnScroll
                delay={0.45}
                className="flex flex-wrap items-center justify-center gap-[16px]"
              >
                <TactileButton href="/schools#partnership" variant="primary">
                  Become a Future+ Integrated School
                </TactileButton>
                <TactileButton href="/integrated" variant="white">
                  See Integrated Schools
                </TactileButton>
              </RevealOnScroll>
            )}

            {variant === "scanning" && (
              <RevealOnScroll delay={0.45} className="w-full max-w-[820px]">
                <div className="rounded-[20px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.12)] px-[20px] md:px-[30px] py-[20px] flex flex-col md:flex-row items-center justify-between gap-[20px] md:gap-[24px]">
                  <div className="flex items-center gap-[16px] md:gap-[20px] flex-1 w-full">
                    <div
                      className="w-[46px] h-[46px] md:w-[60px] md:h-[60px] rounded-[12px] bg-[#f0c9df] border border-[#be8fa9] flex items-center justify-center shrink-0"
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
                        Book Your FREE Future+ Scanning Session
                      </h3>
                      <div className="flex flex-wrap items-center gap-[10px]">
                        <span className="bp-body text-[15px]">100% FREE</span>
                        <span className="w-[4px] h-[4px] rounded-full bg-[#45564b]" />
                        <span className="bp-body text-[15px]">
                          For Parents &amp; Classes 5–10 Students
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] md:w-[2px] md:h-[52px] bg-[rgba(20,38,29,0.12)]" />

                  <div className="w-full md:w-auto flex flex-col sm:flex-row gap-[10px] justify-center">
                    <TactileButton
                      href={
                        courseTitle
                          ? `/contact?type=scanning&course=${encodeURIComponent(
                              courseTitle
                            )}`
                          : "/contact?type=scanning"
                      }
                      variant="primary"
                      className="w-full md:w-auto"
                    >
                      Book Free Session
                    </TactileButton>
                    <a
                      href={buildWhatsAppUrl(
                        courseTitle
                          ? `Hi Future+ Foundery! I'd like to book a FREE Future+ Scanning session for ${courseTitle}.`
                          : undefined
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-secondary bg-white px-[22px] py-[12px] bp-body-medium text-[#14261d] hover:bg-[#eae4d3] transition-colors whitespace-nowrap"
                    >
                      WhatsApp Desk
                    </a>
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
