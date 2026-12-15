"use client";

import { PRICING_PLANS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PricingCard } from "../ui/PricingCard";

export function PricingSection() {
  return (
    <section
      id="price"
      className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
      style={{ backgroundColor: "#eae4d3" }}
    >
      <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
        <RevealOnScroll
          delay={0.2}
          className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]"
        >
          <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
            <span>Simple</span>
            <HighlightWord>plans</HighlightWord>
          </h2>
          <p
            className="bp-body m-0 md:text-right"
            style={{ color: "#45564b" }}
          >
            Month to month. Pause or switch anytime.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] md:gap-[30px]">
          {PRICING_PLANS.map((plan, idx) => (
            <RevealOnScroll
              key={plan.id}
              delay={0.3 + idx * 0.1}
              className={idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <PricingCard
                plan={plan}
                href="/pricing"
                buttonLabel={plan.homeButtonText}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
