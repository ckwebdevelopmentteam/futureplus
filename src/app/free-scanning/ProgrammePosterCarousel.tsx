"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type UIEvent } from "react";
import { ScanningRequestButton } from "./ScanningRequestDialog";

const posters = [
  {
    src: "/posters/future-plus-early-career-discovery.webp",
    title: "Early Career Discovery Programme",
    alt: "A boy in an astronaut suit explores space. Future+ Foundery Early Career Discovery Programme for Classes 5–12.",
    placement: "programme-poster",
  },
  {
    src: "/posters/future-plus-career-dream.webp",
    title: "Imagine your child's future",
    alt: "A young boy imagines himself in a civil service uniform while his father watches proudly. Future+ Foundery Early Career Discovery and Development Programme.",
    placement: "programme-poster-career-dream",
  },
  {
    src: "/posters/future-plus-parent-discovery.webp",
    title: "Discover your child's potential",
    alt: "A young girl wearing a doctor’s coat playfully uses a stethoscope with her mother. Future+ Foundery career exploration for Classes 5–12.",
    placement: "programme-poster-parent-discovery",
  },
];

const arrowClass = "grid size-10 shrink-0 place-items-center rounded-full border border-[#e3d9ed] bg-white text-secondary transition-colors hover:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

export function ProgrammePosterCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const autoRotating = !reducedMotion && !hovered && !focused;

  const showPoster = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex = (index + posters.length) % posters.length;
    track.scrollTo({
      left: nextIndex * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionPreference.matches);

    function handleMotionChange(event: MediaQueryListEvent) {
      setReducedMotion(event.matches);
    }

    motionPreference.addEventListener("change", handleMotionChange);
    return () => motionPreference.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    if (!autoRotating) return;

    const timer = window.setTimeout(() => showPoster(activeIndex + 1), 6000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoRotating, showPoster]);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(Math.max(0, Math.min(posters.length - 1, index)));
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Future+ programme posters"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-xl border border-[#ede8f2] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posters.map((poster, index) => (
          <div key={poster.src} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${posters.length}: ${poster.title}`} className="w-full shrink-0 snap-start" aria-hidden={index !== activeIndex}>
            <ScanningRequestButton
              placement={poster.placement}
              ariaLabel={`Enquire about Future+ Foundery: ${poster.title}`}
              tabIndex={index === activeIndex ? 0 : -1}
              className="block w-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-secondary"
            >
              <Image
                src={poster.src}
                alt={poster.alt}
                width={1000}
                height={1250}
                sizes="(min-width: 1280px) 348px, (min-width: 900px) 308px, (min-width: 640px) 540px, 90vw"
                className="h-auto w-full select-none"
                draggable={false}
              />
            </ScanningRequestButton>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous poster" className={arrowClass} onClick={() => showPoster(activeIndex - 1)}>
          <ChevronLeft size={21} aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1">
          {posters.map((poster, index) => (
            <button
              key={poster.src}
              type="button"
              aria-label={`Show poster ${index + 1}: ${poster.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className="grid size-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-secondary"
              onClick={() => showPoster(index)}
            >
              <span className={`h-2 rounded-full transition-[width,background-color] motion-reduce:transition-none ${index === activeIndex ? "w-5 bg-secondary" : "w-2 bg-[#d4c5e1]"}`} aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next poster" className={arrowClass} onClick={() => showPoster(activeIndex + 1)}>
          <ChevronRight size={21} aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" aria-live={autoRotating ? "off" : "polite"}>Poster {activeIndex + 1} of {posters.length}: {posters[activeIndex].title}</p>
    </div>
  );
}
