"use client";

import { SITE_ASSETS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

const ONLINE_BADGES = [
  "After-school slots",
  "Weekend groups",
  "Live online",
  "Homework help",
];

export function OnlineSection({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const isHome = variant === "home";

  return (
    <section
      className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
      style={{ backgroundColor: isHome ? "#d6e59a" : "#f4f0e5" }}
    >
      <div className="bp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[80px] items-center">
          {/* Left Photo */}
          <RevealOnScroll delay={0.2} className="lg:col-span-5">
            <div className="rounded-[20px] overflow-hidden aspect-[800/616] w-full">
              <img
                src={SITE_ASSETS.onlineImage}
                alt="In-center and live online classes"
                className="w-full h-full object-cover rounded-[20px]"
              />
            </div>
          </RevealOnScroll>

          {/* Right Content */}
          <div className="lg:col-span-7 flex flex-col gap-[30px]">
            <RevealOnScroll delay={0.3} className="flex flex-col gap-[14px]">
              <PillBadge
                text="In-center & online"
                bg={isHome ? "#f4f0e5" : "#ffffff"}
              />
              <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                <span>Learn</span>
                <span>where</span>
                <span>you</span>
                <HighlightWord>learn best</HighlightWord>
              </h2>
              <p className="bp-body m-0 max-w-[540px]" style={{ color: "#45564b" }}>
                {isHome
                  ? "Drop in at our center, or join live from home same mentors, same materials, same progress reports every month."
                  : "Drop in at our center, or join live from home, same mentors, same materials, same progress reports every month."}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.4} className="flex flex-col gap-[24px]">
              <div className="flex flex-wrap gap-[10px]">
                {ONLINE_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full px-[20px] py-[8px] bp-body text-[#14261d]"
                    style={{
                      backgroundColor: isHome ? "#f4f0e5" : "#eae4d3",
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {isHome && (
                <div>
                  <TactileButton href="/contact" variant="primary">
                    See schedules
                  </TactileButton>
                </div>
              )}
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
