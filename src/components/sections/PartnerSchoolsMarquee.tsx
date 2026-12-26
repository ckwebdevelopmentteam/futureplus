"use client";

import { useMemo, useState } from "react";
import { PARTNER_SCHOOLS, PartnerSchool } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

function SchoolLogoBadge({
  school,
  size = "sm",
}: {
  school: PartnerSchool;
  size?: "sm" | "md";
}) {
  const dim = size === "md" ? "w-[56px] h-[56px]" : "w-[48px] h-[48px]";

  return (
    <div
      className={`${dim} rounded-[12px] border flex items-center justify-center shrink-0 overflow-hidden bg-white`}
      style={{
        backgroundColor: school.logo ? "#ffffff" : school.accentBg,
        borderColor: school.accentBorder,
        boxShadow: `3px 3px 0px 0px ${school.accentBorder}`,
      }}
    >
      {school.logo ? (
        <img
          src={school.logo}
          alt={`${school.name} logo`}
          className="w-full h-full object-contain p-[3px]"
        />
      ) : (
        <span className="font-display font-bold text-[16px] text-[#14261d]">
          {school.initials}
        </span>
      )}
    </div>
  );
}

function SchoolTile({ school }: { school: PartnerSchool }) {
  return (
    <div className="flex items-center gap-[14px] rounded-[16px] bg-white border border-[rgba(20,38,29,0.16)] px-[18px] py-[14px] shrink-0 min-w-[300px] shadow-xs">
      <SchoolLogoBadge school={school} size="sm" />
      <div className="flex flex-col text-left">
        <span className="bp-body-medium text-[15px] text-[#14261d] leading-snug">
          {school.name}
        </span>
        <span className="text-[13px] text-[#45564b]">{school.city}</span>
      </div>
    </div>
  );
}

export function PartnerSchoolsMarquee({
  mode = "marquee",
  bgColor = "var(--bp-stone)",
}: {
  mode?: "marquee" | "searchable";
  bgColor?: string;
}) {
  const [search, setSearch] = useState("");

  const filteredSchools = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return PARTNER_SCHOOLS;
    return PARTNER_SCHOOLS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q)
    );
  }, [search]);

  const rowA = PARTNER_SCHOOLS.slice(0, 5);
  const rowB = PARTNER_SCHOOLS.slice(4);

  return (
    <section
      className="w-full py-[80px] md:py-[100px] xl:py-[130px] overflow-hidden"
      style={{ backgroundColor: bgColor }}
    >
      <div className="bp-container flex flex-col gap-[32px] md:gap-[44px]">
        <RevealOnScroll
          delay={0.15}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-[20px]"
        >
          <div className="flex flex-col gap-[12px]">
            <PillBadge text="Our Partner Schools · Kerala" bg="#ffffff" />
            <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
              <span>Trusted</span>
              <span>by</span>
              <span>schools</span>
              <span>across</span>
              <HighlightWord>Kerala</HighlightWord>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            {mode === "searchable" ? (
              <div className="w-full sm:w-[320px]">
                <label htmlFor="school-search" className="sr-only">
                  Search by school or city
                </label>
                <input
                  id="school-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by school name or city..."
                  className="w-full rounded-full bg-white border border-[rgba(20,38,29,0.22)] px-[20px] py-[11px] bp-body text-[#14261d] placeholder:text-[#45564b]/70 focus:outline-none focus:border-[#0866F5]"
                />
              </div>
            ) : (
              <TactileButton href="/integrated" variant="white">
                All Integrated Schools
              </TactileButton>
            )}
          </div>
        </RevealOnScroll>

        {mode === "searchable" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px]">
            {filteredSchools.length === 0 ? (
              <div className="col-span-full rounded-[20px] bg-white border border-[rgba(20,38,29,0.16)] p-[32px] text-center">
                <p className="bp-card-title text-[#14261d] m-0">
                  No partner school matches that search.
                </p>
              </div>
            ) : (
              filteredSchools.map((s) => (
                <div
                  key={s.name}
                  className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[22px] flex items-center gap-[16px]"
                >
                  <SchoolLogoBadge school={s} size="md" />
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="bp-card-title text-[#14261d] m-0 text-[18px] md:text-[20px]">
                      {s.name}
                    </h3>
                    <p className="bp-body text-[14px] text-[#45564b] m-0">
                      {s.city}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="fp-marquee-group flex flex-col gap-[18px] -mx-[20px] md:-mx-[40px] py-[6px]">
            <div className="overflow-hidden">
              <div className="fp-marquee-track gap-[18px]">
                {[...rowA, ...rowA, ...rowA].map((s, idx) => (
                  <SchoolTile key={`a-${s.name}-${idx}`} school={s} />
                ))}
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="fp-marquee-track-reverse gap-[18px]">
                {[...rowB, ...rowB, ...rowB].map((s, idx) => (
                  <SchoolTile key={`b-${s.name}-${idx}`} school={s} />
                ))}
              </div>
            </div>
          </div>
        )}

        <RevealOnScroll delay={0.3}>
          <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[22px] md:p-[28px] flex flex-col sm:flex-row items-center justify-between gap-[16px]">
            <p className="bp-card-title text-[#14261d] m-0">
              Want your school on this list?
            </p>
            <TactileButton href="/schools#partnership" variant="primary" className="max-w-full text-center text-balance whitespace-normal!">
              Become a Future+ Integrated School
            </TactileButton>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
