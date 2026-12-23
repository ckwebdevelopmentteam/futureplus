"use client";

import { SITE_ASSETS } from "@/data/site-data";
import { AppearOnMount } from "@/components/motion/MotionPrimitives";
import { TactileButton } from "@/components/ui/TactileButton";

export default function NotFound() {
  return (
    <section className="relative w-full min-h-[82vh] pt-[120px] pb-[100px] bg-(--bp-cream) flex items-center justify-center overflow-hidden">
      {/* Floating school doodle PNGs */}
      <div
        className="pointer-events-none select-none hidden md:block"
        aria-hidden="true"
      >
        <img
          src={SITE_ASSETS.notFoundBooks}
          alt=""
          className="absolute left-[8%] top-[24%] w-[120px] lg:w-[160px] h-auto -rotate-6"
        />
        <img
          src={SITE_ASSETS.notFoundRuler}
          alt=""
          className="absolute right-[10%] top-[20%] w-[100px] lg:w-[130px] h-auto rotate-12"
        />
        <img
          src={SITE_ASSETS.notFoundPencilCup}
          alt=""
          className="absolute left-[14%] bottom-[12%] w-[130px] lg:w-[180px] h-auto"
        />
        <img
          src={SITE_ASSETS.notFoundStar}
          alt=""
          className="absolute right-[14%] bottom-[18%] w-[64px] lg:w-[80px] h-auto"
        />
      </div>

      <div className="bp-container relative z-10 flex flex-col items-center text-center gap-[24px] md:gap-[30px] max-w-[660px]">
        <AppearOnMount delay={0.15} y={30}>
          <div className="relative inline-flex items-center justify-center">
            <img
              src={SITE_ASSETS.notFoundScribble}
              alt=""
              aria-hidden="true"
              className="absolute -top-[16px] -right-[26px] w-[70px] md:w-[100px] h-auto pointer-events-none"
            />
            <span className="font-display font-bold text-[110px] md:text-[160px] leading-none tracking-[-0.06em] text-[#14261d]">
              4<span className="fp-gradient-text">0</span>4
            </span>
          </div>
        </AppearOnMount>

        <AppearOnMount delay={0.3} y={30}>
          <h1 className="bp-h2 m-0">This page slipped away</h1>
        </AppearOnMount>

        <AppearOnMount delay={0.4} y={30}>
          <p className="bp-body m-0" style={{ color: "#45564b" }}>
            We couldn&apos;t find that Future+ Foundery page. Explore all 15
            industry foundations or enrol your child in Classes 5–10.
          </p>
        </AppearOnMount>

        <AppearOnMount
          delay={0.5}
          y={30}
          className="flex flex-wrap items-center justify-center gap-[14px]"
        >
          <TactileButton href="/courses" variant="primary">
            Explore 15 Courses
          </TactileButton>
          <TactileButton href="/" variant="white">
            Back to home
          </TactileButton>
        </AppearOnMount>
      </div>
    </section>
  );
}
