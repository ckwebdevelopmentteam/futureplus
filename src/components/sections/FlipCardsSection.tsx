"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FLIP_CARDS } from "@/data/site-data";
import { FRAMER_TWEEN, RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

export function FlipCardsSection() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
      style={{ backgroundColor: "var(--bp-section-blue)" }}
    >
      <div className="bp-container flex flex-col gap-[40px] md:gap-[56px]">
        {/* Header + Equation Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]">
          <RevealOnScroll
            delay={0.15}
            className="flex flex-col gap-[16px] max-w-[760px]"
          >
            <div className="inline-flex flex-wrap items-center gap-[10px] rounded-full bg-white border border-[rgba(20,38,29,0.16)] px-[18px] py-[8px] w-fit">
              <span className="bp-body-medium text-[14px] md:text-[15px] text-[#14261d]">
                School Education
              </span>
              <span className="font-display font-bold text-[18px] fp-gradient-text leading-none">
                +
              </span>
              <span className="bp-body-medium text-[14px] md:text-[15px] text-[#14261d]">
                Future Education
              </span>
            </div>

            <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[14px] gap-y-1">
              <span>Not</span>
              <span>Defined</span>
              <span>by</span>
              <span>School</span>
              <HighlightWord>Marks</HighlightWord>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll
            delay={0.25}
            className="flex flex-col items-start lg:items-end gap-[16px] max-w-[440px]"
          >
            <p
              className="bp-body m-0 lg:text-right"
              style={{ color: "#14261d" }}
            >
              Your child does not need to know their future today. They need
              the opportunity to discover it.
            </p>
            <TactileButton href="/contact?type=parent" variant="primary" className="max-w-full text-center text-balance whitespace-normal!">
              Give Your Child the Opportunity
            </TactileButton>
          </RevealOnScroll>
        </div>

        {/* 4 Interactive Tap-to-Flip Possibility Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[24px] md:gap-[28px]">
          {FLIP_CARDS.map((card, idx) => {
            const isFlipped = !!flipped[card.id];
            return (
              <RevealOnScroll key={card.id} delay={0.2 + idx * 0.1}>
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={isFlipped ? `${card.back} Flip back to the parent thought.` : `${card.front} Flip to discover a possibility.`}
                  className="fp-perspective w-full h-[270px] md:h-[290px] rounded-[20px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-secondary group"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 26,
                    }}
                    className="fp-preserve-3d relative w-full h-full"
                  >
                    {/* Front: Parent Worry */}
                    <div
                      aria-hidden={isFlipped}
                      className="fp-backface-hidden absolute inset-0 rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[24px] md:p-[28px] flex flex-col justify-between transition-transform group-hover:-translate-y-1"
                      style={{ boxShadow: `4px 5px 0px 0px ${card.accent}` }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <PillBadge text="Parent thought" bg="#f4f0e5" />
                        <span className="w-[32px] h-[32px] rounded-full bg-[#eae4d3] flex items-center justify-center text-[15px] text-[#14261d]">
                          ↻
                        </span>
                      </div>

                      <p className="bp-card-title-lg text-[#14261d] m-0 leading-[1.25]">
                        {card.front}
                      </p>

                      <span className="bp-body-medium text-[14px] fp-gradient-text-readable inline-flex items-center gap-[6px]">
                        Tap to turn it around ↻
                      </span>
                    </div>

                    {/* Back: Future+ Possibility */}
                    <div
                      aria-hidden={!isFlipped}
                      className="fp-backface-hidden fp-rotate-y-180 absolute inset-0 rounded-[20px] border p-[24px] md:p-[28px] flex flex-col justify-between"
                      style={{
                        backgroundColor: card.backBg,
                        borderColor: card.accent,
                        boxShadow: `4px 5px 0px 0px ${card.accent}`,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <PillBadge text="Possibility" bg="#ffffff" />
                        <span className="w-[32px] h-[32px] rounded-full bg-white/80 flex items-center justify-center text-[14px] text-[#14261d]">
                          ✓
                        </span>
                      </div>

                      <div className="flex flex-col gap-[8px]">
                        <p className="bp-card-title-lg text-[#14261d] m-0 leading-[1.2]">
                          {card.back}
                        </p>
                        <span className="bp-body text-[14px] text-[#45564b]">
                          Track: {card.tag}
                        </span>
                      </div>

                      <motion.span
                        transition={FRAMER_TWEEN}
                        className="bp-body-medium text-[14px] text-[#14261d] underline underline-offset-4"
                      >
                        Tap to flip back ↺
                      </motion.span>
                    </div>
                  </motion.div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
