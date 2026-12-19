"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  COURSE_DIRECTORY_ID,
  COURSE_TRACKS,
  CourseItem,
  COURSES,
  TrackId,
  courseDirectoryHref,
} from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { NotchedProjectCard } from "../ui/notched-project-card";
import { TactileButton } from "../ui/TactileButton";

interface CourseDirectorySectionProps {
  track?: TrackId | "all";
  onTrackChange?: (track: TrackId | "all") => void;
  showHeader?: boolean;
  showSearch?: boolean;
  bgColor?: string;
  maxCourses?: number;
}

export function CourseDirectorySection({
  track,
  onTrackChange,
  showHeader = true,
  showSearch = true,
  bgColor = "var(--bp-cream)",
  maxCourses,
}: CourseDirectorySectionProps) {
  const [localTrack, setLocalTrack] = useState<TrackId | "all">("all");
  const selectedTrack = track ?? localTrack;
  const setSelectedTrack = onTrackChange ?? setLocalTrack;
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
      id={COURSE_DIRECTORY_ID}
      tabIndex={-1}
      aria-label="Course directory"
      className={`w-full pb-[64px] md:pb-[80px] xl:pb-[100px] ${showHeader ? "pt-[80px] md:pt-[100px] xl:pt-[140px]" : "pt-6 md:pt-8"}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className={`bp-container flex flex-col ${showHeader ? "gap-[36px] md:gap-[48px]" : "gap-5 md:gap-6"}`}>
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
                Explore 15 industry foundations and see what students will learn
                in each course.
              </p>
            </div>

            <div className="shrink-0">
              <TactileButton href={courseDirectoryHref()} variant="white">
                Open Full Course Page
              </TactileButton>
            </div>
          </RevealOnScroll>
        )}

        {/* Filter Chips + Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[16px]">
          <select
            aria-label="Filter courses by category"
            value={selectedTrack}
            onChange={(event) => setSelectedTrack(event.target.value as TrackId | "all")}
            className="min-h-11 w-full rounded-full border border-[#14261d]/20 bg-white px-[20px] text-[14px] text-[#14261d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:hidden"
          >
            <option value="all">All 15 Courses</option>
            {COURSE_TRACKS.map((courseTrack) => (
              <option key={courseTrack.id} value={courseTrack.id}>
                {courseTrack.title}
              </option>
            ))}
          </select>

          <div
            className="hidden flex-wrap gap-[10px] md:flex"
            role="group"
            aria-label="Filter courses by category"
          >
            <button
              type="button"
              aria-pressed={selectedTrack === "all"}
              onClick={() => setSelectedTrack("all")}
              className={`rounded-full min-h-11 px-[18px] py-[9px] border bp-body-medium text-[14px] md:text-[15px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                selectedTrack === "all"
                  ? "bg-secondary text-white border-secondary"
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
                  aria-pressed={active}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`rounded-full min-h-11 px-[18px] py-[9px] border bp-body-medium text-[14px] md:text-[15px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                    active
                      ? "bg-secondary text-white border-secondary"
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
                placeholder="Search courses"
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

        <p role="status" className="bp-body m-0 text-[14px]">
          {hasMoreCourses
            ? `Showing ${displayedCourses.length} of ${filteredCourses.length} courses`
            : `${displayedCourses.length} ${displayedCourses.length === 1 ? "course" : "courses"}`}
        </p>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[36px] text-center flex flex-col items-center gap-[12px]">
            <p className="bp-card-title text-[#14261d] m-0">
              No course matches that search.
            </p>
            <p className="bp-body text-[#45564b] m-0">
              Try a different search or reset the filters to show all courses.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {isSearching && selectedTrack !== "all" && (
                <TactileButton onClick={() => setSelectedTrack("all")}>
                  Search all categories
                </TactileButton>
              )}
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
                <TactileButton href={courseDirectoryHref(selectedTrack)} variant="primary">
                  Show More Courses →
                </TactileButton>
              </div>
            )}
          </div>
        )}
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
        { label: "4 live classes · 1 month" },
        { label: course.trackLabel, backgroundColor: track?.cardBg, borderColor: track?.accentBorder },
      ]}
      statSlot={
        <p className="m-0 border-t border-[#14261d]/10 pt-3 text-[13px] leading-snug text-[#45564b]">
          <span className="font-semibold">Industry snapshot</span>
          {" · "}{course.oneLineStat}
        </p>
      }
      actionSlot={
        <Link
          href={{ pathname: "/contact", query: { type: "parent", course: course.title }, hash: "enquiry" }}
          aria-label={`Enquire about ${course.title}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-4 text-sm font-semibold text-white transition-colors hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
        >
          Enquire about this course <ArrowRight size={15} aria-hidden="true" />
        </Link>
      }
    />
  );
}
