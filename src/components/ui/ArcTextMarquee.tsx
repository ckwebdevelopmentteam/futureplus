"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ARC_TICKER_TEXT } from "@/data/site-data";

interface ArcTextMarqueeProps {
  text?: string;
  bgColor?: string;
  textColor?: string;
  duration?: number;
  className?: string;
  height?: number;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function buildWavePath(
  width: number,
  height: number,
  frequency: number,
  ampPercent: number,
  bgPadding: number,
  fontSize: number
) {
  const ribbonHeight = fontSize * 0.96 + bgPadding * 2;
  const margin = clamp(fontSize * 0.9 + ribbonHeight / 2, 6, 220);
  const innerH = Math.max(1, height - margin * 2);
  const amp = innerH * clamp(ampPercent / 100, 0.02, 0.48);
  const baseline = height * 0.5;
  const samples = 200;

  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = t * width;
    const y = baseline + Math.sin(t * Math.PI * 2 * frequency) * amp;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
}

function extendPath(
  pathEl: SVGPathElement | null,
  d: string,
  extLen: number
): string {
  if (!pathEl || extLen <= 0) return d;
  let total = 0;
  try {
    total = pathEl.getTotalLength();
  } catch {
    return d;
  }
  if (!total) return d;
  const startPt = pathEl.getPointAtLength(0);
  const endPt = pathEl.getPointAtLength(total);
  const rest = d.replace(/^M\s*[-\d.eE+]+[\s,]+[-\d.eE+]+\s*/, "");
  return `M ${(startPt.x - extLen).toFixed(2)} ${startPt.y.toFixed(2)} L ${startPt.x.toFixed(2)} ${startPt.y.toFixed(2)} ${rest} L ${(endPt.x + extLen).toFixed(2)} ${endPt.y.toFixed(2)}`;
}

export function ArcTextMarquee({
  text = ARC_TICKER_TEXT,
  bgColor = "#497e64",
  textColor = "#f4f0e5",
  duration = 120,
  className = "",
  height = 170,
}: ArcTextMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const basePathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const rafRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);

  const [size, setSize] = useState({ w: 0, h: height });
  const [textLen, setTextLen] = useState(1200);
  const [pathLen, setPathLen] = useState(1600);
  const [extendedPath, setExtendedPath] = useState("");
  const [inView, setInView] = useState(true);

  const uid = useId().replace(/:/g, "");
  const pathId = `arc-path-${uid}`;
  const extPathId = `arc-ext-${uid}`;
  const maskId = `arc-mask-${uid}`;

  const fontSize = 20;
  const bgPadding = 10;
  const ribbonWidth = fontSize * 0.96 + bgPadding * 2;
  const dy = fontSize * 0.23;
  const isPhone = size.w > 0 && size.w < 810;
  const frequency = isPhone ? 1 : 2;
  const ampPercent = isPhone ? 36 : 28;
  const separator = " · ";
  const unitText = useMemo(() => {
    const formatted = text.replace(/\b\w/g, (c) => c.toUpperCase());
    return formatted + separator;
  }, [text]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize({ w: Math.round(rect.width), h: Math.round(rect.height || height) });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0 }
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [height]);

  const basePath = useMemo(() => {
    const w = Math.max(100, size.w);
    const h = Math.max(100, size.h);
    return buildWavePath(w, h, frequency, ampPercent, bgPadding, fontSize);
  }, [size.w, size.h, frequency, ampPercent]);

  useEffect(() => {
    const measure = () => {
      if (!measureRef.current) return;
      try {
        const len = measureRef.current.getComputedTextLength();
        if (len > 0) setTextLen(len);
      } catch {
        // ignore
      }
    };
    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(measure));
    }
    const timer = window.setTimeout(measure, 120);
    return () => window.clearTimeout(timer);
  }, [unitText, size.w]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const pEl = basePathRef.current;
      let total = 0;
      try {
        total = pEl?.getTotalLength?.() ?? 0;
      } catch {
        total = 0;
      }
      setPathLen(total);
      setExtendedPath(extendPath(pEl, basePath, textLen) || basePath);
    });
    return () => cancelAnimationFrame(id);
  }, [basePath, textLen]);

  const repeatCount = useMemo(() => {
    const t = Math.max(1, textLen);
    const p = Math.max(1, pathLen || Math.max(size.w, size.h) * 3);
    return Math.max(15, Math.ceil((p + t * 8) / t) + 6);
  }, [textLen, pathLen, size.w, size.h]);

  const repeatedText = useMemo(
    () => Array(repeatCount).fill(unitText).join(""),
    [repeatCount, unitText]
  );

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    const tp = textPathRef.current;
    if (!tp || !inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const span = Math.max(1, textLen);
    const stepPerFrame = span / (Math.max(4, duration) * 60);
    let last = performance.now();

    const tick = (now: number) => {
      const dt = now - last;
      if (dt >= 16) {
        const frames = Math.min(dt / 16.667, 4);
        last = now;
        offsetRef.current = (offsetRef.current - stepPerFrame * frames + span) % span;
        tp.setAttribute("startOffset", offsetRef.current.toFixed(2));
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [duration, textLen, inView]);

  const maskStrokeWidth = clamp(
    ribbonWidth + fontSize * 2.6,
    fontSize * 2.6,
    2200
  );

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-visible select-none pointer-events-none ${className}`}
      style={{
        height: `${height}px`,
        transform: "rotate(-4deg)",
      }}
    >
      {size.w > 0 && (
        <svg
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="block overflow-visible"
          aria-label={text}
        >
          <defs>
            <path ref={basePathRef} id={pathId} d={basePath} />
            <path id={extPathId} d={extendedPath || basePath} />
            <mask id={maskId} maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width={size.w} height={size.h} fill="black" />
              <path
                d={basePath}
                fill="none"
                stroke="white"
                strokeWidth={maskStrokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </defs>

          {/* Hidden text measurement element */}
          <text
            ref={measureRef}
            x="0"
            y="-9999"
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-bricolage), 'Bricolage Grotesque', sans-serif",
              fontSize: `${fontSize}px`,
              fontWeight: 300,
              letterSpacing: "0px",
              visibility: "hidden",
            }}
          >
            {unitText}
          </text>

          {/* Solid green curved ribbon background */}
          <path
            d={basePath}
            fill="none"
            stroke={bgColor}
            strokeWidth={ribbonWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Scrolling text along the exact extended curve */}
          <g mask={`url(#${maskId})`}>
            <text
              dy={dy}
              fill={textColor}
              style={{
                fontFamily: "var(--font-bricolage), 'Bricolage Grotesque', sans-serif",
                fontSize: `${fontSize}px`,
                fontWeight: 300,
                letterSpacing: "0px",
              }}
            >
              <textPath
                ref={textPathRef}
                href={`#${extPathId}`}
                startOffset="0"
              >
                {repeatedText}
              </textPath>
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
