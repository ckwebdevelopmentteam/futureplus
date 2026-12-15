import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Contact Us | Enrolment, Free Scanning & School Partnerships",
  description:
    "Connect with Future+ Foundery via Parent Enquiry, School Partnership, Free Future+ Scanning, WhatsApp (+91 9249186939), or email (info@futureplusfoundery.com).",
  alternates: {
    canonical: "/contact",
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
      name: "Contact",
      item: `${SITE_CONFIG.canonicalBase}/contact`,
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ContactPageClient />
    </>
  );
}
