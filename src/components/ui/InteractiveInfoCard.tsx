"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

interface InteractiveInfoCardProps {
  children: ReactNode;
  className: string;
  labelledBy: string;
  label: string;
  detailsId?: string;
  style?: CSSProperties;
}

/** Shares the same active appearance between mouse hover, touch and keyboard. */
export function InteractiveInfoCard({
  children,
  className,
  labelledBy,
  label,
  detailsId,
  style,
}: InteractiveInfoCardProps) {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const active = hovered || tapped || keyboardFocused;

  useEffect(() => {
    if (!tapped && !keyboardFocused) return;

    function clearOutside(event: PointerEvent) {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) {
        setTapped(false);
        setKeyboardFocused(false);
      }
    }

    function clearOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setTapped(false);
        setKeyboardFocused(false);
      }
    }

    document.addEventListener("pointerdown", clearOutside);
    document.addEventListener("keydown", clearOnEscape);
    return () => {
      document.removeEventListener("pointerdown", clearOutside);
      document.removeEventListener("keydown", clearOnEscape);
    };
  }, [tapped, keyboardFocused]);

  return (
    <article
      ref={ref}
      aria-labelledby={labelledBy}
      data-active={active}
      className={`relative ${className}`}
      style={style}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <button
        type="button"
        className="fp-card-toggle absolute inset-0 z-10 cursor-pointer rounded-[inherit] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
        aria-label={label}
        aria-controls={detailsId}
        aria-expanded={detailsId ? active : undefined}
        aria-pressed={detailsId ? undefined : active}
        onFocus={(event) => setKeyboardFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => {
          setKeyboardFocused(false);
          setTapped(false);
        }}
        onClick={() => {
          setTapped(!active);
          setKeyboardFocused(false);
        }}
      />
      {children}
    </article>
  );
}
