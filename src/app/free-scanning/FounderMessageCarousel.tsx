"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { FOUNDERS } from "@/data/site-data";

const arrowClass = "grid size-10 shrink-0 place-items-center rounded-full border border-[#e3d9ed] bg-white text-secondary transition-colors hover:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

export function FounderMessageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const founder = FOUNDERS[activeIndex];
  const [intro, ...remainingParagraphs] = founder.paragraphs;
  const autoRotating = !expanded && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(preference.matches);
    function handleMotionChange(event: MediaQueryListEvent) {
      setReducedMotion(event.matches);
    }
    preference.addEventListener("change", handleMotionChange);
    return () => preference.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    if (!autoRotating) return;
    const timer = window.setTimeout(() => setActiveIndex((index) => (index + 1) % FOUNDERS.length), 10000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoRotating]);

  function showFounder(index: number) {
    setActiveIndex((index + FOUNDERS.length) % FOUNDERS.length);
    setExpanded(false);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Messages from our founders"
      className="mt-5"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <article key={founder.name} role="group" aria-roledescription="slide" aria-label={`${activeIndex + 1} of ${FOUNDERS.length}: ${founder.name}`} className="rounded-xl border border-[#eae5ef] bg-white p-4 sm:p-5">
        <div className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-x-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-linear-to-br from-[#eee5fa] to-[#eaf4fc] sm:row-span-2 sm:self-start">
            <Image src={founder.image} alt={founder.name} fill sizes="(min-width: 640px) 148px, 96px" className="object-contain object-bottom" />
          </div>
          <div className="min-w-0 sm:self-end">
            <h3 className="text-lg leading-tight font-bold">{founder.name}</h3>
            <p className="mt-1 text-sm leading-snug text-[#625c6d]">{founder.role}</p>
          </div>
          <blockquote className="col-span-2 rounded-lg border-l-4 border-secondary bg-[#f7f2fc] p-3 text-[15px] leading-relaxed font-semibold text-secondary sm:col-span-1 sm:self-start">
            “{founder.quoteHighlight}”
          </blockquote>
        </div>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#625c6d]">
          <p>{intro}</p>
          {remainingParagraphs.length > 0 && (
            <>
              <div id="founder-more-message" hidden={!expanded} className="space-y-3">
                {remainingParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <button type="button" aria-expanded={expanded} aria-controls="founder-more-message" onClick={() => setExpanded(!expanded)} className="min-h-9 rounded text-sm font-bold text-secondary underline decoration-secondary/40 underline-offset-4 hover:decoration-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
                {expanded ? "Read less" : "Read more"}
              </button>
            </>
          )}
        </div>
      </article>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous founder" className={arrowClass} onClick={() => showFounder(activeIndex - 1)}><ChevronLeft size={21} aria-hidden="true" /></button>
        <div className="flex items-center gap-1">
          {FOUNDERS.map((person, index) => (
            <button key={person.name} type="button" aria-label={`Show message from ${person.name}`} aria-current={index === activeIndex ? "true" : undefined} className="grid size-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-secondary" onClick={() => showFounder(index)}>
              <span aria-hidden="true" className={`h-2 rounded-full transition-[width,background-color] motion-reduce:transition-none ${index === activeIndex ? "w-5 bg-secondary" : "w-2 bg-[#d4c5e1]"}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next founder" className={arrowClass} onClick={() => showFounder(activeIndex + 1)}><ChevronRight size={21} aria-hidden="true" /></button>
      </div>
      <p className="sr-only" aria-live={autoRotating ? "off" : "polite"}>Showing message {activeIndex + 1} of {FOUNDERS.length}: {founder.name}</p>
    </div>
  );
}
