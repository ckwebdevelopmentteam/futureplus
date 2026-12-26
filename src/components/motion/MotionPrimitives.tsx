"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

export const FRAMER_EASE = [0.22, 1, 0.36, 1] as const;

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
  style?: CSSProperties;
}

/** Short, staggered entrances for above-the-fold content. */
export function AppearOnMount({
  children,
  delay = 0.2,
  y = 18,
  className = "",
  style,
}: AppearProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...FRAMER_TWEEN,
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : Math.min(delay, 0.5),
      }}
      className={`fp-reveal ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/** Reveal once as content enters the viewport, or immediately on keyboard focus. */
export function RevealOnScroll({
  children,
  delay = 0.15,
  y = 28,
  className = "",
  style,
}: AppearProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.12,
    margin: "0px 0px -24px 0px",
  });
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const visible = isInView || focused || reduceMotion;
  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : y }}
      onFocusCapture={() => setFocused(true)}
      transition={{
        ...FRAMER_TWEEN,
        duration: reduceMotion || focused ? 0 : 0.65,
        delay: reduceMotion || focused ? 0 : Math.min(delay, 0.45),
      }}
      className={`fp-reveal ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/** Motion values update outside React's render loop. Touch scrolling stays native. */
export function ParallaxArtwork({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 24 });

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    tiltX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 5);
    tiltY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 5);
  }

  return (
    <motion.figure
      className={`fp-artwork ${className}`}
      style={
        reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      {children}
    </motion.figure>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fp-scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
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

    // Keep years and large numbers close to their final value during the count.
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
