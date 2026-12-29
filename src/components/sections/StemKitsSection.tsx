"use client";

import { STEM_KITS, type StemKitItem } from "@/data/site-data";
import { Check, RotateCw } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { StemKitEnquiryDialog } from "./StemKitEnquiryDialog";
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

function KitArtwork({ id }: { id: StemKitItem["id"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 440 320"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute inset-0 size-full"
    >
      {id === "rocket" && (
        <>
          <path strokeDasharray="5 9" d="M-8 294Q85 278 70 219T132 102" />
          <path d="M74 100Q76 121 92 122Q76 125 74 144Q71 125 55 122Q72 120 74 100ZM368 185Q370 202 384 204Q370 206 368 222Q366 206 352 204Q366 202 368 185Z" />
          <path d="M104 169v14m-7-7h14M329 87v19m-9-10h18M327 257v10m-5-5h10" />
        </>
      )}
      {id === "plane" && (
        <>
          <path strokeDasharray="5 8" d="M-10 210C78 224 100 132 65 130S33 214 145 207L292 178Q352 172 379 93" />
          <path d="M355 85L401 62L386 108L376 90Z M376 90L401 62" />
          <path d="M22 100h31m-20-9h38M360 239h48m-20 10h35" />
        </>
      )}
      {id === "telescope" && (
        <>
          <path d="M70 91a25 25 0 1 0 30 31A29 29 0 0 1 70 91Z" />
          <path strokeDasharray="4 6" d="M-8 188L63 211L82 270L156 288M303 112L359 152L408 122L451 180" />
          <path d="M359 131Q361 150 376 152Q361 154 359 173Q357 154 342 152Q357 150 359 131ZM365 241v18m-9-9h18M118 72v14m-7-7h14" />
          <g fill="currentColor">
            <circle cx="63" cy="211" r="4" />
            <circle cx="82" cy="270" r="5" />
            <circle cx="408" cy="122" r="4" />
          </g>
        </>
      )}
    </svg>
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
      className="fp-kit-stage relative grid place-items-center"
      data-kit={kit.id}
      data-rotated={rotated}
    >
      <KitArtwork id={kit.id} />
      <span className="absolute top-4 left-4 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-(--bp-forest)">
        Ages 10+
      </span>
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
        className="fp-kit-rotate absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-secondary"
      >
        <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white text-secondary">
          <RotateCw size={19} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

export function StemKitsSection({ bgColor = "var(--bp-stone)" }: { bgColor?: string }) {
  const [enquiryKit, setEnquiryKit] = useState<StemKitItem["id"] | "all" | null>(null);
  const [rotatedId, setRotatedId] = useState<StemKitItem["id"] | null>(null);

  return (
    <section
      id="stem-kits"
      className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="bp-container flex flex-col gap-[40px] md:gap-[50px] md:max-w-[1560px]! md:px-20!">
        <RevealOnScroll
          delay={0.15}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]"
        >
          <div className="flex flex-col gap-[14px]">
            <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[14px] gap-y-1">
              <span>3 Hands-on</span>
              <span className="inline-flex items-center gap-x-3">
                STEM <HighlightWord compact>Kits</HighlightWord>
              </span>
            </h2>
            <p className="bp-body m-0 max-w-[640px]" style={{ color: "#45564b" }}>
              Build a rocket, launch a plane or look through a telescope. Each kit
              gives children a way to try science and engineering at home.
            </p>
          </div>
          <TactileButton
            onClick={() => setEnquiryKit("all")}
            variant="primary"
          >
            Ask About All Kits
          </TactileButton>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-7">
          {STEM_KITS.map((kit, index) => (
            <RevealOnScroll
              key={kit.id}
              delay={index * 0.32}
              y={12}
              className="row-span-5 grid grid-rows-subgrid mb-7 last:mb-0 sm:mb-0
                sm:max-lg:last:col-span-2 sm:max-lg:last:mx-auto sm:max-lg:last:mt-6
                sm:max-lg:last:w-[calc(50%_-_0.625rem)]"
            >
              <article className="fp-kit-card row-span-5 grid grid-rows-subgrid overflow-hidden rounded-[26px] bg-white">
                <div className="@container">
                  <KitBox3D
                    kit={kit}
                    rotated={rotatedId === kit.id}
                    onRotate={() => setRotatedId((previous) => previous === kit.id ? null : kit.id)}
                  />
                </div>

                <h3 className="fp-kit-title mx-5 mt-6 xl:mx-7">{kit.title}</h3>
                <p className="mx-5 mt-2 text-base leading-relaxed text-(--bp-sage-muted) xl:mx-7">
                  {kit.subtitle}
                </p>
                <ul className="mx-5 my-4 grid content-start gap-1.5 xl:mx-7">
                  {kit.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2 text-note font-medium">
                      <Check size={17} strokeWidth={2.5} className="shrink-0 text-secondary" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="px-5 pt-2 pb-7 xl:px-7 xl:pb-8">
                  <TactileButton
                    fullWidth
                    variant="primary"
                    className="max-sm:px-3!"
                    onClick={() => setEnquiryKit(kit.id)}
                  >
                    Enquire Now
                    <span className="sr-only"> about the {kit.title} kit</span>
                  </TactileButton>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
      {enquiryKit && (
        <StemKitEnquiryDialog initialKit={enquiryKit} onClose={() => setEnquiryKit(null)} />
      )}
    </section>
  );
}
