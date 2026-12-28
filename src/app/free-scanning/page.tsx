import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Noto_Sans_Malayalam, Reddit_Sans } from "next/font/google";
import { BookOpen, CalendarCheck, Check, GraduationCap, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { buildWhatsAppUrl, COURSES, COURSE_TRACKS, SITE_CONFIG, TEAM_SHOWCASE } from "@/data/site-data";
import { ScanningRequestButton, ScanningRequestProvider } from "./ScanningRequestDialog";
import { GUIDANCE_CLASS_RANGE, GUIDANCE_ENQUIRY, GUIDANCE_PROGRAMME } from "./guidance";
import { ProgrammePosterCarousel } from "./ProgrammePosterCarousel";
import { FounderMessageCarousel } from "./FounderMessageCarousel";

const reddit = Reddit_Sans({ subsets: ["latin"], display: "swap" });
const malayalam = Noto_Sans_Malayalam({ subsets: ["malayalam"], display: "swap" });
const title = `India's 1st ${GUIDANCE_PROGRAMME} Programme`;
const description = `Explore career paths that match your child’s interests with Future+ Foundery’s Early Career Detection Programme for students in ${GUIDANCE_CLASS_RANGE}.`;
const banner = "/posters/future-plus-discovery-banner.webp";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Future+ Foundery", "early career detection programme", "career guidance for school students", "career exploration for children"],
  alternates: { canonical: "/free-scanning" },
  openGraph: { title, description, url: "/free-scanning", siteName: SITE_CONFIG.name, type: "website", images: [{ url: banner, width: 2172, height: 724, alt: "Future+ Foundery Early Career Discovery Programme" }] },
  twitter: { card: "summary_large_image", title, description, images: [banner] },
};

const sessionStory = [
  {
    title: "We begin by listening to you and your child.",
    description: "Tell us what your child loves, what they are curious about and what questions you have about their future. This conversation helps us understand their interests and aspirations.",
  },
  {
    title: "As part of the first phase, we introduce various future career paths based on the interests and inputs of both parents and children.",
    description: "We focus on promising, high-potential career fields such as aviation, medicine, the Navy, scientific research, and many more.",
  },
  {
    title: "We find a starting point that feels right.",
    description: "Our specialists discuss which Future+ learning areas could suit your child, helping you choose where they can begin exploring.",
  },
  {
    title: "Together, we discover where your child’s future lies and stay by their side until they achieve their dreams.",
  },
];
const sessionSteps = [
  { title: "Enquire about Future+ Foundery", description: "Share your contact details and your child’s class. Our team will arrange a time to speak with you." },
  { title: "Understand your child’s potential", description: "Discuss your child’s interests, strengths, curiosity and aspirations with a specialist." },
  { title: "Receive a clear direction", description: "Explore possible career and learning paths, with guidance on a suitable next step for your child." },
];
const questions = [
  { question: "Who is Future+ Foundery for?", answer: `It’s for parents and students in ${GUIDANCE_CLASS_RANGE} who want help exploring future learning options.` },
  { question: "How can I learn about programme fees?", answer: "Our team will explain the applicable fees and programme options when you submit your enquiry." },
  { question: "How does the Discovery Programme work?", answer: "Our team begins by discussing your child’s interests and future possibilities. The Discovery Programme gives children two months to explore two learning areas. Ask our team about suitable options for your child." },
  { question: "Does my child need to pick a course first?", answer: "You can come with a course in mind or use the session to discuss which areas might suit your child’s interests." },
  { question: "What will I learn as a parent?", answer: "Our specialists will help you understand your child’s interests and discuss future learning and career fields they could explore. Together, we can identify a suitable direction to begin with." },
  { question: "How do I get started?", answer: "Select any Enquire now button and enter your name, phone number and your child’s class. Our team will get in touch to arrange a guidance session." },
];

