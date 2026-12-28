import Link from "next/link";
import { LegalDocumentData } from "@/data/legal-data";
import { SITE_CONFIG } from "@/data/site-data";
import { AppearOnMount } from "@/components/motion/MotionPrimitives";
import { PillBadge } from "@/components/ui/PillBadge";

export function LegalDocView({ doc }: { doc: LegalDocumentData }) {
  return (
    <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[120px] bg-(--bp-cream)">
      <div className="bp-container max-w-[900px]">
        <AppearOnMount delay={0.15} y={30} className="flex flex-col gap-[18px]">
          <PillBadge text={doc.badge} bg="#f0c9df" />
          <h1 className="bp-h1 m-0">{doc.title}</h1>
          <p className="bp-body m-0" style={{ color: "#45564b" }}>
            Questions? Write to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#14261d] underline underline-offset-4 hover:text-[#e8722c]"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            or call{" "}
            <a
              href={SITE_CONFIG.phoneHref}
              className="text-[#14261d] underline underline-offset-4 hover:text-[#e8722c]"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            .
          </p>
        </AppearOnMount>

        <AppearOnMount
          delay={0.28}
          y={30}
          className="mt-[36px] md:mt-[48px] rounded-[24px] bg-white border border-[rgba(20,38,29,0.14)] p-[24px] md:p-[48px] wrap-anywhere flex flex-col gap-[28px]"
        >
          {/* Cross-policy nav */}
          <div className="flex flex-wrap items-center gap-[10px] pb-[18px] border-b border-[rgba(20,38,29,0.1)] text-base">
            <Link
              href="/terms"
              className={`rounded-full px-[14px] py-[5px] border transition-colors ${
                doc.slug === "terms"
                  ? "bg-secondary text-white border-secondary"
                  : "bg-[#f4f0e5] text-[#14261d] border-transparent hover:border-[#14261d]"
              }`}
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy"
              className={`rounded-full px-[14px] py-[5px] border transition-colors ${
                doc.slug === "privacy"
                  ? "bg-secondary text-white border-secondary"
                  : "bg-[#f4f0e5] text-[#14261d] border-transparent hover:border-[#14261d]"
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/refund"
              className={`rounded-full px-[14px] py-[5px] border transition-colors ${
                doc.slug === "refund"
                  ? "bg-secondary text-white border-secondary"
                  : "bg-[#f4f0e5] text-[#14261d] border-transparent hover:border-[#14261d]"
              }`}
            >
              Cancellation &amp; Refund Policy
            </Link>
          </div>

          {/* Intro */}
          <div className="flex flex-col gap-[14px]">
            {doc.introParagraphs.map((p, i) => (
              <p key={i} className="bp-body m-0" style={{ color: "#45564b" }}>
                {p}
              </p>
            ))}
          </div>

          {/* Sections */}
          {doc.sections.map((sec, idx) => (
            <div key={sec.heading || idx} className="flex flex-col gap-[10px]">
              {sec.heading && (
                <h2 className="bp-card-title text-[#14261d] m-0">
                  {sec.heading}
                </h2>
              )}
              {sec.paragraphs?.map((p, i) => (
                <p key={i} className="bp-body m-0" style={{ color: "#45564b" }}>
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 flex flex-col gap-[8px] m-0">
                  {sec.bullets.map((b) => (
                    <li key={b} className="bp-body" style={{ color: "#45564b" }}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </AppearOnMount>
      </div>
    </section>
  );
}
