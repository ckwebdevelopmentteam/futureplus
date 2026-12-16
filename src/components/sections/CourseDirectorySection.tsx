"use client";

import { useMemo, useState } from "react";
import {
  COURSE_TRACKS,
  CourseItem,
  COURSES,
  SITE_CONFIG,
  TrackId,
} from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { NotchedProjectCard } from "../ui/notched-project-card";
import { TactileButton } from "../ui/TactileButton";

interface CourseDirectorySectionProps {
  initialTrack?: TrackId | "all";
  showHeader?: boolean;
  showSearch?: boolean;
  bgColor?: string;
  maxCourses?: number;
}

export function CourseDirectorySection({
  initialTrack = "all",
  showHeader = true,
  showSearch = true,
  bgColor = "#eae4d3",
  maxCourses,
}: CourseDirectorySectionProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackId | "all">(
    initialTrack
  );
  const [query, setQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((c) => {
      const matchesTrack =
        selectedTrack === "all" || c.trackId === selectedTrack;
      if (!matchesTrack) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.trackLabel.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.includes(q))
      );
    });
  }, [selectedTrack, query]);

  const isSearching = query.trim().length > 0;
  const displayedCourses = useMemo(() => {
    if (!maxCourses || isSearching) return filteredCourses;
    return filteredCourses.slice(0, maxCourses);
  }, [filteredCourses, maxCourses, isSearching]);

  const hasMoreCourses =
    typeof maxCourses === "number" &&
    !isSearching &&
    filteredCourses.length > displayedCourses.length;

  return (
    <section
      id="all-courses"
      className="w-full py-[80px] md:py-[100px] xl:py-[140px]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="bp-container flex flex-col gap-[36px] md:gap-[48px]">
        {showHeader && (
          <RevealOnScroll
            delay={0.15}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]"
          >
            <div className="flex flex-col gap-[12px] max-w-[760px]">
              <span className="bp-body-medium fp-gradient-text-readable uppercase tracking-[0.06em] text-[13px]">
                15 Industry Foundations
              </span>
              <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                <span>A</span>
                <span>World</span>
                <span>of</span>
                <HighlightWord>Possibilities</HighlightWord>
              </h2>
              <p className="bp-body m-0 max-w-[640px]" style={{ color: "#45564b" }}>
                Future+ Foundery offers students opportunities to explore a range
                of fields through these 15 industry foundations. Each card shows
                how big that field is in India and the world.
              </p>
            </div>

            <div className="shrink-0">
              <TactileButton href="/courses" variant="white">
                Open Full Course Page
              </TactileButton>
            </div>
          </RevealOnScroll>
        )}

        {/* Filter Chips + Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[16px]">
          <div
            className="flex flex-wrap gap-[10px]"
            role="tablist"
            aria-label="Filter courses by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedTrack === "all"}
              onClick={() => setSelectedTrack("all")}
              className={`rounded-full px-[18px] py-[9px] border bp-body-medium text-[14px] md:text-[15px] transition-colors cursor-pointer ${
                selectedTrack === "all"
                  ? "bg-[#103f91] text-white border-[#103f91]"
                  : "bg-white text-[#14261d] border-[rgba(20,38,29,0.2)] hover:border-[#14261d]"
              }`}
            >
              All 15 Courses
            </button>
            {COURSE_TRACKS.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`rounded-full px-[18px] py-[9px] border bp-body-medium text-[14px] md:text-[15px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#103f91] text-white border-[#103f91]"
                      : "bg-white text-[#14261d] border-[rgba(20,38,29,0.2)] hover:border-[#14261d]"
                  }`}
                >
                  {track.title}
                </button>
              );
            })}
          </div>

          {showSearch && (
            <div className="relative w-full lg:w-[340px]">
              <label htmlFor="course-search" className="sr-only">
                Search courses
              </label>
              <input
                id="course-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AI, space, aviation, maths, navy..."
                className="w-full rounded-full bg-white border border-[rgba(20,38,29,0.22)] px-[20px] py-[11px] pr-[42px] bp-body text-[#14261d] placeholder:text-[#45564b]/70 focus:outline-none focus:border-[#0866F5]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#45564b] hover:text-[#14261d] cursor-pointer font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          )}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[36px] text-center flex flex-col items-center gap-[12px]">
            <p className="bp-card-title text-[#14261d] m-0">
              No course matches that search.
            </p>
            <p className="bp-body text-[#45564b] m-0">
              Try a shorter word, or clear the search to see all 15.
            </p>
            <TactileButton
              variant="white"
              onClick={() => {
                setQuery("");
                setSelectedTrack("all");
              }}
            >
              Show All 15 Courses
            </TactileButton>
          </div>
        ) : (
          <div className="flex flex-col gap-[36px] md:gap-[44px]">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[24px] lg:gap-x-[32px] gap-y-[44px]">
              {displayedCourses.map((course) => (
                <CourseCard key={course.slug} course={course} />
              ))}
            </div>

            {hasMoreCourses && (
              <div className="flex justify-center">
                <TactileButton href="/courses" variant="primary">
                  Show More Courses →
                </TactileButton>
              </div>
            )}
          </div>
        )}

        {/* Required Statistical Disclaimer */}
        <p
          className="bp-body text-[14px] m-0 max-w-[820px]"
          style={{ color: "#45564b" }}
        >
          {SITE_CONFIG.disclaimer}
        </p>
      </div>
    </section>
  );
}

export function CourseCard({ course }: { course: CourseItem }) {
  const track = COURSE_TRACKS.find(({ id }) => id === course.trackId);

  return (
    <NotchedProjectCard
      href={`/courses/${course.slug}`}
      title={course.title}
      description={course.shortDescription}
      image={course.cardImage}
      imageAlt={course.title}
      imageClassName={course.cardImagePosition}
      badge={`${course.number} · ${course.shortName}`}
      accent="#e8722c"
      accentForeground="#ffffff"
      tags={[
        { label: course.trackLabel, backgroundColor: track?.cardBg, borderColor: track?.accentBorder },
        { label: "4 live classes · 1 month" },
      ]}
      statSlot={
        <div className="rounded-[18px] bg-[#eaf1ff] border border-[#103f91]/15 px-4 py-3.5 transition-colors duration-300 group-hover:border-[#103f91]/35">
          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <span className="font-display font-bold text-[22px] leading-none text-[#14261d]">
              {course.bigStat}
            </span>
            <span className="text-[12px] font-medium text-[#45564b]">
              {course.bigCaption}
            </span>
          </div>
          <p className="text-[13px] font-medium text-[#14261d] mt-2 mb-0.5 leading-snug">
            {course.oneLineStat}
          </p>
          <p className="text-[11px] text-[#45564b] m-0">
            Source: {course.source}
          </p>
        </div>
      }
    />
  );
}
