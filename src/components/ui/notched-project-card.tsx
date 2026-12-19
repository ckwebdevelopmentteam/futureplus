"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * NotchedProjectCard
 *
 * A card whose cover has a rounded notch bitten out of its bottom-right
 * corner, with the open arrow disc nested cleanly inside it.
 */
export interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  /** Cover photograph */
  image: string;
  imageAlt?: string;
  /** Pill at the top of the cover */
  badge?: string;
  tags?: { label: string; backgroundColor?: string; borderColor?: string }[];
  /** Optional sleek stat/meta block below description */
  statSlot?: React.ReactNode;
  actionSlot?: React.ReactNode;
  /** Optional product screen layered over the cover photo */
  screen?: { src: string; alt: string; className?: string };
  /** Dark wash between the photo and the screen, 0 to 1 */
  dim?: number;
  monochrome?: boolean;
  /** Surface color shared by the card and the filleted notch */
  surface?: string;
  /** Arrow disc fill on hover */
  accent?: string;
  /** Arrow color on hover */
  accentForeground?: string;
  imageClassName?: string;
  className?: string;
}

const DISC = 52;
const BLOCK = 80;
const FILLET = 28;

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  imageAlt = "",
  badge,
  tags = [],
  statSlot,
  actionSlot,
  screen,
  dim = screen ? 0.45 : 0,
  monochrome = false,
  surface = "#faf8f2",
  accent = "#e8722c",
  accentForeground = "#ffffff",
  imageClassName,
  className,
}: NotchedProjectCardProps) {
  const tone = monochrome
    ? "grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0"
    : "transition-transform duration-500";

  return (
    <article
      style={{ backgroundColor: surface }}
      className={cn(
        "flex h-full flex-col rounded-[28px] border border-[#14261d]/12",
        className
      )}
    >
      <Link
        href={href}
        className="group flex flex-1 flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5] focus-visible:ring-offset-4"
      >
        <div className="relative">
          {/* Cover Image */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-[#eae4d3]">
            <img
              src={image}
              alt={screen ? "" : imageAlt}
              className={cn(
                "absolute inset-0 h-full w-full object-cover",
                tone,
                !screen && "group-hover:scale-[1.04]",
                imageClassName
              )}
            />
            {dim > 0 && (
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }}
              />
            )}
            {screen && (
              <img
                src={screen.src}
                alt={screen.alt}
                className={cn(
                  "absolute bottom-0 right-0 w-[82%] origin-bottom-right drop-shadow-[0_18px_40px_rgba(0,0,0,0.5)] group-hover:scale-[1.07]",
                  tone,
                  screen.className
                )}
              />
            )}
            {badge && (
              <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between items-center px-4 pt-4">
                <span className="rounded-full border border-white/40 bg-[#14261d]/75 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#f4f0e5] backdrop-blur-md">
                  {badge}
                </span>
              </div>
            )}
          </div>

          {/* Bottom-right filleted notch cutout in the card surface colour */}
          <div
            aria-hidden
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{
              width: BLOCK,
              height: BLOCK,
              borderTopLeftRadius: 48,
              background: surface,
            }}
          />
          {[
            { bottom: BLOCK, right: 0 },
            { bottom: 0, right: BLOCK },
          ].map((pos, i) => (
            <div
              key={i}
              aria-hidden
              className="absolute pointer-events-none"
              style={{
                ...pos,
                width: FILLET,
                height: FILLET,
                background: `radial-gradient(circle at top left, transparent ${
                  FILLET - 0.5
                }px, ${surface} ${FILLET}px)`,
              }}
            />
          ))}

          {/* Arrow disc nested inside the notch */}
          <span
            aria-hidden
            className="notched-arrow-disc absolute bottom-2 right-2.5 flex items-center justify-center rounded-full border border-[rgba(20,38,29,0.16)] bg-[#faf8f2] text-[#14261d] shadow-[0_2px_10px_rgba(20,38,29,0.06)] transition-[background-color,color,transform,border-color] duration-300 group-hover:scale-105 group-hover:bg-[var(--card-accent)] group-hover:text-[var(--card-accent-fg)] group-hover:border-[var(--card-accent)]"
            style={
              {
                width: DISC,
                height: DISC,
                "--card-accent": accent,
                "--card-accent-fg": accentForeground,
              } as React.CSSProperties
            }
          >
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        {/* Text Content */}
        <div className="flex flex-1 flex-col px-4 pb-5 sm:px-5">
          <h3 className="mt-5 mb-0 font-display text-[22px] md:text-[24px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#14261d] group-hover:text-[#e8722c] transition-colors">
            {title}
          </h3>
          {description && (
            <p className="mt-2 mb-0 text-[15px] leading-relaxed text-[#45564b]">
              {description}
            </p>
          )}

          {(statSlot || tags.length > 0) && (
            <div className="mt-auto pt-4 flex flex-col gap-3.5">
              {tags.length > 0 && (
                <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                  {tags.map(({ label, backgroundColor, borderColor }) => (
                    <li
                      key={label}
                      style={{ backgroundColor, borderColor }}
                      className="rounded-full bg-white border border-[rgba(20,38,29,0.12)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#14261d]"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              )}

              {statSlot}
            </div>
          )}
        </div>
      </Link>
    {actionSlot && <div className="px-4 pb-5 sm:px-5">{actionSlot}</div>}
    </article>
  );
}

export default NotchedProjectCard;
