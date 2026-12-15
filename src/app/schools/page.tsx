import type { Metadata } from "next";
import { SchoolsPageClient } from "@/components/pages/SchoolsPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "For Schools | School Partnerships & Future+ Integrated Schools",
  description:
    "Partner with Future+ Foundery to introduce School Education + Future Education across Classes 5–10 inside your school community.",
  alternates: {
    canonical: "/schools",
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
      name: "For Schools",
      item: `${SITE_CONFIG.canonicalBase}/schools`,
    },
  ],
};

export default function SchoolsPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <SchoolsPageClient />
    </>
  );
}
