"use client";

import { buildWhatsAppUrl, STEM_KITS, type StemKitItem } from "@/data/site-data";
import { motion } from "framer-motion";
import { useState, type CSSProperties } from "react";
import { MessageCircle } from "lucide-react";
import { FRAMER_TWEEN, RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";

function KitSpine({ kit }: { kit: StemKitItem }) {
  return (
    <div
      className="fp-kit-spine"
      style={{ background: `linear-gradient(180deg, ${kit.spineBg}, #09152e)` }}
    >
      <span className="fp-kit-spine-name">{kit.title}</span>
      <span
        className="rounded-[5px] bg-white px-[5px] py-[3px] text-center font-bold leading-[1.05] text-[#0866f5]"
        style={{ fontSize: "calc(var(--kit-d) * 0.14)", margin: "5px 0" }}
      >
        Future+
        <br />
        Foundery
      </span>
      <span
        className="rounded-full bg-[#7b2ff7] px-[8px] py-[2px] font-bold text-white"
        style={{ fontSize: "calc(var(--kit-d) * 0.2)" }}
      >
        10+
      </span>
    </div>
  );
}

function KitBox3D({ kit, index }: { kit: StemKitItem; index: number }) {
  const boxVars = {
    "--kit-w": `${kit.boxWidth}px`,
    "--kit-h": `${kit.boxHeight}px`,
    "--kit-d": `${kit.boxDepth}px`,
  } as CSSProperties;

  return (
    <div className="fp-kit-stage relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[16px] border border-[#14261d]/12">
      <div className="fp-kit-stars pointer-events-none absolute inset-0 opacity-75" />
      <div
        className="pointer-events-none absolute top-[-18px] h-[260px] w-[240px]"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(5, 185, 245, 0.24), transparent 72%)",
        }}
      />

      <div
        className="fp-kit-float relative flex flex-col items-center"
        style={{ animationDelay: `${index * 1.1}s` }}
      >
        <div
          className="fp-kit-box"
          style={boxVars}
          role="img"
          aria-label={`${kit.title} — Future+ Foundery 3D STEM Kit box`}
        >
          <div className="fp-kit-face fp-kit-front">
            <img
              src={kit.image}
              alt={`${kit.title} front cover`}
              className="block h-full w-full max-w-none object-fill"
              loading="lazy"
            />
          </div>
          <div
            className="fp-kit-face fp-kit-back"
            style={{ backgroundColor: kit.spineBg }}
          />
          <div className="fp-kit-face fp-kit-right">
            <KitSpine kit={kit} />
          </div>
          <div className="fp-kit-face fp-kit-left">
            <KitSpine kit={kit} />
          </div>
          <div className="fp-kit-face fp-kit-top">
            <img
              src={kit.topImage}
              alt=""
              className="block h-full w-full max-w-none object-fill"
              loading="lazy"
            />
          </div>
          <div className="fp-kit-face fp-kit-bottom" />
        </div>

        <div
          className="fp-kit-shadow pointer-events-none mt-[10px] h-[20px]"
          style={{ width: `${Math.round(kit.boxWidth * 1.2)}px` }}
        />
      </div>

      <span className="pointer-events-none absolute bottom-[10px] right-[12px] rounded-full bg-white/10 px-[10px] py-[3px] text-[11px] font-medium text-[#cfe0ff] backdrop-blur-xs">
        <span className="hidden sm:inline">Hover for 3D view</span>
        <span className="sm:hidden">Tap for 3D view</span>
      </span>
    </div>
  );
}

export function StemKitsSection({ bgColor = "var(--bp-cream)" }: { bgColor?: string }) {
  const [rotatedId, setRotatedId] = useState<string | null>(null);

  return (
    <section
      id="stem-kits"
      className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
        <RevealOnScroll
          delay={0.15}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]"
        >
          <div className="flex flex-col gap-[14px] max-w-[760px]">
            <PillBadge
              text="Future+ STEM Kits · Ages 10+ · Sustainable Material"
              bg="#ffffff"
            />
            <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[14px] gap-y-1">
              <span>3</span>
              <span>Hands-on</span>
              <span>STEM</span>
              <HighlightWord>Kits</HighlightWord>
            </h2>
            <p className="bp-body m-0 max-w-[640px]" style={{ color: "#45564b" }}>
              Hands-on Innovation for Future-Ready Learners. Build it, launch it,
              explore it: science, technology, engineering and maths your child
              can hold.
            </p>
          </div>

        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[30px]">
          {STEM_KITS.map((kit, idx) => (
            <RevealOnScroll key={kit.id} delay={0.2 + idx * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={FRAMER_TWEEN}
                data-rotated={rotatedId === kit.id ? "true" : "false"}
                onClick={() =>
                  setRotatedId((prev) => (prev === kit.id ? null : kit.id))
                }
                className="fp-kit-card group rounded-[22px] border p-[20px] md:p-[24px] flex flex-col justify-between gap-[20px] h-full cursor-pointer"
                style={{
                  backgroundColor: kit.cardBg,
                  borderColor: kit.accentBorder,
                  boxShadow: `4px 6px 0px 0px ${kit.accentBorder}`,
                }}
              >
                <div className="flex flex-col gap-[18px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-white px-[14px] py-[4px] text-[13px] font-semibold text-[#14261d]">
                      {kit.badgeText}
                    </span>
                    <span className="inline-flex rounded-full bg-secondary text-[#f4f0e5] px-[12px] py-[4px] text-[12px] font-semibold">
                      DIY Kit
                    </span>
                  </div>

                  <KitBox3D kit={kit} index={idx} />

                  <div className="flex flex-col gap-[6px]">
                    <h3 className="bp-card-title-lg text-[#14261d] m-0">
                      {kit.title}
                    </h3>
                    <p
                      className="bp-body m-0"
                      style={{ color: "#14261d", opacity: 0.85 }}
                    >
                      {kit.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-[8px]">
                  {kit.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-white/90 px-[12px] py-[5px] text-[13px] font-medium text-[#14261d]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={buildWhatsAppUrl(`Hi Future+ Foundery! Could you share the price and availability of the ${kit.title} STEM kit?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about the ${kit.title} kit on WhatsApp`}
                  onClick={(event) => event.stopPropagation()}
                  className="mt-4 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#14261d]/20 bg-white/90 px-4 text-sm font-semibold text-[#14261d] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                >
                  <MessageCircle size={16} aria-hidden="true" /> Ask about this kit
                </a>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
