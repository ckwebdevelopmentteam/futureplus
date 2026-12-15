"use client";

import { COMPARISON_ROWS, PRICING_PLANS } from "@/data/site-data";
import { AppearOnMount, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { PricingCard } from "@/components/ui/PricingCard";
import { TactileButton } from "@/components/ui/TactileButton";
import { FaqSection } from "@/components/sections/FaqSection";

export default function PricingPage() {
  return (
    <>
      {/* 1. HERO + PRICING CARDS */}
      <section
        className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[150px]"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col gap-[50px] md:gap-[70px]">
          <div className="max-w-[860px] mx-auto flex flex-col items-center text-center gap-[24px] md:gap-[30px]">
            <AppearOnMount delay={0.2} y={30}>
              <PillBadge text="Month to month · no lock-in" bg="#f6d7e8" />
            </AppearOnMount>

            <AppearOnMount delay={0.35} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>Simple,</span>
                <span>honest,</span>
                <span>transparent</span>
                <HighlightWord>pricing</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount delay={0.45} y={30} className="max-w-[660px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                Every plan includes the free first session, a personal learning
                plan, and a monthly progress report. Pause or switch anytime.
              </p>
            </AppearOnMount>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] md:gap-[30px]">
            {PRICING_PLANS.map((plan, idx) => (
              <RevealOnScroll
                key={plan.id}
                delay={0.2 + idx * 0.1}
                className={idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <PricingCard
                  plan={plan}
                  href={`/contact?plan=${plan.id}`}
                  buttonLabel={plan.pricingButtonText}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 2. COMPARISON TABLE */}
      <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col items-center gap-[40px] md:gap-[50px]">
          <RevealOnScroll delay={0.2} className="max-w-[880px] text-center">
            <h2 className="bp-h3-lead m-0">
              Comprehensive Comparison of Group, Private, and Intensive{" "}
              <span className="text-[#497e64]">Learning Programs</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.35} className="w-full max-w-[1040px]">
            <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(20,38,29,0.15)] bg-[#eae4d3]/60">
                    <th className="text-left p-[20px] md:p-[24px] bp-card-title text-[#14261d]">
                      Feature
                    </th>
                    <th className="text-center p-[20px] md:p-[24px] bp-card-title text-[#14261d]">
                      Group
                    </th>
                    <th className="text-center p-[20px] md:p-[24px] bp-card-title text-[#14261d] bg-[#1b3428] text-[#f4f0e5]">
                      Private
                    </th>
                    <th className="text-center p-[20px] md:p-[24px] bp-card-title text-[#14261d]">
                      Intensive
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={
                        idx !== COMPARISON_ROWS.length - 1
                          ? "border-b border-[rgba(20,38,29,0.12)]"
                          : ""
                      }
                    >
                      <td className="p-[18px] md:p-[22px] bp-body-medium text-[#14261d]">
                        {row.feature}
                      </td>
                      <td className="p-[18px] md:p-[22px] bp-body text-center text-[#45564b]">
                        {row.group}
                      </td>
                      <td className="p-[18px] md:p-[22px] bp-body-medium text-center text-[#14261d] bg-[#d6e59a]/35">
                        {row.private}
                      </td>
                      <td className="p-[18px] md:p-[22px] bp-body text-center text-[#45564b]">
                        {row.intensive}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 3. FIRST-MONTH PROMISE (BLUSH PINK) */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
        style={{ backgroundColor: "#f6d7e8" }}
      >
        <div className="bp-container flex flex-col items-center text-center gap-[24px] md:gap-[30px] max-w-[780px]">
          <RevealOnScroll delay={0.2}>
            <h2 className="bp-h2 m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
              <span>The</span>
              <span>first-month</span>
              <HighlightWord>promise</HighlightWord>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <p className="bp-body m-0" style={{ color: "#45564b" }}>
              If it&apos;s not working after the first month, whether it&apos;s
              the wrong mentor, format, or fit, we&apos;ll re-match you for
              free or refund the month. Simple as that.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.4}>
            <TactileButton href="/contact" variant="primary">
              Start risk-free
            </TactileButton>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. FAQs */}
      <FaqSection />
    </>
  );
}
