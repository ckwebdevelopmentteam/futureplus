import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloatingAssistant } from "@/components/ui/FloatingAssistant";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { OFFICES, SITE_CONFIG } from "@/data/site-data";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalBase),
  title: {
    default: `${SITE_CONFIG.name} | Future-Ready Foundation Courses for Classes 5–10`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Future+ Foundery helps students in Classes 5–10 explore 15 future-oriented industry foundations, hands-on STEM kits, and 100% FREE Future+ Scanning alongside school education.",
  keywords: [
    "Future+ Foundery",
    "foundation courses Classes 5 to 10",
    "AI courses for kids India",
    "space and rocket courses for school students",
    "Future+ Scanning free session",
    "STEM kits India",
    "Daskalos Virtual Academy",
    "school partnership India",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.canonicalBase,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Future-Ready Foundation Courses for Classes 5–10`,
    description:
      "School Education + Future Education. Explore 15 industry foundations, 3 DIY STEM kits, and book a 100% FREE Future+ Scanning session.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Classes 5–10 Foundation Courses`,
    description:
      "Start Early. Discover More. Build India's Future. Live online foundation classes across 15 emerging fields.",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_CONFIG.name,
  url: `${SITE_CONFIG.canonicalBase}/`,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phoneDisplay,
  slogan: SITE_CONFIG.tagline,
  description: SITE_CONFIG.subtitle,
  parentOrganization: {
    "@type": "Organization",
    name: SITE_CONFIG.parentOrg,
  },
  address: OFFICES.map((o) => ({
    "@type": "PostalAddress",
    name: o.label,
    streetAddress: o.streetLines.slice(0, 2).join(", "),
    addressLocality: o.city,
    addressRegion: o.state,
    postalCode: o.postalCode,
    addressCountry: o.country,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#f4f0e5] text-[#14261d]">
        <JsonLd data={ORGANIZATION_SCHEMA} />
        <div className="relative flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <FloatingAssistant />
        </div>
      </body>
    </html>
  );
}
