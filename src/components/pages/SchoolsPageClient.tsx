"use client";

import { SCHOOLS_BENEFITS, SITE_ASSETS } from "@/data/site-data";
import { AppearOnMount, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { CTABanner } from "@/components/sections/CTABanner";
import { PartnerSchoolsMarquee } from "@/components/sections/PartnerSchoolsMarquee";
import { SchoolEnquiryForm } from "@/components/sections/SchoolEnquiryForm";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";

export function SchoolsPageClient() {
  return (
    <>
      {/* 1. SCHOOLS HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "var(--bp-stone)" }}
      >
        <div className="bp-container pb-[40px] md:pb-[60px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] items-center">
            <div className="lg:col-span-7 flex flex-col gap-[22px] md:gap-[28px]">
              <AppearOnMount delay={0.15} y={30}>
                <PillBadge
                  text="For School Principals & Management"
                  bg="#cddd8b"
                />
              </AppearOnMount>

              <AppearOnMount delay={0.25} y={30}>
                <h1 className="bp-h1 m-0 flex flex-wrap items-center gap-x-[14px] md:gap-x-[18px] gap-y-1">
                  <span>Build</span>
                  <span>the</span>
                  <span>Future</span>
                  <span>of</span>
                  <span>Your</span>
                  <HighlightWord>Students</HighlightWord>
                </h1>
              </AppearOnMount>

              <AppearOnMount delay={0.34} y={30} className="max-w-[660px] flex flex-col gap-[12px]">
                <p className="bp-body m-0" style={{ color: "#45564b" }}>
                  Every child has the potential to achieve extraordinary things.
                  Future+ Foundery partners with schools to bring future-ready
                  learning into the campus alongside strong academic
                  foundations.
                </p>
                <div className="inline-flex flex-wrap items-center gap-[10px] rounded-full bg-white border border-[rgba(20,38,29,0.16)] px-[18px] py-[8px] w-fit">
                  <span className="bp-body-medium text-[14px] text-[#14261d]">
                    School Education
                  </span>
                  <span className="font-display font-bold text-[18px] fp-gradient-text leading-none">
                    +
                  </span>
                  <span className="bp-body-medium text-[14px] text-[#14261d]">
                    Future Education
                  </span>
                </div>
              </AppearOnMount>

              <AppearOnMount
                delay={0.42}
                y={30}
                className="flex flex-wrap items-center gap-[14px]"
              >
                <TactileButton href="#partnership" variant="primary">
                  Become a Future+ Integrated School
                </TactileButton>
                <TactileButton href="/integrated" variant="white">
                  See Integrated Schools
                </TactileButton>
              </AppearOnMount>
            </div>

            <AppearOnMount delay={0.32} y={30} className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden aspect-[4/4.2] w-full shadow-sm">
                <img
                  src={SITE_ASSETS.counterImage}
                  alt="Students work on a robotics project with two teachers nearby"
                  className="w-full h-full object-cover"
                />
              </div>
            </AppearOnMount>
          </div>
        </div>

        <WaveDivider variant="default" />
      </section>

      {/* 2. SCHOOL BENEFITS + PRINCIPAL MESSAGE */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[130px] bg-(--bp-cream)">
        <div className="bp-container flex flex-col gap-[44px] md:gap-[60px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-stretch">
            {/* Left Benefits Card */}
            <RevealOnScroll delay={0.18} className="lg:col-span-7">
              <div className="rounded-[24px] bg-white border border-[rgba(20,38,29,0.2)] p-[26px] md:p-[40px] flex flex-col justify-between gap-[24px] h-full">
                <div className="flex flex-col gap-[14px]">
                  <PillBadge text="Imagine what your school can offer" bg="#f0c9df" />
                  <h2 className="bp-card-title-lg text-[#14261d] m-0 text-[28px] md:text-[36px]">
                    Why This Matters to Your School
                  </h2>
                  <p className="bp-body m-0" style={{ color: "#45564b" }}>
                    With Future+ Foundery integrated into your school, students
                    explore future-oriented fields through an organised online
                    programme. Your school provides the academic foundation; we
                    add a pathway to explore interests and progressively build
                    skills.
                  </p>
                </div>

                <ul className="flex flex-col gap-[14px] m-0 p-0 list-none">
                  {SCHOOLS_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-[10px]">
                      <img
                        src={SITE_ASSETS.checkIcon}
                        alt=""
                        aria-hidden="true"
                        className="w-[18px] h-[18px] mt-[3px] shrink-0"
                      />
                      <span className="bp-body-medium text-[#14261d]">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            {/* Right Message to Principals */}
            <RevealOnScroll delay={0.28} className="lg:col-span-5">
              <div
                className="rounded-[24px] p-[28px] md:p-[40px] text-[#f4f0e5] flex flex-col justify-between gap-[24px] h-full"
                style={{ backgroundColor: "var(--bp-secondary)" }}
              >
                <div className="flex flex-col gap-[16px]">
                  <PillBadge text="A message to principals" bg="#cddd8b" />
                  <h2 className="bp-card-title-lg text-[#f4f0e5] m-0 text-[26px] md:text-[32px]">
                    Your Responsibility Is Bigger Than Today&apos;s Education.
                  </h2>
                  <p
                    className="bp-body m-0"
                    style={{ color: "rgba(244, 240, 229, 0.88)" }}
                  >
                    As a principal, you help shape the opportunities available
                    to your students. If we believe every child deserves the
                    chance to discover their potential, we must make those
                    opportunities accessible.
                  </p>
                  <p
                    className="bp-body m-0"
                    style={{ color: "rgba(244, 240, 229, 0.88)" }}
                  >
                    If you say yes to Future+ Foundery, your school can take a
                    meaningful step towards helping every student explore their
                    future from within your own school community.
                  </p>
                </div>

                <p className="font-display font-medium text-[18px] text-[#d6e59a] m-0">
                  Let us work together to prepare students for a changing world
                  and contribute to a stronger India.
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* 3. FULL 10-FIELD SCHOOL PARTNERSHIP FORM */}
          <RevealOnScroll delay={0.2}>
            <SchoolEnquiryForm bgColor="var(--bp-section-blue)" />
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. KERALA PARTNER SCHOOLS MARQUEE */}
      <PartnerSchoolsMarquee mode="marquee" bgColor="var(--bp-stone)" />

      {/* 5. CTA */}
      <CTABanner variant="home" />
    </>
  );
}
