"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FAQ_SPRING, FRAMER_TWEEN } from "../motion/MotionPrimitives";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const accordionId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full max-w-[700px] mx-auto flex flex-col gap-[16px]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] overflow-hidden"
          >
            <button
              type="button"
              id={`${accordionId}-question-${idx}`}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={isOpen ? `${accordionId}-answer-${idx}` : undefined}
              className="fp-faq-trigger w-full flex items-center justify-between gap-[10px] text-left px-[20px] md:px-[30px] py-[16px] md:py-[24px] cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-secondary"
            >
              <span className="bp-card-title text-[#14261d] flex-1">
                {item.question}
              </span>

              {/* 38px circular + / - icon */}
              <span
                className="relative w-[34px] h-[34px] md:w-[38px] md:h-[38px] rounded-full border border-[rgba(20,38,29,0.2)] shrink-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-[14px] md:w-[16px] h-[2px] bg-[#14261d] rounded-full" />
                <motion.span
                  animate={{
                    rotate: isOpen ? 90 : 0,
                    opacity: isOpen ? 0 : 1,
                  }}
                  transition={reduceMotion ? { duration: 0 } : FRAMER_TWEEN}
                  className="absolute w-[2px] h-[14px] md:h-[16px] bg-[#14261d] rounded-full"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${accordionId}-answer-${idx}`}
                  role="region"
                  aria-labelledby={`${accordionId}-question-${idx}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : FRAMER_TWEEN}
                  className="overflow-hidden"
                >
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={reduceMotion ? { duration: 0 } : FAQ_SPRING}
                    className="px-[20px] md:px-[30px] pb-[18px] md:pb-[24px]"
                  >
                    <p className="bp-body m-0 max-w-[600px]" style={{ color: "#45564b" }}>
                      {item.answer}
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
