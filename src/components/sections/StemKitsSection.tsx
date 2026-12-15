"use client";

import { buildWhatsAppUrl, STEM_KITS } from "@/data/site-data";
import { motion } from "framer-motion";
import { FRAMER_TWEEN, RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

export function StemKitsSection({ bgColor = "#eae4d3" }: { bgColor?: string }) {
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

          <div className="shrink-0">
            <TactileButton
              href={buildWhatsAppUrl(
                "Hi Future+ Foundery! I'd like to enquire about the 3 Hands-on STEM Kits (Rocket Launcher, Hydraulic Plane Launcher, Telescope)."
              )}
              variant="primary"
            >
              Enquire STEM Kits
            </TactileButton>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[30px]">
          {STEM_KITS.map((kit, idx) => (
            <RevealOnScroll key={kit.id} delay={0.2 + idx * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={FRAMER_TWEEN}
                className="group rounded-[22px] border p-[20px] md:p-[24px] flex flex-col justify-between gap-[20px] h-full"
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
                    <span className="inline-flex rounded-full bg-[#1b3428] text-[#f4f0e5] px-[12px] py-[4px] text-[12px] font-semibold">
                      DIY Kit
                    </span>
                  </div>

                  <div className="w-full aspect-[4/3.8] rounded-[16px] overflow-hidden bg-white border border-[rgba(20,38,29,0.12)] p-[8px]">
                    <img
                      src={kit.image}
                      alt={`${kit.title} — Future+ Foundery STEM Kit`}
                      className="w-full h-full object-contain rounded-[10px] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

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

                <div className="flex flex-wrap gap-[8px]">
                  {kit.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-white/90 px-[12px] py-[5px] text-[13px] font-medium text-[#14261d]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
