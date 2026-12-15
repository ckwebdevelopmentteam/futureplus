"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MentorItem } from "@/data/site-data";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";

const MotionLink = motion.create(Link);

export function MentorCard({
  mentor,
  showRole = false,
}: {
  mentor: MentorItem;
  showRole?: boolean;
}) {
  return (
    <MotionLink
      href={`/mentor/${mentor.slug}`}
      initial="rest"
      whileHover="hover"
      className="flex flex-col justify-between rounded-[20px] px-[10px] py-[20px] h-full overflow-hidden"
      style={{ backgroundColor: mentor.cardBg }}
    >
      <div className="flex flex-col gap-[20px]">
        <div className="flex flex-col gap-[4px] px-[10px]">
          <h3
            className="bp-card-title m-0"
            style={{ color: mentor.textColor }}
          >
            {mentor.name}
          </h3>
          <p
            className="bp-body m-0"
            style={{ color: mentor.subTextColor }}
          >
            {showRole ? mentor.role : mentor.subject}
          </p>
        </div>

        <div className="relative rounded-[10px] overflow-hidden w-full aspect-[800/768]">
          <motion.img
            src={mentor.image}
            alt={mentor.name}
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.1 },
            }}
            transition={FRAMER_TWEEN}
            className="w-full h-full object-cover rounded-[10px]"
          />
        </div>
      </div>

      <div className="px-[10px] pt-[20px]">
        <p
          className="bp-body m-0"
          style={{ color: mentor.subTextColor }}
        >
          {mentor.shortBio}
        </p>
      </div>
    </MotionLink>
  );
}
