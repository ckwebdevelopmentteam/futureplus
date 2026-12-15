import type { Metadata } from "next";
import { CoursesPageClient } from "@/components/pages/CoursesPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Courses | 15 Foundation Courses for Classes 5–10",
  description:
    "Explore 15 industry foundation courses in AI, Space & Rockets, Business, Aviation, Indian Navy, Defence, Speed Maths, French, German & Global English.",
  alternates: {
    canonical: "/courses",
  },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_CONFIG.canonicalBase}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Courses",
      item: `${SITE_CONFIG.canonicalBase}/courses`,
    },
  ],
};

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <CoursesPageClient />
    </>
  );
}
