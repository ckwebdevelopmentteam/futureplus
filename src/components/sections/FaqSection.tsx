"use client";

import { GENERAL_FAQS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { FaqAccordion, FaqItem } from "../ui/FaqAccordion";
import { HighlightWord } from "../ui/HighlightWord";

interface FaqSectionProps {
  items?: FaqItem[];
  headingPrefix?: string[];
  headingHighlight?: string;
}

export function FaqSection({
  items = GENERAL_FAQS,
  headingPrefix = ["No", "stress,", "no"],
  headingHighlight = "surprises",
}: FaqSectionProps) {
  return (
    <section className="w-full py-[80px] md:py-[100px] xl:py-[150px] bg-[#f4f0e5]">
      <div className="bp-container flex flex-col items-center gap-[40px] md:gap-[50px]">
        <RevealOnScroll delay={0.2}>
          <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
            {headingPrefix.map((word, idx) => (
              <span key={idx}>{word}</span>
            ))}
            <HighlightWord>{headingHighlight}</HighlightWord>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.4} className="w-full">
          <FaqAccordion items={items} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
