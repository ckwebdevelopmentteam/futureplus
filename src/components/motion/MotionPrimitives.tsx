"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { createContext, useContext, ReactNode, useEffect, useRef, useState } from "react";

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
  y = 18,
  className = "",
  style,
}: AppearProps) {
  const effectiveDelay = Math.min(delay * 0.25, 0.16);
  return (
    <motion.div
      initial={{ opacity: 1, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...FRAMER_TWEEN, delay: effectiveDelay }}
      className={`fp-reveal ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export const RevealDirection = createContext<"left" | "right" | "bottom">("bottom");

export function RevealOnScroll({
  children,
  delay = 0.15,
  y = 20,
  className = "",
  style,
  from,
  as = "div",
}: AppearProps & { from?: "left" | "right"; as?: "div" | "article" }) {
  const defaultDirection = useContext(RevealDirection);
  const direction = from ?? defaultDirection;
  const Element = motion[as];
  const horizontal = direction !== "bottom";
  const transition = horizontal
    ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
    : FRAMER_TWEEN;
  const initial = horizontal
    ? { opacity: 0, x: direction === "left" ? -36 : 36 }
    : { opacity: 1, y };
  const effectiveDelay = Math.min(delay * 0.25, 0.18);

  return (
    <Element
      initial={initial}
      whileInView={horizontal ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: horizontal ? 0.08 : 0 }}
      transition={{ ...transition, delay: effectiveDelay }}
      className={`fp-reveal ${className}`}
      style={style}
    >
      {children}
    </Element>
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
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || reduceMotion) {
      setDisplay(value);
      return;
    }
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
  }, [isInView, reduceMotion, value]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
