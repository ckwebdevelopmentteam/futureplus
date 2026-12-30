"use client";

import Link from "next/link";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { PATHWAY_STAGES } from "@/data/site-data";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { RoboticsSketch } from "./RoboticsSketch";
import styles from "./LearningPathway.module.css";

function StageTitle({ title }: { title: string }) {
  const level = title.match(/^Level \d+/)?.[0];
  return (
    <h3 className="bp-card-title-lg font-semibold">
      <HighlightWord compact>{level ?? title}</HighlightWord>
      {level && <span className={styles.programme}>{title.slice(level.length).trim()}</span>}
    </h3>
  );
}

export function LearningPathway() {
  const journey = useRef<HTMLDivElement>(null);
  const visible = useInView(journey, { once: true, amount: 0.08 });

  return (
    <div className="flex flex-col gap-6 md:gap-8 lg:gap-12">
      <RevealOnScroll from="left" className="flex flex-col items-center gap-3 text-center md:gap-4">
        <PillBadge text="Learning Pathway" />
        <h2 className="bp-h2 text-balance">
          Explore. Discover. Develop. <HighlightWord>Apply.</HighlightWord>
        </h2>
        <p className="bp-body max-w-[64ch] text-balance">
          Students try one course, choose a field they enjoy and build their skills
          through hands-on projects.
        </p>
      </RevealOnScroll>

      <div ref={journey} className={styles.journey} data-visible={visible}>
        <svg className={styles.trail} viewBox="0 0 900 100" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M0 55 C120 -50 192 142 300 55 S465 0 600 55 S800 45 900 45" />
        </svg>
        {PATHWAY_STAGES.map((stage, index) => (
          <RevealOnScroll as="article" from="left" delay={index * 0.24} className={styles.stop} key={stage.step}>
            <RoboticsSketch step={stage.step} />
            <div className={styles.details} style={{ borderColor: stage.badge.bg }}>
              <p className="text-note font-semibold">{stage.eyebrow.split(" · ")[1]}</p>
              <StageTitle title={stage.title} />
              <p className="bp-body text-base">{stage.description}</p>
              {stage.availability ? (
                <p className="text-note font-semibold">{stage.availability}</p>
              ) : (
                <ul className={styles.facts}>
                  {stage.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              )}
              {stage.ctaHref && (
                <Link
                  href={stage.ctaHref}
                  className="bp-body-medium mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-secondary bg-white px-4 py-3 text-secondary hover:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-safe:transition-colors"
                >
                  {stage.ctaLabel}
                </Link>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
