"use client";

import { useEffect, useState } from "react";
import { BASIC_FOUNDATION_PROGRAMME, TrackId } from "@/data/site-data";
import { AppearOnMount, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { CourseDirectorySection } from "@/components/sections/CourseDirectorySection";
import { CTABanner } from "@/components/sections/CTABanner";
import { StemKitsSection } from "@/components/sections/StemKitsSection";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { WaveDivider } from "@/components/ui/WaveDivider";

const VALID_TRACKS: TrackId[] = ["technology", "business", "skills", "careers"];

export function CoursesPageClient() {
  const [initialTrack, setInitialTrack] = useState<TrackId | "all">("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const track = params.get("track") as TrackId | null;
    if (track && VALID_TRACKS.includes(track)) {
      setInitialTrack(track);
    }
  }, []);

  return (
    <>
      {/* 1. COURSES HERO */}
      <section
        className="relative w-full pt-[100px] md:pt-[130px] xl:pt-[146px] overflow-hidden"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col items-center text-center pb-[36px] md:pb-[50px]">
          <div className="max-w-[900px] w-full flex flex-col items-center gap-[22px] md:gap-[28px]">
            <AppearOnMount delay={0.15} y={18}>
              <PillBadge
                text="Course Directory · 15 Industry Foundations"
                bg="#ffffff"
              />
            </AppearOnMount>

            <AppearOnMount delay={0.25} y={18}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>Fields</span>
                <span>That</span>
                <span>Shape</span>
                <HighlightWord>Tomorrow</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount delay={0.32} y={18} className="max-w-[700px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                15 industry foundations for Classes 5–10, each with the real size
                of its industry in India and the world. Pick any one for the{" "}
                <strong className="text-[#14261d]">
                  Basic Foundation Programme
                </strong>
                : 4 live online classes over 1 month.
              </p>
            </AppearOnMount>

            <AppearOnMount
              delay={0.38}
              y={18}
              className="flex flex-wrap items-center justify-center gap-[14px]"
            >
              <TactileButton href="/contact?type=parent" variant="primary">
                Enrol Your Child
              </TactileButton>
              <TactileButton href="/schools#partnership" variant="white">
                Partner With Us
              </TactileButton>
            </AppearOnMount>
          </div>
        </div>

        <WaveDivider variant="default" />
      </section>

      {/* 2. FILTERABLE & SEARCHABLE 15-COURSE GRID (SSG ready) */}
      <CourseDirectorySection
        key={initialTrack}
        initialTrack={initialTrack}
        bgColor="#f4f0e5"
        showHeader={false}
      />

      {/* 3. BASIC FOUNDATION SUMMARY STRIP */}
      <section
        id="pathway"
        className="w-full py-[60px] md:py-[80px] bg-[#eae4d3]"
      >
        <div className="bp-container">
          <RevealOnScroll delay={0.2}>
            <div className="rounded-[24px] bg-[#f0c9df] border border-[#be8fa9] p-[24px] md:p-[40px] flex flex-col lg:flex-row lg:items-center justify-between gap-[24px]">
              <div className="flex flex-col gap-[10px] max-w-[760px]">
                <PillBadge text={BASIC_FOUNDATION_PROGRAMME.durationSub} bg="#ffffff" />
                <h2 className="bp-card-title-lg text-[#14261d] m-0">
                  {BASIC_FOUNDATION_PROGRAMME.title} — Start With Any One Course
                </h2>
                <p className="bp-body m-0 text-[#14261d]">
                  {BASIC_FOUNDATION_PROGRAMME.description}
                </p>
              </div>
              <div className="shrink-0">
                <TactileButton href="/contact?type=parent" variant="primary">
                  Choose Your First Course
                </TactileButton>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. STEM KITS */}
      <StemKitsSection bgColor="#f4f0e5" />

      {/* 5. HOME CONVERSION CTA */}
      <CTABanner variant="home" />
    </>
  );
}
