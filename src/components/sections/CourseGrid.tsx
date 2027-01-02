import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { COURSES, COURSE_TRACKS, type CourseItem } from "@/data/site-data";

// Alternate tracks so the first row introduces every field.
const coursesByTrack = COURSE_TRACKS.map((track) =>
  COURSES.filter((course) => course.trackId === track.id),
);
export const foundationCourses = Array.from(
  { length: Math.max(...coursesByTrack.map((track) => track.length)) },
  (_, index) => coursesByTrack.flatMap((track) => track.slice(index, index + 1)),
).flat();

const foundationColors = [
  "#bcd7ec", "#f5ccb0", "#cddd8b", "#f0c9df",
  "#ffe193", "#c6bdee", "#aee1d1", "#ffb9ae",
  "#dcbcef", "#b7dfac", "#f7c4c9", "#a8dce9",
  "#f7dcae", "#bfcdf4", "#d9e8ac",
];

const colorBySlug = new Map(
  foundationCourses.map((course, index) => [course.slug, foundationColors[index]]),
);

export function CourseGrid({ children }: { children: ReactNode }) {
  return (
    <div className="relative grid gap-x-4 gap-y-6 sm:grid-cols-2 md:gap-y-8 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </div>
  );
}

export function CourseCard({ course, showEnquiry = false }: { course: CourseItem; showEnquiry?: boolean }) {
  return (
    <article
      style={{ backgroundColor: colorBySlug.get(course.slug) ?? course.cardBg }}
      className="group/course relative flex h-full min-w-0 flex-col rounded-[20px] p-4 md:p-5 hover:shadow-lg hover:shadow-secondary/15 hover:ring-2 hover:ring-secondary/50 has-focus-visible:shadow-lg has-focus-visible:shadow-secondary/15 motion-safe:transition-[scale,box-shadow] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-[1.02]"
    >
      <div className="aspect-[87/60] overflow-hidden rounded-xl">
        <Image
          src={course.foundationImage}
          alt=""
          width={870}
          height={600}
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover"
        />
      </div>
      <h3 className="bp-card-title mt-4 mb-0 text-balance font-semibold">
        <Link
          href={`/courses/${course.slug}`}
          className="after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-secondary"
        >
          {course.shortName}
        </Link>
      </h3>
      <p className="mt-2 mb-4 text-base leading-relaxed text-[#34453b]">
        {course.foundationCaption}
      </p>
      <p className="mt-auto text-note font-semibold text-[#402063]">
        {course.trackLabel}
      </p>
      <div className="@container mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-black/15 pt-3">
        <div className={showEnquiry ? "w-full" : "flex-[1_1_9rem]"}>
          <p className="font-display text-[22px] leading-tight font-bold tracking-tight @min-[270px]:text-2xl">
            {course.bigStat}
          </p>
          <p className="mt-1 min-h-[2lh] text-note leading-normal text-pretty text-[#34453b]">
            {course.bigCaption}
          </p>
        </div>
        <div className={showEnquiry ? "flex w-full flex-wrap items-center justify-between gap-2" : "contents"}>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-secondary bg-(--bp-cream) px-3 py-2.5 text-note leading-tight font-semibold text-[#402063] group-hover/course:bg-cta group-hover/course:text-white group-has-[h3_a:focus-visible]/course:bg-cta group-has-[h3_a:focus-visible]/course:text-white">
            View Course <ArrowRight size={14} className="hidden @min-[270px]:block" aria-hidden="true" />
          </span>
          {showEnquiry && (
            <Link
              href={{ pathname: "/contact", query: { type: "parent", course: course.title }, hash: "enquiry" }}
              aria-label={`Enquire about ${course.shortName}`}
              className="relative z-10 inline-flex min-h-11 items-center gap-1 text-note font-semibold text-secondary focus-visible:outline-2"
            >
              Enquire <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function CourseHelpCard() {
  return (
    <Link
      href="/contact?type=parent#enquiry"
      className="group flex flex-col justify-center gap-6 overflow-hidden rounded-[20px] bg-secondary p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:justify-between lg:max-xl:col-span-full lg:max-xl:flex-row lg:max-xl:items-center lg:max-xl:gap-10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 300 150"
        className="-ml-6 w-full max-w-[290px] lg:max-xl:w-[22%]"
        fill="none"
      >
        <path
          d="M-5 122C65 159 135 75 94 64C51 52 76 165 189 87"
          stroke="#f4f0e5"
          strokeWidth="2.5"
          strokeDasharray="6 7"
          strokeLinecap="round"
        />
        <g stroke="#402063" strokeWidth="2.5" strokeLinejoin="round" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">
          <path d="M181 71L188 96L271 21Z" fill="#bcd7ec" />
          <path d="M188 96L200 79L271 21Z" fill="#5488b2" />
          <path d="M145 55L181 71L271 21Z" fill="#faf7f3" />
          <path d="M200 79L231 104L271 21Z" fill="#faf7f3" />
        </g>
        <path d="M140 32L127 20M151 26L146 10M130 43L116 40" stroke="#ff9933" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div>
        <h3 className="font-display text-[clamp(2.25rem,3.2vw,3rem)] leading-[1.05] font-semibold tracking-[-0.05em] text-balance">
          Need help <span className="text-[#d8e896]">choosing?</span>
        </h3>
        <p className="mt-4 max-w-[46ch] text-base leading-relaxed">
          Tell us what your child enjoys. We’ll help you find a course that fits their interests.
        </p>
      </div>
      <span className="mb-1 inline-flex shrink-0 items-center gap-2 self-start rounded-full border-2 border-[#402063] bg-(--bp-cream) px-5 py-2.5 text-note font-semibold text-[#402063] transition-colors group-hover:bg-[#d8e896] group-focus-visible:bg-[#d8e896] lg:max-xl:self-center">
        Enquire Now <ArrowRight size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
