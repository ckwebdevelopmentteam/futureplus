import Image from "next/image";
import { SITE_ASSETS } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { HighlightWord } from "../ui/HighlightWord";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

export function SchoolSpotlight() {
  return (
    <section
      id="school-spotlight"
      aria-labelledby="school-spotlight-title"
      className="bp-container grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20 xl:py-28"
    >
      <RevealOnScroll from="right" className="flex min-w-0 flex-col items-start gap-5 md:max-[1560px]:pr-14 lg:col-start-2">
        <PillBadge text="School Education + Future Education" className="text-balance" />
        <h2 id="school-spotlight-title" className="bp-h2 text-[clamp(2.25rem,4.2vw,4rem)] tracking-[-0.065em] text-balance">
          Dear Schools, Your “Yes” Could Become a Part of{" "}
          <HighlightWord>History.</HighlightWord>
        </h2>
        <p className="bp-card-title max-w-[40ch] text-balance">
          One decision today. More possibilities for your students tomorrow.
        </p>
        <div className="bp-body flex max-w-[58ch] flex-col gap-2 leading-relaxed text-pretty">
          <p>What if your students could start exploring them while they are still at school?</p>
          <p>Partner with Future+ Foundery. Lead the way in future-ready education.</p>
        </div>
        <div className="flex w-full flex-wrap gap-4 pt-2">
          <TactileButton href="/schools#partnership" className="max-w-full text-center text-balance whitespace-normal!">
            Become a Future+ Integrated School
          </TactileButton>
          <TactileButton href="/schools" variant="white">For Principals</TactileButton>
        </div>
      </RevealOnScroll>
      <RevealOnScroll className="relative mt-3 mr-3 aspect-[4/3] rounded-[24px] rounded-br-[64px] shadow-[12px_-12px_0_#eae0f4] lg:col-start-1 lg:row-start-1 lg:aspect-[6/5]">
        <Image
          src={SITE_ASSETS.counterImage}
          alt="A principal and teacher watch students test a model car in a school workshop"
          fill
          sizes="(min-width: 1460px) 615px, (min-width: 1024px) 44vw, 100vw"
          className="rounded-[inherit] object-cover object-[center_42%]"
        />
      </RevealOnScroll>
    </section>
  );
}
