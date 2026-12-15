import type { Metadata } from "next";
import { IntegratedPageClient } from "@/components/pages/IntegratedPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Integrated Schools | Partner Schools in Kerala",
  description:
    "Explore Future+ Integrated Schools across Kerala offering future-oriented foundation learning alongside regular school education.",
  alternates: {
    canonical: "/integrated",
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
      name: "Integrated Schools",
      item: `${SITE_CONFIG.canonicalBase}/integrated`,
    },
  ],
};

export default function IntegratedSchoolsPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <IntegratedPageClient />
    </>
  );
}
