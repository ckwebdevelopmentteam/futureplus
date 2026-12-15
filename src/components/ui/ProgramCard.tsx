"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ProgramItem } from "@/data/site-data";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";

interface ProgramCardProps {
  program: ProgramItem;
  variant?: "stacked" | "horizontal";
}

const MotionLink = motion.create(Link);

export function ProgramCard({
  program,
  variant = "stacked",
}: ProgramCardProps) {
  const isStacked = variant === "stacked";

  return (
    <MotionLink
      href={`/program/${program.slug}`}
      initial="rest"
      whileHover="hover"
      className={`group block rounded-[16px] overflow-hidden p-[16px] md:p-[20px] h-full ${
        isStacked
          ? "flex flex-col justify-between"
          : "grid grid-cols-1 sm:grid-cols-2 gap-[20px] md:gap-[30px]"
      }`}
      style={{ backgroundColor: program.cardBg }}
    >
      <div
        className={`flex flex-col justify-between ${
          isStacked ? "pb-[24px] md:pb-[30px]" : "h-full"
        }`}
      >
        {/* Icon badge with offset accent shadow frame */}
        <div
          className="w-[44px] md:w-[50px] aspect-square rounded-[10px] pt-[1px] pl-[1px] flex items-start justify-start shrink-0"
          style={{ backgroundColor: program.iconShadow }}
        >
          <div className="w-[40px] md:w-[46px] aspect-square rounded-[9px] bg-white flex items-center justify-center p-[6px]">
            <img
              src={program.icon}
              alt={`${program.title} icon`}
              className="w-[20px] h-[20px] object-contain"
            />
          </div>
        </div>

        {/* Title & description */}
        <div
          className={`flex flex-col gap-[6px] ${
            isStacked ? "pt-[14px]" : "pt-[24px] md:pt-[40px]"
          }`}
        >
          <h3 className="bp-card-title-lg text-[#14261d] m-0">
            {program.title}
          </h3>
          <p
            className={`bp-body m-0 ${isStacked ? "line-clamp-2" : ""}`}
            style={{ color: "#45564b" }}
          >
            {program.shortDescription}
          </p>
        </div>
      </div>

      {/* Rounded photo with Framer hover scale */}
      <div
        className={`relative rounded-[10px] overflow-hidden w-full ${
          isStacked ? "aspect-[1.45/1]" : "h-[220px] sm:h-full min-h-[210px]"
        }`}
      >
        <motion.img
          src={program.cardImage}
          alt={program.title}
          variants={{
            rest: { scale: 1 },
            hover: { scale: isStacked ? 1.05 : 1.1 },
          }}
          transition={FRAMER_TWEEN}
          className="w-full h-full object-cover rounded-[10px]"
        />
      </div>
    </MotionLink>
  );
}
