import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Compass, GraduationCap, Phone, Route, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COURSES, COURSE_TRACKS, FUTURE_SCANNING, SITE_CONFIG, TEAM_SHOWCASE } from "@/data/site-data";
import { ScanningRequestForm } from "./ScanningRequestForm";

const title = "Book a Free Future+ Scanning Session";
const description = "Free guidance for parents and students in Classes 5–10. Explore your child’s interests, future learning options, and a suitable next step.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free-scanning" },
  openGraph: {
    title,
    description,
    url: "/free-scanning",
    siteName: SITE_CONFIG.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

const outcomeIcons = [Sparkles, Compass, GraduationCap, Route];

const sessionSteps = [
  {
    title: "Arrange your session",
    description: "Contact our team with your child’s class and find a time that works for your family.",
  },
  {
    title: "Talk through their interests",
    description: "Tell a specialist what your child enjoys, what they’re curious about, and what they’d like to try.",
  },
  {
    title: "Discuss a next step",
    description: "Explore which learning areas or foundation courses could give your child a useful starting point.",
  },
];

const questions = [
  {
    question: "Who is the session for?",
    answer: "It’s for parents and students in Classes 5–10 who want help exploring future learning options.",
  },
  {
    question: "Is Future+ Scanning really free?",
    answer: "Yes. Future+ Scanning is a free guidance session.",
  },
  {
    question: "Does my child need to pick a course first?",
    answer: "You can come with a course in mind or use the session to discuss which areas might suit your child’s interests.",
  },
  {
    question: "How do I book?",
    answer: "Call the Future+ Foundery team to arrange a session. If you prefer to write, you can also request one on WhatsApp.",
  },
];

const ctaBase = "inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full px-5 py-3 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";
const orangeCta = `${ctaBase} bg-[#ff9933] text-(--bp-forest) shadow-[0_4px_0_#b26e45] hover:bg-(--bp-peach) focus-visible:outline-white`;
const violetCta = `${ctaBase} bg-secondary text-white hover:bg-(--bp-secondary-hover) focus-visible:outline-secondary`;

function SessionLink({ className = violetCta }: { className?: string }) {
  return (
    <a href="#book" className={className}>
      Request a free session <ArrowDownRight size={18} aria-hidden="true" />
    </a>
  );
}

export default function FreeScanningPage() {
  return (
    <>
      <header className="border-b border-secondary/10 bg-(--bp-cream)">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
          <BrandLogo />
          <a href="#book" className="inline-flex min-h-11 items-center rounded-full bg-secondary px-4 text-sm font-semibold text-white transition-colors hover:bg-(--bp-secondary-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
            Request a free session
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section aria-labelledby="scanning-title" className="bg-secondary text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-12 lg:py-20">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-sm font-semibold">
                <span className="size-2 rounded-full bg-[#ff9933]" aria-hidden="true" />
                Free Future+ Scanning · {SITE_CONFIG.foundationClassRange}
              </p>
              <h1 id="scanning-title" className="max-w-[12ch] font-display text-[clamp(2.75rem,8vw,5rem)] leading-[0.97] font-bold tracking-[-0.055em]">
                Find the right <span className="text-[#ffb565]">starting point</span> for your child.
              </h1>
              <p className="mt-5 max-w-[45ch] text-lg leading-relaxed text-white/90">
                Talk to a Future+ Foundery specialist about your child’s interests, what they could explore, and which programme might suit them.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <SessionLink className={orangeCta} />
                <a href="#scanning-courses" className="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                  Explore our courses
                </a>
              </div>
            </div>

            <section id="book" aria-labelledby="book-title" className="scroll-mt-5 rounded-[24px] border border-white/25 bg-white p-5 text-(--bp-forest) shadow-[5px_6px_0_rgba(255,255,255,0.24)] sm:p-8">
              <h2 id="book-title" className="bp-card-title-lg m-0">Arrange your free session</h2>
              <p className="bp-body mt-3 mb-5">Speak with our team to find a time for your free guidance session.</p>
              <a
                href={SITE_CONFIG.phoneHref}
                className={violetCta}
              >
                <Phone size={18} aria-hidden="true" /> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <details className="mt-5 border-t border-secondary/15 pt-4">
                <summary className="cursor-pointer font-semibold text-secondary">Request a session on WhatsApp</summary>
                <div className="mt-4"><ScanningRequestForm /></div>
              </details>
            </section>
          </div>
        </section>

        <section aria-labelledby="scanning-outcomes" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="scanning-outcomes" className="bp-h2 m-0 text-[clamp(2rem,5vw,3.5rem)]">What you’ll take away</h2>
            <SessionLink />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {FUTURE_SCANNING.outcomes.map((outcome, index) => {
              const Icon = outcomeIcons[index];
              return (
                <li key={outcome.title} className="rounded-2xl border-l-4 p-5 odd:border-(--bp-orange) odd:bg-[#fff1e5] odd:text-[#a04413] even:border-secondary even:bg-secondary-soft even:text-secondary">
                  <Icon size={23} aria-hidden="true" />
                  <h3 className="bp-label-display mt-3 mb-2 text-inherit">{outcome.title}</h3>
                  <p className="bp-body m-0 text-[15px]">{outcome.description}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="scanning-steps" className="bg-(--bp-section-lavender)">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
            <h2 id="scanning-steps" className="bp-h2 m-0 mb-6 text-[clamp(2rem,5vw,3.5rem)]">How Future+ Scanning works</h2>
            <ol className="grid gap-4 md:grid-cols-3">
              {sessionSteps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-secondary/15 bg-white p-5">
                  <span className="mb-3 inline-flex rounded-full bg-secondary-soft px-3 py-1 text-sm font-semibold text-secondary">Step {index + 1}</span>
                  <h3 className="bp-label-display m-0 mb-2">{step.title}</h3>
                  <p className="bp-body m-0">{step.description}</p>
                </li>
              ))}
            </ol>
            <SessionLink className={`${violetCta} mt-4`} />
          </div>
        </section>

        <section id="scanning-courses" aria-labelledby="scanning-courses-title" className="mx-auto max-w-7xl scroll-mt-5 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <h2 id="scanning-courses-title" className="bp-h2 m-0 text-[clamp(2rem,5vw,3.5rem)]">Explore all {COURSES.length} foundation courses</h2>
          <p className="bp-body mt-3 mb-6 max-w-[62ch]">See what sparks your child’s curiosity. Bring the courses they’re interested in to your free session and ask us where to start.</p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {COURSE_TRACKS.map((track) => (
              <section key={track.id} aria-labelledby={`scanning-track-${track.id}`} className="overflow-hidden rounded-2xl border border-secondary/15 bg-white">
                <div className="relative aspect-[5/3]">
                  <Image src={track.cardImage} alt="" fill sizes="(min-width: 1280px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 id={`scanning-track-${track.id}`} className="bp-label-display m-0 text-secondary">{track.shortTitle}</h3>
                  <ul className="mt-3 divide-y divide-secondary/10">
                    {COURSES.filter((course) => course.trackId === track.id).map((course) => (
                      <li key={course.slug}>
                        <Link href={`/courses/${course.slug}`} className="flex min-h-11 items-center justify-between gap-2 py-2 text-sm font-semibold text-(--bp-forest) hover:text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-secondary">
                          {course.title} <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
          <SessionLink className={`${violetCta} mt-6`} />
        </section>

        <section aria-labelledby="scanning-team" className="bg-(--bp-section-lavender)">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-secondary/20">
              <Image src={TEAM_SHOWCASE.image} alt="The Future+ Foundery team" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 id="scanning-team" className="bp-h2 m-0 text-[clamp(2rem,5vw,3.5rem)]">Meet the Future+ team</h2>
              <p className="bp-body mt-4 max-w-[52ch]">{TEAM_SHOWCASE.description}</p>
              <SessionLink className={`${violetCta} mt-3`} />
            </div>
          </div>
        </section>

        <section aria-labelledby="scanning-questions" className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="scanning-questions" className="bp-h2 m-0 mb-5 text-[clamp(2rem,5vw,3rem)]">Questions parents ask</h2>
          <div className="grid gap-3">
            {questions.map(({ question, answer }) => (
              <details key={question} className="rounded-xl border border-secondary/15 bg-white px-4">
                <summary className="cursor-pointer py-4 font-semibold text-secondary">{question}</summary>
                <p className="bp-body m-0 pb-4">{answer}</p>
              </details>
            ))}
          </div>
          <SessionLink className={`${violetCta} mt-6`} />
        </section>
      </main>

      <footer className="border-t border-secondary/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 py-5 pr-40 pl-5 text-sm text-(--bp-sage-muted) sm:pl-8 lg:pl-12">
          <span>© {SITE_CONFIG.name}</span>
          <Link href="/privacy" className="underline underline-offset-4 hover:text-secondary">Privacy policy</Link>
        </div>
      </footer>
    </>
  );
}
