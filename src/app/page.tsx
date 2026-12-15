import type { Metadata } from "next";
import { HomePageClient } from "@/components/pages/HomePageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { GENERAL_FAQS, SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Future-Ready Foundation Courses for Classes 5–10`,
  description:
    "Future+ Foundery helps Classes 5–10 students explore 15 future-oriented industry foundations, build hands-on STEM kits, and book 100% FREE Future+ Scanning.",
  alternates: {
    canonical: "/",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GENERAL_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={FAQ_SCHEMA} />
      <HomePageClient />
    </>
  );
}
