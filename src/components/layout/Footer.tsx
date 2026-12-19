"use client";

import Link from "next/link";
import { OFFICES, SITE_ASSETS, SITE_CONFIG } from "@/data/site-data";
import { RevealOnScroll } from "../motion/MotionPrimitives";
import { BrandLogo } from "../ui/BrandLogo";

const FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Vision", href: "/about#founders" },
      { label: "Courses", href: "/courses" },
      { label: "Learning Pathway", href: "/#pathway" },
    ],
  },
  {
    heading: "For Parents",
    links: [
      { label: "Free Future+ Scanning", href: "/#scanning" },
      { label: "Parent Page", href: "/parents" },
      { label: "FAQs", href: "/#faqs" },
      { label: "Enrolment Enquiry", href: "/contact?type=parent" },
    ],
  },
  {
    heading: "For Schools",
    links: [
      { label: "School Partnerships", href: "/schools#partnership" },
      { label: "Integrated Schools", href: "/integrated" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Policies",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cancellation & Refund", href: "/refund" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="relative w-full overflow-hidden pt-[80px] md:pt-[100px] xl:pt-[130px] pb-[28px]"
      style={{ backgroundColor: "var(--bp-secondary)" }}
    >
      {/* Decorative botanical wave SVG */}
      <img
        src={SITE_ASSETS.footerDecor}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 w-[340px] md:w-[540px] xl:w-[660px] h-auto opacity-80"
      />

      <div className="bp-container relative z-10 flex flex-col gap-[50px] md:gap-[64px]">
        {/* Top Row: Brand Column + 4 Exact Original Footer Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[30px] items-start">
          {/* Left Brand Block */}
          <RevealOnScroll
            delay={0.15}
            className="lg:col-span-4 flex flex-col gap-[16px]"
          >
            <Link href="/" className="inline-flex items-center w-fit">
              <BrandLogo variant="light" />
            </Link>
            <p className="bp-body-medium text-[#f4f0e5] m-0">
              Start Early. Discover More. Build India&apos;s Future.
            </p>
            <p
              className="bp-body m-0 max-w-[38ch]"
              style={{ color: "rgba(244, 240, 229, 0.78)" }}
            >
              A future-oriented learning platform that helps school students
              explore new fields, discover their interests and develop skills
              progressively.
            </p>
          </RevealOnScroll>

          {/* Right 4 Columns matching futureplusfoundery.com */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-[28px]">
            {FOOTER_COLUMNS.map((col, idx) => (
              <RevealOnScroll
                key={col.heading}
                delay={0.2 + idx * 0.05}
                className="flex flex-col gap-[14px]"
              >
                <h4 className="bp-card-title text-[#f4f0e5] m-0 text-[18px]">
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="bp-body text-[15px] text-[#f4f0e5]/80 hover:text-[#e8722c] transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* Disclaimer + Direct Contact + 3 Offices */}
        <RevealOnScroll
          delay={0.35}
          className="flex flex-col gap-[20px] pt-[28px] border-t border-white/10"
        >
          <p className="bp-body text-[14px] text-[#f4f0e5]/75 m-0 max-w-[1060px]">
            {SITE_CONFIG.footerDisclaimer}
          </p>

          <div className="flex flex-wrap items-center gap-x-[28px] gap-y-[10px]">
            <p className="bp-body text-[15px] text-[#f4f0e5]/85 m-0">
              Write to us:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-white font-bold hover:text-[#e8722c] transition-colors underline underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="bp-body text-[15px] text-[#f4f0e5]/85 m-0">
              Call us:{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                className="text-white font-bold hover:text-[#e8722c] transition-colors"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px] pt-[6px]">
            {OFFICES.map((office) => (
              <div key={office.label} className="flex flex-col gap-[6px]">
                <p className="bp-body text-[14px] text-[#f4f0e5]/80 m-0 leading-[1.6]">
                  <strong className="text-[#f4f0e5]">{office.label}:</strong>
                  <br />
                  {office.streetLines.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < office.streetLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Bottom Dark Pill Bar + THYNCK Credit */}
        <RevealOnScroll delay={0.42}>
          <div
            className="rounded-[24px] md:rounded-full px-[20px] md:px-[30px] py-[16px] flex flex-col md:flex-row items-center justify-between gap-[14px]"
            style={{ backgroundColor: "#14261d" }}
          >
            <p className="bp-body text-[14px] text-[#f4f0e5]/85 m-0 text-center md:text-left">
              © futureplusfoundery.com. All rights reserved.
            </p>

            <p className="bp-body text-[14px] text-[#f4f0e5]/85 m-0 text-center">
              Designed and developed by{" "}
              <a
                href="https://www.thynck.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d6e59a] hover:text-[#e8722c] font-semibold underline underline-offset-4 transition-colors"
              >
                THYNCK
              </a>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-[20px]">
              <Link
                href="/terms"
                className="bp-body text-[14px] text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/privacy"
                className="bp-body text-[14px] text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/refund"
                className="bp-body text-[14px] text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors"
              >
                Cancellation &amp; Refund
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </footer>
  );
}
