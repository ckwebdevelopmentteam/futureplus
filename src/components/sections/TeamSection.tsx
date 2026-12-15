"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MENTORS, SITE_ASSETS } from "@/data/site-data";
import { FRAMER_TWEEN, RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { MentorCard } from "../ui/MentorCard";

const MotionLink = motion.create(Link);

export function TeamSection({
  bgColor = "#c9e0f2",
}: {
  bgColor?: string;
}) {
  return (
    <section
      className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="bp-container flex flex-col items-center gap-[40px] md:gap-[50px]">
        <RevealOnScroll delay={0.2}>
          <h2 className="bp-h2 text-center m-0 flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1">
            <span>Meet</span>
            <span>the</span>
            <HighlightWord>mentors</HighlightWord>
          </h2>
        </RevealOnScroll>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[24px] md:gap-[30px]">
          {MENTORS.map((mentor, idx) => (
            <RevealOnScroll key={mentor.slug} delay={0.25 + idx * 0.1}>
              <MentorCard mentor={mentor} />
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll
          delay={0.5}
          className="flex flex-wrap items-center justify-center gap-[10px]"
        >
          <span className="bp-body text-[#14261d]">
            Want to know more about our mentors?
          </span>

          <MotionLink
            href="/mentor"
            initial="rest"
            whileHover="hover"
            className="inline-flex items-center gap-[6px] group"
          >
            <span className="relative bp-label-display text-[#45564b] group-hover:text-[#14261d] transition-colors duration-400 pb-[2px]">
              Meet the team
              <span className="absolute bottom-0 left-0 right-0 h-[1px] rounded bg-[#45564b] group-hover:bg-[#14261d] transition-colors duration-400" />
            </span>
            <motion.img
              src={SITE_ASSETS.arrowRightDark}
              alt=""
              aria-hidden="true"
              variants={{
                rest: { x: 0 },
                hover: { x: 4 },
              }}
              transition={FRAMER_TWEEN}
              className="w-[14px] h-auto"
            />
          </MotionLink>
        </RevealOnScroll>
      </div>
    </section>
  );
}
