"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MENTORS, SITE_ASSETS } from "@/data/site-data";
import {
  AppearOnMount,
  FRAMER_TWEEN,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { MentorCard } from "@/components/ui/MentorCard";
import { TactileButton } from "@/components/ui/TactileButton";
import { CTABanner } from "@/components/sections/CTABanner";

const MotionLink = motion.create(Link);

export default function MentorPage() {
  const [leadMentor, ...otherMentors] = MENTORS;

  return (
    <>
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[150px] bg-[#f4f0e5]">
        <div className="bp-container flex flex-col gap-[50px] md:gap-[70px]">
          {/* Hero Heading */}
          <div className="max-w-[880px] mx-auto flex flex-col items-center text-center gap-[24px] md:gap-[30px]">
            <AppearOnMount delay={0.2} y={30}>
              <PillBadge text="Vetted twice · Certified educators" bg="#f6d7e8" />
            </AppearOnMount>

            <AppearOnMount delay={0.35} y={30}>
              <h1 className="bp-h1 m-0 flex flex-wrap items-center justify-center gap-x-[14px] md:gap-x-[20px] gap-y-1">
                <span>Meet</span>
                <span>the</span>
                <span>minds</span>
                <span>the</span>
                <HighlightWord>learning</HighlightWord>
              </h1>
            </AppearOnMount>

            <AppearOnMount delay={0.45} y={30} className="max-w-[660px]">
              <p className="bp-body m-0" style={{ color: "#45564b" }}>
                We rebuild confidence first, then speed. From number sense to
                calculus, every learner gets a plan built around their actual
                gaps not a generic worksheet pile.
              </p>
            </AppearOnMount>
          </div>

          {/* Lead Mentor Spotlight Card */}
          <RevealOnScroll delay={0.2}>
            <MotionLink
              href={`/mentor/${leadMentor.slug}`}
              initial="rest"
              whileHover="hover"
              className="rounded-[24px] p-[20px] md:p-[30px] lg:p-[40px] grid grid-cols-1 lg:grid-cols-12 gap-[24px] lg:gap-[40px] items-center block"
              style={{ backgroundColor: leadMentor.cardBg }}
            >
              <div className="lg:col-span-5">
                <div className="rounded-[16px] overflow-hidden aspect-[800/768] w-full">
                  <motion.img
                    src={leadMentor.image}
                    alt={leadMentor.name}
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.06 },
                    }}
                    transition={FRAMER_TWEEN}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-[20px]">
                <div className="flex items-center gap-[10px] bp-body text-[#f4f0e5]/90">
                  <span>{leadMentor.subject}</span>
                  <span>•</span>
                  <span>{leadMentor.role}</span>
                </div>

                <h2 className="bp-h2 m-0 text-[#f4f0e5]">
                  {leadMentor.name}
                </h2>

                <p className="bp-body m-0 text-[#f4f0e5]/90 max-w-[620px]">
                  {leadMentor.fullBio}
                </p>

                <div className="pt-[6px] inline-flex items-center gap-[8px]">
                  <span className="bp-label-display text-[#f4f0e5] underline underline-offset-4">
                    Get more detail
                  </span>
                  <motion.img
                    src={SITE_ASSETS.arrowRightLight}
                    alt=""
                    variants={{
                      rest: { x: 0 },
                      hover: { x: 4 },
                    }}
                    transition={FRAMER_TWEEN}
                    className="w-[14px] h-auto"
                  />
                </div>
              </div>
            </MotionLink>
          </RevealOnScroll>

          {/* Remaining 3 Mentors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[30px]">
            {otherMentors.map((mentor, idx) => (
              <RevealOnScroll key={mentor.slug} delay={0.3 + idx * 0.1}>
                <MentorCard mentor={mentor} showRole />
              </RevealOnScroll>
            ))}
          </div>

          {/* Join Our Mentors Card */}
          <RevealOnScroll delay={0.4}>
            <div className="rounded-[20px] bg-[#eae4d3] border border-[rgba(20,38,29,0.12)] px-[24px] md:px-[40px] py-[36px] md:py-[50px] flex flex-col items-center text-center gap-[24px]">
              <div className="flex flex-col gap-[8px] max-w-[540px]">
                <h3 className="bp-card-title text-[#14261d] m-0">
                  Share what you know. Shape what&apos;s next.
                </h3>
                <p className="bp-body m-0" style={{ color: "#45564b" }}>
                  Inspire students, share your expertise, and make learning more
                  meaningful.
                </p>
              </div>
              <TactileButton href="/contact" variant="primary">
                Join our mentors
              </TactileButton>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <CTABanner variant="intro" />
    </>
  );
}
