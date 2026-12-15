"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useEffect, useRef, useState } from "react";

export const FRAMER_EASE = [0.44, 0, 0.56, 1] as const;

export const FRAMER_TWEEN = {
  type: "tween" as const,
  duration: 0.4,
  ease: FRAMER_EASE,
};

export const FAQ_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 40,
  mass: 1,
};

interface AppearProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Matches Framer's __framer__appearAnimationsContent on-mount stagger
 * (used for above-the-fold Hero elements).
 */
export function AppearOnMount({
  children,
  delay = 0.2,
  y = 30,
  className = "",
  style,
}: AppearProps) {
  const effectiveDelay = Math.min(delay * 0.4, 0.28);
  return (
    <motion.div
      initial={{ opacity: 0.001, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...FRAMER_TWEEN, delay: effectiveDelay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/**
 * Matches Framer's scroll-triggered __framer__animate (once: true, threshold: 0,
 * initial opacity: 0, y: 30 -> opacity: 1, y: 0).
 */
export function RevealOnScroll({
  children,
  delay = 0.2,
  y = 30,
  className = "",
  style,
}: AppearProps) {
  const effectiveDelay = Math.min(delay * 0.4, 0.28);
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ ...FRAMER_TWEEN, delay: effectiveDelay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animates numeric counter values (e.g. "900+", "92%", "4.9/5", "2018")
 * smoothly when scrolled into view while preserving non-numeric suffixes.
 */
export function AnimatedStat({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    // Parse leading number (int or decimal) and trailing suffix
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;

    // For years like 2018 or large numbers, start near 65% of target for crisp 600ms count
    const startVal = target >= 1000 ? Math.floor(target * 0.92) : 0;
    const duration = 700;
    const startTime = performance.now();

    let rafId = 0;
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (target - startVal) * eased;
      setDisplay(`${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
