"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { RevealOnScroll } from "@/components/motion/MotionPrimitives";
import { SITE_ASSETS } from "@/data/site-data";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import styles from "./ParentsAndSchools.module.css";

const secondaryLink = "bp-body-medium inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

const audiences = [
  {
    label: "For Parents",
    title: "What does your child love doing beyond schoolwork?",
    description: "Your child can try AI art, explore how rockets fly or pitch a business idea. See what they’re eager to try again.",
    action: "Enrol Your Child",
    href: "/contact?type=parent",
    link: "Explore for Parents",
    destination: "/parents",
  },
  {
    label: "For School Principals",
    title: "Bring career exploration into your school.",
    description: "Give students in Classes 5–10 a chance to explore different careers through guided projects alongside their regular lessons.",
    action: "School Partnerships",
    href: "/schools",
    link: "Integrated Schools",
    destination: "/integrated",
  },
];

function AudienceMessage({ audience }: { audience: (typeof audiences)[number] }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });

  return (
    <article ref={ref} data-visible={visible} className={`${styles.message} mx-auto max-w-sm text-center`}>
      <PillBadge text={audience.label} />
      <h3 className="bp-card-title-lg mt-4 text-balance">{audience.title}</h3>
      <p className="bp-body mt-3 text-pretty">{audience.description}</p>
      <div className="mt-6 flex flex-col items-center gap-2">
        <TactileButton href={audience.href}>{audience.action}</TactileButton>
        <Link href={audience.destination} className={secondaryLink}>
          {audience.link} <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function InwardArrow({ right = false }: { right?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`absolute top-[8%] hidden w-[28%] text-secondary lg:block ${
        right ? "left-[86%] -scale-x-100" : "right-[86%]"
      }`}
    >
      <path className={styles.arrow} pathLength="1" d="M5 19 C28 -5 62 6 58 25 C54 46 29 32 46 21 Q76 5 110 63 M84 55 Q102 60 110 63 L108 39" />
    </svg>
  );
}

export function ParentsAndSchools() {
  const portrait = useRef<HTMLElement>(null);
  const visible = useInView(portrait, { once: true, amount: 0.2 });

  return (
    <section
      aria-labelledby="partnership-title"
      data-visible={visible}
      className={`${styles.section} bg-(--bp-cream) py-16 md:py-20 xl:py-24`}
    >
      <div className="bp-container">
        <RevealOnScroll>
          <h2 id="partnership-title" className="bp-h2 text-center text-balance">
            Parents and Schools.<br />
            Together for <HighlightWord compact>Every Child.</HighlightWord>
          </h2>
        </RevealOnScroll>

        <div className="mt-8 grid items-center gap-10 md:mt-12 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-6 xl:mt-16">
          <figure ref={portrait} className="relative mx-auto mb-5 w-[78%] max-w-[320px] md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:w-[84%] lg:max-w-[420px]">
            <div aria-hidden="true" className={`${styles.sun} absolute top-[6%] -left-[6%] aspect-square w-[112%] rounded-full bg-[#ffe699]`} />
            <div className={`${styles.portrait} relative aspect-[5/6] -rotate-3 overflow-hidden rounded-[50%] border-[6px] border-(--bp-cream)`}>
              <Image
                src={SITE_ASSETS.heroLeft}
                alt="A student working on a project at her laptop"
                fill
                className="object-cover"
              />
            </div>
            <InwardArrow />
            <InwardArrow right />
            <figcaption className="absolute -bottom-3 left-1/2 w-max -translate-x-1/2 -rotate-3 rounded-xl bg-[#ffe699] px-5 py-2 font-display text-xl font-semibold tracking-tight xl:text-2xl">
              What will I try next?
            </figcaption>
          </figure>
          <AudienceMessage audience={audiences[0]} />
          <AudienceMessage audience={audiences[1]} />
        </div>
      </div>
    </section>
  );
}
