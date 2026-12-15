"use client";

import { SITE_ASSETS, TESTIMONIALS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { TestimonialCard } from "../ui/TestimonialCard";

export function TestimonialSection({
  showBottomPill = true,
}: {
  showBottomPill?: boolean;
}) {
  return (
    <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
      <div className="bp-container flex flex-col items-center gap-[40px] md:gap-[60px]">
        <RevealOnScroll delay={0.2}>
          <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
            <span>What</span>
            <span>families</span>
            <HighlightWord>say</HighlightWord>
          </h2>
        </RevealOnScroll>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] lg:gap-[40px] items-stretch pt-[10px]">
          {TESTIMONIALS.map((item, idx) => (
            <RevealOnScroll
              key={item.name}
              delay={0.3 + idx * 0.1}
              className={
                idx === 2 ? "md:col-span-2 lg:col-span-1 flex" : "flex"
              }
            >
              <TestimonialCard item={item} />
            </RevealOnScroll>
          ))}
        </div>

        {showBottomPill && (
          <RevealOnScroll delay={0.6}>
            <div
              className="inline-flex flex-wrap items-center justify-center gap-[12px] rounded-full px-[20px] md:px-[30px] py-[14px] md:py-[16px] border"
              style={{
                backgroundColor: "#d6e59a",
                borderColor: "#a0af64",
                boxShadow: "0px 4px 0px 0px #a0af64",
              }}
            >
              <img
                src={SITE_ASSETS.ratingStars}
                alt="5 stars"
                className="h-[13px] w-auto"
              />
              <p className="bp-body m-0 text-[#14261d] text-[15px] md:text-[16px]">
                4.9 / 5 Based on 200+ reviews
              </p>
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
