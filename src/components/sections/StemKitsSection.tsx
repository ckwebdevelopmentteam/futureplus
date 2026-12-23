"use client";

import { buildWhatsAppUrl, STEM_KITS, type StemKitItem } from "@/data/site-data";
import { ArrowUpRight, RotateCw } from "lucide-react";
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
      className="fp-kit-stage relative grid min-h-[270px] place-items-center sm:min-h-[280px] xl:min-h-[304px]"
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
        className="fp-kit-rotate absolute inset-0 cursor-pointer rounded-t-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      >
        <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-white/30 bg-[#10152a]/70 text-white">
          <RotateCw size={17} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

export function StemKitsSection({ bgColor = "var(--bp-stone)" }: { bgColor?: string }) {
  const [rotatedId, setRotatedId] = useState<StemKitItem["id"] | null>(null);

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
              <article className="fp-kit-card flex h-full rounded-[26px] bg-white p-2.5">
                <div className="fp-kit-scene relative isolate flex w-full flex-col overflow-hidden rounded-[17px]" data-kit={kit.id}>
                  <img className="fp-kit-backdrop" src={kit.image} alt="" loading="lazy" />
                  <KitBox3D
                    kit={kit}
                    rotated={rotatedId === kit.id}
                    onRotate={() =>
                      setRotatedId((previous) => previous === kit.id ? null : kit.id)
                    }
                  />

                  <div className="flex flex-1 flex-col px-4 pt-4 pb-4 text-white xl:px-5 xl:pb-5">
                    <h3 className="fp-kit-title m-0">{kit.title}</h3>
                    <p className="mt-2 mb-0 text-sm leading-relaxed text-white/85">{kit.subtitle}</p>

                    <ul className="mt-3 mb-5 flex flex-wrap gap-x-3 gap-y-1 p-0">
                      {kit.highlights.map((highlight) => (
                        <li key={highlight} className="fp-kit-highlight flex items-baseline gap-1.5 text-xs leading-relaxed text-white/85">
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-3">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold">Ages 10+</span>
                        <span className="text-xs text-white/75">DIY STEM kit</span>
                      </div>
                      <a
                        className="fp-kit-enquire inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-3.5 text-sm font-bold whitespace-nowrap text-[#15182a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        href={buildWhatsAppUrl(`Hi Future+ Foundery! Could you share the price and availability of the ${kit.title} STEM kit?`)}
                        aria-label={`Enquire about the ${kit.title} kit`}
                      >
                        Enquire
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
