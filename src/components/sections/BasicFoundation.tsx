import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BASIC_FOUNDATION_PROGRAMME, SITE_ASSETS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { TactileButton } from "../ui/TactileButton";
import { LearningPathway } from "./LearningPathway";

interface FoundationProps {
  courseLink?: { href: string; label: string };
}

export function BasicFoundation({ courseLink }: FoundationProps) {
  return (
    <RevealOnScroll delay={0.35}>
      <div
        id="basic-foundation"
        className="grid scroll-mt-10 items-center gap-8 rounded-[24px] border border-(--bp-pink-accent) bg-(--bp-pink) p-5 shadow-[4px_6px_0_var(--bp-pink-accent)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(21rem,34%)] xl:gap-14 xl:px-10"
      >
        <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
          <h3 className="bp-card-title-lg text-[26px] text-balance md:text-[34px]">
            {BASIC_FOUNDATION_PROGRAMME.title}{" "}
            <span className="fp-gradient-text-readable block">
              {BASIC_FOUNDATION_PROGRAMME.subtitle}
            </span>
          </h3>
          <p className="bp-body max-w-[74ch] text-(--bp-forest) text-pretty">
            {BASIC_FOUNDATION_PROGRAMME.description}
          </p>
          <ul className="grid gap-3 pt-1 sm:grid-cols-2">
            {BASIC_FOUNDATION_PROGRAMME.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <img
                  src={SITE_ASSETS.checkIcon}
                  alt=""
                  aria-hidden="true"
                  className="w-[16px] h-[16px] shrink-0"
                />
                <span className="bp-body-medium text-[#14261d]">
                  {b}
                </span>
              </li>
            ))}
          </ul>
          {courseLink && (
            <Link
              href={courseLink.href}
              className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-secondary underline underline-offset-4 focus-visible:outline-2"
            >
              {courseLink.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="relative rounded-[20px] border border-(--bp-pink-accent) bg-white px-3 pt-6 pb-6 text-center shadow-[0_4px_0_var(--bp-pink-accent)] sm:px-6">
          <div aria-hidden="true" className="absolute inset-x-[16%] -top-3 flex justify-between">
            <span className="h-6 w-2.5 rounded-full bg-secondary" />
            <span className="h-6 w-2.5 rounded-full bg-secondary" />
          </div>
          <h4 className="bp-card-title-lg text-[30px] font-semibold">
            {BASIC_FOUNDATION_PROGRAMME.durationLabel}
          </h4>
          <dl className="my-5 grid grid-cols-3 divide-x divide-(--bp-forest-20) [overflow-wrap:anywhere]">
            {BASIC_FOUNDATION_PROGRAMME.scheduleDetails.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-note text-(--bp-sage-muted)">{label}</dt>
                <dd className="bp-card-title font-semibold text-secondary">{value}</dd>
              </div>
            ))}
          </dl>
          <TactileButton href="/contact?type=parent" fullWidth>
            Register Now <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </TactileButton>
        </div>
      </div>
    </RevealOnScroll>
  );
}

export function LearningPathwaySection({ courseLink }: FoundationProps) {
  return (
    <section
      id="pathway"
      className="w-full py-[80px] md:py-[100px] xl:py-[140px] bg-(--bp-cream)"
    >
      <div className="bp-container flex flex-col gap-[44px] md:gap-[60px]">
        <LearningPathway />
        <BasicFoundation courseLink={courseLink} />
      </div>
    </section>
  );
}
