"use client";

import { GENERAL_FAQS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { FaqAccordion, FaqItem } from "../ui/FaqAccordion";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";

interface FaqSectionProps {
  items?: FaqItem[];
  headingPrefix?: string[];
  headingHighlight?: string;
  badgeText?: string;
}

export function FaqSection({
  items = GENERAL_FAQS,
  headingPrefix = ["Questions", "parents", "and", "schools"],
  headingHighlight = "ask",
  badgeText = "Frequently asked questions",
}: FaqSectionProps) {
  return (
    <section
      id="faqs"
      className="w-full py-[80px] md:py-[100px] xl:py-[140px] bg-(--bp-cream)"
    >
      <div className="bp-container flex flex-col items-center gap-[36px] md:gap-[50px]">
        <RevealOnScroll
          delay={0.2}
          className="flex flex-col items-center text-center gap-[14px]"
        >
          {badgeText && <PillBadge text={badgeText} bg="#f0c9df" />}
          <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-1">
            {headingPrefix.map((word, idx) => (
              <span key={idx}>{word}</span>
            ))}
            <HighlightWord>{headingHighlight}</HighlightWord>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.35} className="w-full">
          <FaqAccordion items={items} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