const panel = "rounded-2xl border border-[#e8e5ed] bg-white shadow-[0_3px_12px_rgba(43,25,64,0.045)]";
const softGradient = "bg-linear-to-br from-[#faf6ff] via-white to-[#eef7ff]";
const tileGradient = "bg-linear-to-br from-[#f0e8fb] to-[#eef6fc]";
const sectionTitle = "text-[clamp(1.45rem,2.5vw,1.9rem)] leading-tight font-bold tracking-[-0.025em] text-[#252231]";
const cta = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#6933a5] to-[#5551a9] px-5 py-3 text-note font-bold text-white transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary";

function SessionLink({ placement, className = cta }: { placement: string; className?: string }) {
  return <ScanningRequestButton placement={placement} className={className} />;
}

export default function FreeScanningPage() {
  return (
    <div className={`${reddit.className} flex min-h-screen flex-1 flex-col bg-linear-to-b from-white via-[#fdfbff] to-white text-[#252231]`}>
      <ScanningRequestProvider buttonClassName={`${cta} w-full`}>
      <header className="border-b border-[#efedf2] bg-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <BrandLogo />
          <div className="flex items-center gap-4">
            <a href={SITE_CONFIG.phoneHref} className="hidden items-center gap-2 text-note font-semibold text-[#554e60] hover:text-secondary sm:flex"><Phone size={16} aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}</a>
            <SessionLink placement="header" className={`${cta} px-3 sm:px-5`} />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 pt-4 pb-12 sm:px-6 sm:pt-6 lg:px-8">
        <section aria-label="Future+ Foundery Early Career Discovery Programme" className="overflow-hidden rounded-2xl border border-[#ede8f2] bg-[#f9f7fc]">
          <ScanningRequestButton placement="hero-banner" ariaLabel={`Enquire about Future+ Foundery for ${GUIDANCE_CLASS_RANGE}`} className="relative block w-full text-left [container-type:inline-size] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-secondary">
          <picture>
            <source media="(max-width: 639px)" srcSet="/posters/discovery-mobile-banner.webp" width={900} height={675} />
            <Image
              src={banner}
              width={2172}
              height={724}
              alt={`Future+ Foundery Early Career Discovery Programme. Discover their interests and explore future careers. For students in ${GUIDANCE_CLASS_RANGE}. A young girl builds a robot with her father.`}
              className="h-auto w-full"
              sizes="(min-width: 1240px) 1176px, 100vw"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          {/* Keep the eligibility line in sync with the form on both banner crops. */}
          <span aria-hidden="true" className="absolute left-[4.6%] top-[68%] flex h-[7.5%] w-[34%] items-center rounded-sm bg-[#faf9fd] pl-[0.7%] text-[4.8cqw] font-bold leading-none whitespace-nowrap text-[#46028c] min-[640px]:left-[7.5%] min-[640px]:top-[82%] min-[640px]:h-[6.5%] min-[640px]:w-[25%] min-[640px]:bg-[#f4f4fb] min-[640px]:text-[1.8cqw]">
            <span className="hidden min-[640px]:inline">For students in&nbsp;</span>{GUIDANCE_CLASS_RANGE}
          </span>
          </ScanningRequestButton>
        </section>

        <div className="mt-5 grid items-start gap-5 min-[900px]:grid-cols-[minmax(0,1fr)_350px] min-[900px]:grid-rows-[auto_1fr] xl:grid-cols-[minmax(0,1fr)_390px] xl:gap-7">
          <section aria-labelledby="scanning-title" className={`${panel} ${softGradient} p-5 sm:p-7`}>
            <h1 id="scanning-title" className="max-w-[24ch] text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-extrabold tracking-[-0.035em] text-balance">
              <span className="text-secondary">India's 1st</span> {GUIDANCE_PROGRAMME} Programme
            </h1>
            <p lang="ml" className={`${malayalam.className} mt-4 text-[16px] leading-[1.85] font-semibold text-[#4c355e] sm:text-[17px]`}>
              നിങ്ങളുടെ കുട്ടികളുടെ താല്പര്യം തിരിച്ചറിഞ്ഞു അവർ ആഗ്രഹിക്കുന്ന career അവരുടെ ചെറിയ പ്രായത്തിൽ തന്നെ നേടിക്കൊടുക്കാൻ ഞങ്ങൾ സഹായിക്കാം...
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                { icon: CalendarCheck, label: "First step", value: "Personal guidance" },
                { icon: GraduationCap, label: "Who can join", value: GUIDANCE_CLASS_RANGE },
                { icon: BookOpen, label: "Explore", value: `${COURSES.length} learning areas` },
              ].map(({ icon: Icon, label, value }, index) => (
                <div key={label} className={`rounded-xl border border-white/70 ${tileGradient} p-3.5 ${index === 2 ? "col-span-2 sm:col-span-1" : ""}`}>
                  <Icon size={20} className="mb-2 text-secondary" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#6f6479]">{label}</p>
                  <p className="mt-1 text-base leading-tight font-bold text-[#34213f] sm:text-[17px]">{value}</p>
                </div>
              ))}
            </div>
            <SessionLink placement="hero-intro" className={`${cta} mt-5 w-full sm:w-auto`} />
          </section>

          <aside className="min-[900px]:sticky min-[900px]:top-5 min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:row-span-2">
            <section id="book" aria-labelledby="book-title" className={`${panel} ${softGradient} scroll-mt-5 overflow-hidden`}>
              <div className="px-5 pt-5 pb-3 sm:px-5">
                <h2 id="book-title" className="text-[23px] leading-tight font-extrabold tracking-tight">What is Future+ Foundery?</h2>
                <p className="mt-2 text-base leading-relaxed text-[#625c6d]">An early career detection and development programme for students in {GUIDANCE_CLASS_RANGE.toLowerCase()}. We help children discover their interests, explore future career fields and develop their potential from an early age.</p>
                <SessionLink placement="sticky-card" className={`${cta} mt-4 w-full`} />
              </div>
              <div className="px-5">
                <ProgrammePosterCarousel />
              </div>
              <div className="px-5 pt-4 pb-5">
                <div className="grid grid-cols-2 gap-2 text-note font-semibold text-secondary">
                  <a href={SITE_CONFIG.phoneHref} className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#cfe5fb] bg-[#eaf5ff] text-[#285f9c] transition-colors hover:bg-[#dceeff]"><Phone size={16} aria-hidden="true" /> Call us</a>
                  <a href={buildWhatsAppUrl(GUIDANCE_ENQUIRY)} className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#cdebd9] bg-[#e8f8ee] text-[#227448] transition-colors hover:bg-[#d9f2e3]"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
                </div>
              </div>
            </section>
          </aside>

          <div className="min-w-0 space-y-5 xl:space-y-7">
            <section aria-labelledby="scanning-outcomes" className={`${panel} ${softGradient} overflow-hidden p-5 sm:p-7`}>
              <h2 id="scanning-outcomes" className={sectionTitle}>What to expect from our session</h2>
              <p className="mt-3 text-base md:text-lg leading-relaxed text-[#625c6d]">What interests your child, and how can you help them explore it? Our specialists will discuss both questions with you.</p>
              <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-[#e8e2ef] bg-[#f4eef9]">
                <Image
                  src="/posters/future-plus-guidance-session.webp"
                  alt="A parent and child talking with a career guidance specialist about future learning possibilities"
                  fill
                  sizes="(min-width: 1024px) 740px, 100vw"
                  className="object-cover"
                />
              </div>
              <ol className="relative mt-6 space-y-5 before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-px before:bg-linear-to-b before:from-[#d7bdeb] before:to-[#b9cde9]">
                {sessionStory.map((chapter, index) => (
                  <li key={chapter.title} className="relative flex items-start gap-3">
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#eee2fb] to-[#ddeefa] text-note font-bold text-secondary ring-2 ring-white">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1 rounded-xl border border-[#ebe5f1] bg-white/85 p-4">
                      <h3 className="text-[16px] leading-snug font-bold text-[#34213f]">{chapter.title}</h3>
                      {chapter.description && (
                        <p className="mt-2 text-base leading-relaxed text-[#625c6d]">{chapter.description}</p>
                      )}
                      {index === 1 && (
                        <div className="relative mx-auto mt-3 aspect-[3/2] w-full max-w-[250px] overflow-hidden rounded-xl bg-linear-to-br from-[#f6f1fc] to-[#eaf6fc]">
                          <Image src="/posters/scanning-career-avatars.webp" alt="Students imagining their future careers in aerospace, science and robotics" fill sizes="250px" className="object-contain object-bottom" />
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e4d9f1] bg-linear-to-r from-[#efe5fa] to-[#e9f3fd] p-4">
                <p className="min-w-[12rem] flex-1 text-note font-semibold leading-relaxed text-[#49345f]">Start the conversation about your child’s future today.</p>
                <SessionLink placement="session-benefits" className={`${cta} w-full shrink-0 sm:w-auto`} />
              </div>
            </section>

            <section aria-labelledby="discovery-title" className={`${panel} overflow-hidden`}>
              <div className="relative aspect-[16/9] overflow-hidden bg-[#f6f1fa]">
                <Image src="/posters/scanning-future-boy.webp" alt="An aspiring schoolboy sees his future as an aerospace engineer in a mirror" fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" />
              </div>
              <div className={`${softGradient} p-5 sm:p-7`}>
                <p lang="ml" className={`${malayalam.className} mb-2 text-note leading-relaxed font-semibold text-secondary`}>ഇഷ്ടമുള്ള മേഖലകൾ പരീക്ഷിച്ചറിയാം</p>
                <h2 id="discovery-title" className={sectionTitle}>The Discovery Programme</h2>
                <p className="mt-2 text-base leading-relaxed text-[#625c6d]">Hands-on activities help your child see which subjects they enjoy.</p>
                <div className="mt-4 grid min-[380px]:grid-cols-2 gap-3">
                  <div className={`rounded-xl ${tileGradient} p-4`}><p className="text-2xl font-extrabold text-secondary">2 courses</p><p className="mt-1 text-base text-[#625c6d]">Choose from {COURSES.length} learning areas</p></div>
                  <div className={`rounded-xl ${tileGradient} p-4`}><p className="text-2xl font-extrabold text-secondary">2 months</p><p className="mt-1 text-base text-[#625c6d]">Explore, learn and find a direction</p></div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-[#625c6d]">Students can continue to Level 1 Foundation or try another course. Ask about Discovery during your session.</p>
                <SessionLink placement="discovery" className={`${cta} mt-4 w-full sm:w-auto`} />
              </div>
            </section>

            <section aria-labelledby="scanning-courses-title" className={`${panel} ${softGradient} p-5 sm:p-7`}>
              <h2 id="scanning-courses-title" className={sectionTitle}>Explore {COURSES.length} future learning areas</h2>
              <p className="mt-2 text-base leading-relaxed text-[#625c6d]">Alongside school, students can try new technologies, learn languages and explore careers.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {COURSE_TRACKS.map((track) => (
                  <section key={track.id} aria-labelledby={`track-${track.id}`} className="overflow-hidden rounded-xl border border-[#eae5ef] bg-white/90">
                    <div className="relative aspect-[5/2] bg-[#f6f2fa]"><Image src={track.cardImage} alt="" fill sizes="(min-width: 640px) 350px, 90vw" className="object-cover" /></div>
                    <div className="p-3.5">
                      <h3 id={`track-${track.id}`} className="font-bold text-secondary">{track.shortTitle}</h3>
                      <ul className="mt-2 space-y-1">
                        {COURSES.filter((course) => course.trackId === track.id).map((course) => (
                          <li key={course.slug} className="flex min-h-8 items-center gap-2 text-base leading-normal text-[#4c4655]"><span className="size-1.5 shrink-0 rounded-full bg-secondary/60" aria-hidden="true" />{course.title}</li>
                        ))}
                      </ul>
                    </div>
                  </section>
                ))}
              </div>
              <SessionLink placement="learning-areas" className={`${cta} mt-5 w-full sm:w-auto`} />
            </section>

            <section aria-labelledby="scanning-steps" className={`${panel} overflow-hidden`}>
              <div className="relative aspect-[16/9] bg-[#f6f1fa]"><Image src="/posters/scanning-parents.webp" alt="Parents watching their daughter explore a science project" fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" /></div>
              <div className={`${softGradient} p-5 sm:p-7`}>
                <h2 id="scanning-steps" className={sectionTitle}>Help your child start early, with confidence</h2>
                <p className="mt-2 text-base text-[#625c6d]">Plan your child’s next step together.</p>
                <ol className="mt-5 space-y-4">
                  {sessionSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-note font-bold text-white">{index + 1}</span><div><h3 className="font-bold">{step.title}</h3><p className="mt-1 text-base leading-relaxed text-[#625c6d]">{step.description}</p></div></li>
                  ))}
                </ol>
                <SessionLink placement="guidance-steps" className={`${cta} mt-5 w-full sm:w-auto`} />
              </div>
            </section>

            <section aria-labelledby="scanning-founders" className={`${panel} ${softGradient} p-5 sm:p-7`}>
              <h2 id="scanning-founders" className={sectionTitle}>A message from our founders</h2>
              <FounderMessageCarousel />
              <SessionLink placement="founders" className={`${cta} mt-5 w-full sm:w-auto`} />
            </section>

            <section aria-labelledby="scanning-team" className={`${panel} ${softGradient} p-5 sm:p-7`}>
              <div className="grid items-center gap-5 sm:grid-cols-[1fr_1fr] min-[900px]:grid-cols-1 xl:grid-cols-[1fr_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#f5f0f9]"><Image src={TEAM_SHOWCASE.image} alt="The Future+ Foundery team" fill sizes="(min-width: 640px) 350px, 90vw" className="object-cover" /></div>
                <div><h2 id="scanning-team" className={sectionTitle}>Meet the Future+ team</h2><p className="mt-3 text-base md:text-lg leading-relaxed text-[#625c6d]">{TEAM_SHOWCASE.description}</p><p className="mt-4 flex items-center gap-2 text-note font-bold text-secondary"><Check size={18} aria-hidden="true" /> Personal guidance from our specialists</p></div>
              </div>
              <SessionLink placement="team" className={`${cta} mt-5 w-full sm:w-auto`} />
            </section>

            <section aria-labelledby="scanning-questions" className={`${panel} p-5 sm:p-7`}>
              <h2 id="scanning-questions" className={sectionTitle}>Frequently asked questions</h2>
              <div className="mt-4 divide-y divide-[#ebe5f0]">
                {questions.map(({ question, answer }) => (
                  <details key={question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-base font-semibold marker:hidden [&::-webkit-details-marker]:hidden">{question}<span className="shrink-0 text-xl leading-none text-secondary group-open:rotate-45" aria-hidden="true">+</span></summary>
                    <p className="pb-4 text-base leading-relaxed text-[#625c6d]">{answer}</p>
                  </details>
                ))}
              </div>
              <SessionLink placement="faq" className={`${cta} mt-4 w-full sm:w-auto`} />
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#eee9f2] pb-[calc(6rem+env(safe-area-inset-bottom))] min-[900px]:pb-0">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-base text-[#625c6d] sm:px-6 lg:px-8"><span>© {SITE_CONFIG.name}</span><Link href="/privacy" className="underline underline-offset-4 hover:text-secondary">Privacy policy</Link></div>
      </footer>
      </ScanningRequestProvider>
    </div>
  );
}
