import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Compass, GraduationCap, Phone, Route, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { buildWhatsAppUrl, COURSES, COURSE_TRACKS, FUTURE_SCANNING, SITE_CONFIG, TEAM_SHOWCASE } from "@/data/site-data";
import { ScanningRequestForm } from "./ScanningRequestForm";
import { MobileScanningRequest } from "./MobileScanningRequest";

const malayalamFont = { fontFamily: '"Noto Sans Malayalam", "Nirmala UI", Malayalam Sangam MN, sans-serif' };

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
    question: "How are Scanning and Discovery related?",
    answer: "Scanning is a free guidance conversation. Discovery is a two-month learning programme where your child can try two courses. Ask our team about Discovery during your session.",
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
const violetCta = `${ctaBase} bg-secondary text-white hover:bg-(--bp-secondary-hover) focus-visible:outline-secondary`;

function SessionLink({ className = violetCta }: { className?: string }) {
  return (
    <a href="#book" className={className}>
      Request a free session <ArrowDownRight size={18} aria-hidden="true" />
    </a>
  );
}

export default function FreeScanningPage() {
  const onlineRequests = Boolean(process.env.SCANNING_LEAD_WEBHOOK_URL);

  return (
    <div className="flex flex-1 flex-col bg-white">
      <header className="border-b border-secondary/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
          <BrandLogo />
          <a href="#book" className="inline-flex min-h-11 items-center rounded-full bg-secondary px-4 text-sm font-semibold text-white transition-colors hover:bg-(--bp-secondary-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
            Request a free session
          </a>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 items-start gap-6 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(21rem,25rem)] lg:grid-rows-[auto_1fr] lg:px-12">
        <section aria-labelledby="scanning-title" className="rounded-[24px] border border-secondary/15 bg-linear-to-br from-[#eadcff] via-[#f7eeff] to-[#ffe4cc] px-6 py-8 text-(--bp-forest) sm:px-10 sm:py-12">
          <p className="mb-4 inline-block rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-secondary">Free Future+ Scanning · {SITE_CONFIG.foundationClassRange}</p>
          <h1 id="scanning-title" lang="ml" style={malayalamFont} className="text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.3] font-bold">
            നിങ്ങളുടെ കുട്ടിയുടെ <span className="text-secondary">താൽപര്യങ്ങൾ</span> കണ്ടെത്താം
          </h1>
          <p lang="ml" style={malayalamFont} className="mt-4 text-base leading-[1.8] text-(--bp-sage-muted) sm:text-lg">
            5 മുതൽ 10 വരെ ക്ലാസുകളിലെ കുട്ടികൾക്കും രക്ഷിതാക്കൾക്കുമായി സൗജന്യ മാർഗനിർദേശ സെഷൻ. കുട്ടിക്ക് എന്തൊക്കെയാണ് ഇഷ്ടമെന്നും ഇനി ഏതൊക്കെ പഠനമേഖലകൾ പരിചയപ്പെടാമെന്നും ഞങ്ങളുടെ വിദഗ്ധരുമായി സംസാരിക്കാം.
          </p>
          <p className="mt-4 text-sm font-medium text-secondary">
            Discover your interests. Find your next step.
          </p>
        </section>

        <aside className="lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <section id="book" aria-labelledby="book-title" className="scroll-mt-6 rounded-[24px] border border-secondary/20 border-t-4 border-t-secondary bg-white p-5 text-(--bp-forest) shadow-[5px_6px_0_rgba(105,51,165,0.16)] sm:p-6">
            <h2 id="book-title" className="bp-card-title-lg m-0">Request a free session</h2>
            <p className="bp-body mt-2 mb-4">For parents and students in Classes 5–10. Our team will help you arrange a time.</p>
            <ScanningRequestForm onlineRequests={onlineRequests} />
            <div className="mt-4 flex flex-wrap gap-x-4 border-t border-secondary/15 pt-3 text-sm font-semibold text-secondary">
              <a href={SITE_CONFIG.phoneHref} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
                <Phone size={16} aria-hidden="true" /> Call our team
              </a>
              <a href={buildWhatsAppUrl("Hi Future+ Foundery! I'd like to request a free Future+ Scanning session.")} className="inline-flex min-h-11 items-center underline underline-offset-4">
                Chat on WhatsApp
              </a>
            </div>
          </section>
        </aside>

        <div className="min-w-0 space-y-5 [&>section]:rounded-[24px]">
          <section aria-labelledby="scanning-outcomes" className="py-7">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h2 id="scanning-outcomes" className="bp-h2 m-0 text-[clamp(2rem,5vw,3.5rem)]">What you’ll take away</h2>
              <SessionLink />
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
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

          <section aria-labelledby="discovery-title" className="border border-[#f2cfaa] bg-[#fff3e7] px-5 py-7 sm:px-8">
            <h2 id="discovery-title" className="bp-h2 m-0 text-[clamp(2rem,5vw,3.5rem)]">The Discovery Programme</h2>
            <p className="bp-body mt-3 mb-5">
              Discovery gives children time to try new subjects and find out what they enjoy through hands-on learning.
            </p>
            <ol role="list" className="grid gap-3 [counter-reset:discovery] [&>li]:flex [&>li]:items-start [&>li]:gap-3 [&>li]:rounded-xl [&>li]:bg-white [&>li]:p-4 [&>li]:[counter-increment:discovery] [&>li]:before:grid [&>li]:before:size-7 [&>li]:before:shrink-0 [&>li]:before:place-items-center [&>li]:before:rounded-full [&>li]:before:bg-[#fff3e7] [&>li]:before:text-sm [&>li]:before:font-bold [&>li]:before:text-[#a04413] [&>li]:before:content-[counter(discovery)]">
              <li><p><strong>Choose two courses</strong> from Future+ Foundery’s {COURSES.length} learning areas.</p></li>
              <li><p><strong>Explore both over two months.</strong> Use the learning experience in each course to see what holds your child’s interest.</p></li>
              <li><p><strong>Choose what to do next.</strong> If a subject clicks, your child can move into Level 1 Foundation in that area. They can also try other courses if they’d like to explore further.</p></li>
            </ol>
          </section>

          <section aria-labelledby="scanning-steps" className="bg-secondary-soft">
            <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">
              <h2 id="scanning-steps" className="bp-h2 m-0 mb-6 text-[clamp(2rem,5vw,3.5rem)]">How Future+ Scanning works</h2>
              <ol className="grid gap-4 xl:grid-cols-3">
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

          <section aria-labelledby="scanning-team" className="border border-[#cfe4db] bg-[#edf7f2]">
            <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-7 sm:px-8 xl:grid-cols-2 lg:gap-12 lg:px-12">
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

          <section id="scanning-courses" aria-labelledby="scanning-courses-title" className="scroll-mt-5 py-7">
            <h2 id="scanning-courses-title" className="bp-h2 m-0 text-[clamp(2rem,5vw,3.5rem)]">What is Future+ Foundery?</h2>
            <p className="bp-body mt-3 max-w-[62ch]">Future+ Foundery is a learning programme that runs alongside school. Children explore industries, technologies, languages and career paths, building the knowledge and confidence to make their own choices over time.</p>
            <h3 className="bp-card-title-lg mt-6 mb-2">Explore all {COURSES.length} learning areas</h3>
            <p className="bp-body mb-6 max-w-[62ch]">Bring any courses your child is curious about to the free session and ask us where to start.</p>
            <div className="grid gap-4 sm:grid-cols-2">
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

          <section aria-labelledby="scanning-questions" className="py-7">
            <h2 id="scanning-questions" className="bp-h2 m-0 mb-5 text-[clamp(2rem,5vw,3rem)]">Questions parents ask</h2>
            <div className="grid gap-3">
              {questions.map(({ question, answer }) => (
                <details key={question} className="rounded-xl border border-secondary/15 bg-white px-4 open:border-secondary/25 open:bg-secondary-soft">
                  <summary className="cursor-pointer py-4 font-semibold text-secondary">{question}</summary>
                  <p className="bp-body m-0 pb-4">{answer}</p>
                </details>
              ))}
            </div>
            <SessionLink className={`${violetCta} mt-6`} />
          </section>
        </div>
      </main>

      <footer className="border-t border-secondary/15 pb-[calc(7rem+env(safe-area-inset-bottom))] lg:pb-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-5 text-sm text-(--bp-sage-muted) sm:px-8 lg:pr-40 lg:pl-12">
          <span>© {SITE_CONFIG.name}</span>
          <Link href="/privacy" className="underline underline-offset-4 hover:text-secondary">Privacy policy</Link>
        </div>
      </footer>

      <MobileScanningRequest onlineRequests={onlineRequests} buttonClassName={`${violetCta} w-full`} />
    </div>
  );
}
