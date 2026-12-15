import type { Metadata } from "next";
import { ParentsPageClient } from "@/components/pages/ParentsPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "For Parents | Give Your Child Space to Explore",
  description:
    "Discover how Future+ Foundery helps Classes 5–10 children explore 15 real-world fields, discover natural strengths, and start with a 100% FREE Future+ Scanning session.",
  alternates: {
    canonical: "/parents",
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
      name: "For Parents",
      item: `${SITE_CONFIG.canonicalBase}/parents`,
    },
  ],
};

export default function ParentsPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ParentsPageClient />
    </>
  );
}
