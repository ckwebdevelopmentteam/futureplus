"use client";

import { buildWhatsAppUrl, STEM_KITS, type StemKitItem } from "@/data/site-data";
import { RotateCw } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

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

function KitBox3D({ kit, rotated, onRotate }: {
  kit: StemKitItem;
  rotated: boolean;
  onRotate: () => void;
}) {
  const boxVars = {
    "--kit-w": `${kit.boxWidth}px`,
    "--kit-h": `${kit.boxHeight}px`,
    "--kit-d": `${kit.boxDepth}px`,
  } as CSSProperties;

  return (
    <div
      className="fp-kit-stage relative flex h-[264px] w-full items-center justify-center overflow-hidden rounded-[16px] border lg:h-[280px]"
      data-rotated={rotated}
    >
      <div className="fp-kit-model relative flex flex-col items-center">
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

      <button
        type="button"
        aria-label={`Rotate ${kit.title} 3D preview`}
        aria-pressed={rotated}
        onClick={onRotate}
        className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
      >
        <span className="absolute right-3 bottom-3 grid size-7 place-items-center rounded-full border border-[#211331]/10 bg-white/80 text-[#4d4655]">
          <RotateCw size={13} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

export function StemKitsSection({ bgColor = "var(--bp-stone)" }: { bgColor?: string }) {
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
          <TactileButton
            href={buildWhatsAppUrl("Hi Future+ Foundery! Could you share the prices and availability of your STEM kits?")}
            variant="primary"
          >
            Enquire Now
          </TactileButton>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7">
          {STEM_KITS.map((kit, index) => (
            <RevealOnScroll key={kit.id} delay={0.2 + index * 0.1}>
              <article className="fp-kit-card flex h-full flex-col gap-5 rounded-[24px] border p-4 sm:p-5">
                <KitBox3D
                  kit={kit}
                  rotated={rotatedId === kit.id}
                  onRotate={() =>
                    setRotatedId((previous) => previous === kit.id ? null : kit.id)
                  }
                />

                <div className="flex flex-col gap-2 px-1">
                  <p className="m-0 text-xs font-semibold tracking-wide text-secondary">
                    DIY STEM kit · Ages 10+
                  </p>
                  <h3 className="bp-card-title-lg m-0">{kit.title}</h3>
                  <p className="bp-body m-0 text-[#4d4655]">{kit.subtitle}</p>
                </div>

                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-[#211331]/10 px-1 pt-4 pb-1">
                  {kit.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-baseline gap-1.5 text-sm text-[#4d4655]">
                      <span aria-hidden="true" className="text-secondary">·</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
