"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { SITE_ASSETS } from "@/data/site-data";

interface HighlightWordProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "span";
  className?: string;
  compact?: boolean;
}

export function HighlightWord({
  children,
  as: Tag = "span",
  className = "",
  compact = false,
}: HighlightWordProps) {
  const underline = useRef<HTMLImageElement>(null);
  const visible = useInView(underline, { once: true });

  return (
    <span className={`relative inline-flex items-start ${
      compact ? "pr-[0.43em] pb-[0.33em]" : "pr-[24px] md:pr-[30px] pb-[14px] md:pb-[22px]"
    }`}>
      <Tag
        className={`inline-block rotate-[5deg] fp-heading-accent ${className}`}
      >
        {children}
      </Tag>
      <img
        src={SITE_ASSETS.sparkle}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute top-0 right-0 h-auto ${
          compact ? "w-[0.43em]" : "w-[22px] md:w-[32px]"
        }`}
      />
      <img
        ref={underline}
        data-visible={visible}
        src={SITE_ASSETS.underline}
        alt=""
        aria-hidden="true"
        className={`fp-highlight-underline pointer-events-none select-none absolute bottom-0 left-0 right-0 w-full object-fill ${
          compact ? "h-[0.5em]" : "h-[24px] md:h-[38px]"
        }`}
      />
    </span>
  );
}
