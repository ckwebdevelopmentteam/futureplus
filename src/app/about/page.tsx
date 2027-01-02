import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "About Us | Our Vision, Founders & National Mission",
  description:
    "Learn about Future+ Foundery (Daskalos Virtual Academy Pvt Ltd), our founders Vingish and Smijay Gokuldas, and how we help students in Classes 5–10 explore future careers.",
  alternates: {
    canonical: "/about",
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
      name: "About Us",
      item: `${SITE_CONFIG.canonicalBase}/about`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <AboutPageClient />
    </>
  );
}
