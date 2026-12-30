import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { SITE_CONFIG, courseDirectoryHref } from "@/data/site-data";
import { HeroPhotoCarousel } from "./HeroPhotoCarousel";
import styles from "./FounderyHero.module.css";

export function FounderyHero() {
  return (
    <section aria-labelledby="foundery-hero-title" className={styles.hero}>
      <div className={`bp-container ${styles.layout}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>For students in {SITE_CONFIG.foundationClassRange}</p>
          <h1 id="foundery-hero-title" className={styles.title}>
            School Education Is Important. But Is It Enough for Your Child’s{" "}
            <span className={styles.titleAccent}>Future <HighlightWord>Success?</HighlightWord></span>
          </h1>
        </div>

        <HeroPhotoCarousel />

        <div className={styles.details}>
          <p className={styles.description}>
            Future+ Foundery offers 15 live online courses for your child to
            try, from AI and space to business and aviation. Hands‑on projects
            help them see what they’d like to learn next.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href={courseDirectoryHref()}>
              Explore 15 Courses <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className={styles.secondaryAction} href="/contact?type=parent">
              Enrol Your Child
            </Link>
          </div>
          <Link className={styles.schoolLink} href="/schools#partnership">
            Partner With Us <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
