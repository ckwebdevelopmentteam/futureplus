"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import styles from "./FounderyHero.module.css";

const artwork = "/images/futureplus/hero";
const slides = [
  {
    image: "satellite-workshop",
    label: "Satellite workshop",
    alt: "A student and her teacher discussing a satellite design beside the model",
    position: "58% center",
  },
  {
    image: "robotics-team",
    label: "Robotics team",
    alt: "Students assembling a model vehicle with motors and wires",
    position: "center 58%",
  },
  {
    image: "student-at-microscope",
    label: "Microscope activity",
    alt: "A student looking through a microscope",
    position: "center 46%",
  },
];

export function HeroPhotoCarousel() {
  const carousel = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const inView = useInView(carousel);
  const playing = inView && !hovered && !focused && !paused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 5000);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  function swipe(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    setActive((index) => (index + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
  }

  return (
    <div
      ref={carousel}
      role="group"
      aria-roledescription="carousel"
      aria-label="Student projects"
      className={styles.artwork}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className={styles.composition}
        aria-live={playing ? "off" : "polite"}
        onTouchStart={({ touches }) => {
          touchStart.current = touches.length === 1
            ? { x: touches[0].clientX, y: touches[0].clientY }
            : null;
        }}
        onTouchEnd={swipe}
      >
        {slides.map((slide, index) => (
          <img
            key={slide.image}
            src={`${artwork}/${slide.image}.webp`}
            srcSet={index === 0 ? `${artwork}/satellite-workshop-640.webp 640w, ${artwork}/satellite-workshop.webp 1120w` : undefined}
            sizes={index === 0 ? "(min-width: 1300px) 620px, (min-width: 900px) 43vw, (min-width: 640px) 600px, 92vw" : undefined}
            alt={slide.alt}
            aria-hidden={index !== active}
            fetchPriority={index === 0 ? "high" : "low"}
            className={styles.photo}
            style={{ objectPosition: slide.position }}
          />
        ))}
      </div>
      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Show ${slide.label}, ${index + 1} of ${slides.length}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
