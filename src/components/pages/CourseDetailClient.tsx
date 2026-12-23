"use client";

import Link from "next/link";
import { CourseItem, GENERAL_FAQS, SITE_ASSETS, SITE_CONFIG, courseDirectoryHref } from "@/data/site-data";
import { AppearOnMount, RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { CourseCard } from "@/components/sections/CourseDirectorySection";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { CourseIcon } from "@/components/ui/CourseIcon";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";

const FORMAT_BADGES = [
  { value: "4 classes", label: "in this course", bg: "#bcd7ec", accent: "#5488b2" },
  { value: "Online", label: "live learning", bg: "#cddd8b", accent: "#a0af64" },
  { value: "Classes 5–10", label: "who it is for", bg: "#f0c9df", accent: "#be8fa9" },
  { value: "Beginner", label: "no experience needed", bg: "#f5ccb0", accent: "#ba9275" },
];

export function CourseDetailClient({
  course,
  relatedCourses,
}: {
  course: CourseItem;
  relatedCourses: CourseItem[];
}) {
  const chooseCourseHref = `/contact?type=parent&course=${encodeURIComponent(
    course.title
  )}`;

  return (
    <>
      {/* 1. COURSE HERO */}
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[70px] md:pb-[100px] bg-(--bp-cream)">
        <div className="bp-container flex flex-col gap-[28px] md:gap-[36px]">
          <AppearOnMount delay={0.12} y={20}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-[10px] bp-body text-[#45564b]"
            >
              <Link
                href="/"
                className="text-[#14261d] hover:text-[#e8722c] transition-colors font-medium"
              >
                Home
              </Link>
              <span>→</span>
              <Link
                href={courseDirectoryHref()}
                className="text-[#14261d] hover:text-[#e8722c] transition-colors font-medium"
              >
                Courses
              </Link>
              <span>→</span>
              <Link
                href={courseDirectoryHref(course.trackId)}
                className="text-[#14261d] hover:text-[#e8722c] transition-colors font-medium"
              >
                {course.trackLabel}
              </Link>
              <span>→</span>
              <span>{course.title}</span>
            </nav>
          </AppearOnMount>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[36px] lg:gap-[60px] items-center">
            <div className="lg:col-span-6 flex flex-col gap-[22px] md:gap-[28px]">
              <AppearOnMount delay={0.18} y={30} className="flex flex-wrap items-center gap-[12px]">
                <div
                  className="w-[46px] h-[46px] rounded-[11px] border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: course.cardBg,
                    borderColor: course.accentBorder,
                    boxShadow: `3px 4px 0px 0px ${course.accentBorder}`,
                  }}
                >
                  <CourseIcon name={course.iconName} className="w-[22px] h-[22px]" />
                </div>
                <PillBadge
                  text={`Foundation Course ${course.number} · ${course.shortName}`}
                  bg={course.cardBg}
                />
              </AppearOnMount>

              <AppearOnMount delay={0.26} y={30}>
                <h1 className="bp-h1 m-0">{course.title}</h1>
              </AppearOnMount>

              <AppearOnMount delay={0.34} y={30}>
                <p
                  className="bp-body m-0 max-w-[560px] text-[17px]"
                  style={{ color: "#45564b" }}
                >
                  {course.shortDescription} This 1-month Basic Foundation course
                  helps students explore the field early through 4 guided live
                  online sessions — before they have to pick college or career
                  streams.
                </p>
              </AppearOnMount>

              <AppearOnMount
                delay={0.4}
                y={30}
                className="flex flex-wrap items-center gap-[14px]"
              >
                <TactileButton href={chooseCourseHref} variant="primary">
                  Choose This Course
                </TactileButton>
                <TactileButton href="/schools#partnership" variant="white">
                  School Partnership
                </TactileButton>
              </AppearOnMount>

              {/* 4 Course Format Cards matching Future+ drawer facts */}
              <AppearOnMount
                delay={0.48}
                y={30}
                className="grid grid-cols-2 sm:grid-cols-4 gap-[12px] pt-[6px]"
              >
                {FORMAT_BADGES.map((st) => (
                  <div
                    key={st.value}
                    className="rounded-[18px] border p-[14px] flex flex-col items-center justify-center text-center gap-[4px]"
                    style={{
                      backgroundColor: st.bg,
                      borderColor: st.accent,
                      boxShadow: `3px 4px 0px 0px ${st.accent}`,
                    }}
                  >
                    <span className="bp-label-display text-[#14261d] font-bold">
                      {st.value}
                    </span>
                    <span className="text-[12px] md:text-[13px] text-[#14261d]">
                      {st.label}
                    </span>
                  </div>
                ))}
              </AppearOnMount>
            </div>

            <AppearOnMount delay={0.32} y={30} className="lg:col-span-6">
              <div className="rounded-[22px] overflow-hidden aspect-[800/700] w-full">
                <img
                  src={course.heroImage}
                  alt={course.title}
                  className="w-full h-full object-cover rounded-[22px]"
                />
              </div>
            </AppearOnMount>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRY SCALE + WHAT YOU EXPLORE (WARM STONE) */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[130px]"
        style={{ backgroundColor: "var(--bp-stone)" }}
      >
        <div className="bp-container flex flex-col gap-[44px] md:gap-[60px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30px] items-stretch">
            {/* Left Real Industry Scale Card */}
            <RevealOnScroll delay={0.18} className="lg:col-span-5">
              <div
                className="rounded-[24px] p-[28px] md:p-[36px] text-[#f4f0e5] flex flex-col justify-between gap-[24px] h-full"
                style={{ backgroundColor: "var(--bp-secondary)" }}
              >
                <div className="flex flex-col gap-[16px]">
                  <PillBadge text="Industry Snapshot" bg="#cddd8b" />
                  <p className="bp-body m-0">{course.oneLineStat}</p>
                  <div>
                    <span className="font-display font-bold text-[48px] md:text-[64px] leading-none text-[#f4f0e5]">
                      {course.bigStat}
                    </span>
                    <p className="bp-body text-[#d6e59a] mt-[6px] mb-0">
                      {course.bigCaption}
                    </p>
                  </div>

                  <div className="flex flex-col gap-[12px] pt-[8px] border-t border-white/15">
                    <div>
                      <span className="text-[12px] uppercase tracking-[0.06em] text-[#d6e59a] font-semibold">
                        India Scale
                      </span>
                      <p className="bp-body text-[#f4f0e5] m-0 mt-[2px]">
                        {course.indiaFact}
                      </p>
                    </div>
                    {course.worldFact && (
                      <div>
                        <span className="text-[12px] uppercase tracking-[0.06em] text-[#d6e59a] font-semibold">
                          Global Scale
                        </span>
                        <p className="bp-body text-[#f4f0e5] m-0 mt-[2px]">
                          {course.worldFact}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-[13px] text-[#f4f0e5]/70">
                  <p className="m-0 font-medium text-[#f4f0e5]">
                    Source: {course.source}
                  </p>
                  <p className="m-0 mt-[4px]">{SITE_CONFIG.disclaimer}</p>
                </div>
              </div>
            </RevealOnScroll>

            {/* Right Exploration Themes + Programme Note */}
            <RevealOnScroll delay={0.28} className="lg:col-span-7">
              <div className="rounded-[24px] bg-white border border-[rgba(20,38,29,0.2)] p-[28px] md:p-[38px] flex flex-col justify-between gap-[24px] h-full">
                <div className="flex flex-col gap-[18px]">
                  <h2 className="bp-h2 text-[36px] md:text-[52px] m-0 flex flex-wrap items-center gap-x-[12px]">
                    <span>Exploration</span>
                    <HighlightWord>Focus</HighlightWord>
                  </h2>
                  <p className="bp-body m-0" style={{ color: "#45564b" }}>
                    Designed around interactive live discussions for Classes
                    5–10 so students see how {course.shortName} connects to real
                    problems and industries:
                  </p>
                  <ul className="flex flex-col gap-[12px] m-0 p-0 list-none">
                    {course.exploreTopics.map((topic) => (
                      <li key={topic} className="flex items-start gap-[10px]">
                        <img
                          src={SITE_ASSETS.checkIcon}
                          alt=""
                          aria-hidden="true"
                          className="w-[18px] h-[18px] mt-[3px] shrink-0"
                        />
                        <span className="bp-body-medium text-[#14261d]">
                          {topic}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-[16px] p-[18px] border"
                  style={{
                    backgroundColor: course.cardBg,
                    borderColor: course.accentBorder,
                  }}
                >
                  <p className="bp-body text-[14px] text-[#14261d] m-0">
                    <strong>Note from Future+ Foundery:</strong> This is an
                    introductory course for exploration. It does not make
                    students professionally qualified after four classes. The
                    full outline for each class is shared upon enrolment, and
                    students who enjoy it can continue to{" "}
                    <strong>Level 1 Foundation</strong>.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Related Courses in the Same Track */}
          {relatedCourses.length > 0 && (
            <div className="flex flex-col gap-[24px]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="bp-card-title-lg text-[#14261d] m-0">
                  More in {course.trackLabel}
                </h2>
                <Link
                  href={courseDirectoryHref()}
                  className="bp-body-medium text-[#14261d] hover:text-[#e8722c] underline underline-offset-4"
                >
                  View all 15 courses →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[24px] gap-y-[38px]">
                {relatedCourses.map((rc) => (
                  <CourseCard key={rc.slug} course={rc} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. FAQS */}
      <FaqSection items={GENERAL_FAQS} />

      {/* 4. ENROLMENT CTA */}
      <CTABanner variant="home" courseTitle={course.title} />
    </>
  );
}
