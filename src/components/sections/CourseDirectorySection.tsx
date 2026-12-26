"use client";

import { useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  BASIC_FOUNDATION_PROGRAMME,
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

const filterTracks: { id: TrackId | "all"; title: string }[] = [
  { id: "all", title: "All 15 Courses" },
  ...COURSE_TRACKS,
];

export function CourseDirectorySection({
  track,
  onTrackChange,
  showHeader = true,
  showSearch = true,
  bgColor = "var(--bp-stone)",
  maxCourses,
}: CourseDirectorySectionProps) {
  const [localTrack, setLocalTrack] = useState<TrackId | "all">("all");
  const selectedTrack = track ?? localTrack;
  const setSelectedTrack = onTrackChange ?? setLocalTrack;
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const filterId = useId();
  const reduceMotion = useReducedMotion();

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
      {/* Keep the directory controls and card links clear of the fixed contact buttons. */}
      <div className={`bp-container flex flex-col md:max-[1560px]:pr-20 ${showHeader ? "gap-[36px] md:gap-[48px]" : "gap-5 md:gap-6"}`}>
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
                <span>Explore</span>
                <HighlightWord>Courses</HighlightWord>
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
            {filterTracks.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`fp-filter-chip relative isolate rounded-full min-h-11 px-[18px] py-[9px] border bp-body-medium text-[14px] md:text-[15px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                    active
                      ? "text-white border-secondary"
                      : "bg-white text-[#14261d] border-[rgba(20,38,29,0.2)] hover:border-[#14261d]"
                  }`}
                >
                  {active && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={`${filterId}-active-track`}
                      className="absolute inset-0 -z-10 rounded-full bg-secondary"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{track.title}</span>
                </button>
              );
            })}
          </div>

          {showSearch && (
            <div className="relative w-full lg:w-[clamp(260px,21vw,340px)] lg:shrink-0">
              <label htmlFor="course-search" className="sr-only">
                Search courses
              </label>
              <input
                id="course-search"
                ref={searchInput}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses"
                className="fp-course-search w-full rounded-full bg-white border border-[rgba(20,38,29,0.22)] px-[20px] py-[11px] pr-12 bp-body text-[#14261d] placeholder:text-[#45564b]/70 focus:outline-none focus:border-secondary [&::-webkit-search-cancel-button]:hidden"
              />
              {!query && <Search size={18} aria-hidden="true" className="pointer-events-none absolute right-[16px] top-1/2 -translate-y-1/2 text-[#45564b]/60" />}
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchInput.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-[#45564b] hover:text-[#14261d] cursor-pointer font-bold focus-visible:outline-2 focus-visible:outline-secondary"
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
          <div className="fp-page-enter rounded-[20px] bg-white border border-[rgba(20,38,29,0.18)] p-[36px] text-center flex flex-col items-center gap-[12px]">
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
            <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[24px] lg:gap-x-[32px] gap-y-[44px]">
              <AnimatePresence mode="popLayout">
                {displayedCourses.map((course, index) => (
                  <motion.div
                    key={course.slug}
                    layout={reduceMotion ? false : "position"}
                    className="fp-reveal h-full min-w-0"
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    exit={{
                      opacity: 0,
                      scale: reduceMotion ? 1 : 0.97,
                      transition: { duration: reduceMotion ? 0 : 0.15, delay: 0 },
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      ease: [0.22, 1, 0.36, 1],
                      delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.18),
                      layout: { type: "spring", stiffness: 320, damping: 34 },
                    }}
                  >
                    <CourseCard course={course} />
                  </motion.div>
                ))}
              </AnimatePresence>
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
      accent="#e8722c"
      accentForeground="#ffffff"
      tags={[
        { label: BASIC_FOUNDATION_PROGRAMME.durationSub },
        { label: course.trackLabel, backgroundColor: track?.cardBg, borderColor: track?.accentBorder },
      ]}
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
