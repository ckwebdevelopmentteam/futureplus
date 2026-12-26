import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { SITE_CONFIG, courseDirectoryHref } from "@/data/site-data";
import styles from "./FounderyHero.module.css";

const artwork = "/images/futureplus/hero";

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

        <figure className={styles.artwork}>
          <div className={styles.composition}>
            <img
              src={`${artwork}/satellite-workshop.webp`}
              srcSet={`${artwork}/satellite-workshop-640.webp 640w, ${artwork}/satellite-workshop.webp 1120w`}
              sizes="(min-width: 1300px) 540px, (min-width: 900px) 40vw, (min-width: 640px) 600px, 92vw"
              width={1120}
              height={840}
              alt="A student and her teacher discussing a satellite design beside the model"
              fetchPriority="high"
              className={styles.photo}
            />
            <img
              src={`${artwork}/satellite-sketch.webp`}
              width={560}
              height={420}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.detailPhoto}
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
