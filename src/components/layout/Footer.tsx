"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { SITE_ASSETS } from "@/data/site-data";
import { FRAMER_TWEEN, RevealOnScroll } from "../motion/MotionPrimitives";

const PAGE_LINKS_COL1 = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/program" },
  { label: "Mentors", href: "/mentor" },
];

const PAGE_LINKS_COL2 = [
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: SITE_ASSETS.socialFacebook,
  },
  {
    name: "X",
    href: "https://x.com/",
    icon: SITE_ASSETS.socialX,
  },
  {
    name: "Dribbble",
    href: "https://dribbble.com/",
    icon: SITE_ASSETS.socialDribbble,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: SITE_ASSETS.socialInstagram,
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      className="relative w-full overflow-hidden pt-[80px] md:pt-[100px] xl:pt-[150px] pb-[24px] md:pb-[36px]"
      style={{ backgroundColor: "#1b3428" }}
    >
      {/* Decorative botanical wave SVG in footer background */}
      <img
        src={SITE_ASSETS.footerDecor}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 w-[340px] md:w-[540px] xl:w-[678px] h-auto opacity-85"
      />

      <div className="bp-container relative z-10 flex flex-col gap-[60px] md:gap-[80px]">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[30px] items-start">
          {/* Left Brand + Contact Info */}
          <RevealOnScroll
            delay={0.2}
            className="lg:col-span-4 flex flex-col gap-[24px]"
          >
            <Link href="/" className="inline-flex items-center w-fit">
              <img
                src={SITE_ASSETS.logoLight}
                alt="Bright Path"
                width={169}
                height={32}
                className="h-[32px] w-auto object-contain"
              />
            </Link>
            <div className="flex flex-col gap-[6px]">
              <a
                href="mailto:hello@yourbrand.com"
                className="bp-body text-[#f4f0e5] hover:text-[#e8722c] transition-colors duration-400 underline decoration-transparent hover:decoration-[#e8722c] underline-offset-4"
              >
                hello@yourbrand.com
              </a>
              <p className="bp-body m-0" style={{ color: "rgba(245, 241, 230, 0.6)" }}>
                Open Mon–Sat, 9:00–19:00
              </p>
              <p className="bp-body m-0" style={{ color: "rgba(245, 241, 230, 0.75)" }}>
                In-center and online, worldwide
              </p>
            </div>
          </RevealOnScroll>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2" />

          {/* Right Pages + Newsletter */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-[36px] md:gap-[30px]">
            {/* Pages */}
            <RevealOnScroll delay={0.3} className="md:col-span-5 flex flex-col gap-[16px]">
              <h3 className="bp-card-title text-[#f4f0e5] m-0">Pages</h3>
              <div className="grid grid-cols-2 gap-[16px]">
                <div className="flex flex-col gap-[10px]">
                  {PAGE_LINKS_COL1.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="bp-body text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-[10px]">
                  {PAGE_LINKS_COL2.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="bp-body text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Newsletter */}
            <RevealOnScroll delay={0.4} className="md:col-span-7 flex flex-col gap-[16px]">
              <h3 className="bp-card-title text-[#f4f0e5] m-0">
                Get the latest information on events and educational news
              </h3>
              <form onSubmit={handleSubmit} className="w-full">
                <div className="relative flex items-center rounded-[10px] bg-[#f4f0e5] p-[6px] pl-[16px]">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Enter your email"
                    aria-label="Email address for educational updates"
                    className="w-full bg-transparent text-[#14261d] placeholder:text-[#45564b]/70 bp-body focus:outline-none pr-3"
                  />
                  <motion.button
                    type="submit"
                    aria-label="Subscribe"
                    whileHover={{ scale: 1.05, backgroundColor: "#cf610c" }}
                    whileTap={{ scale: 0.96 }}
                    transition={FRAMER_TWEEN}
                    className="w-[40px] h-[40px] rounded-full bg-[#e8722c] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <img
                      src={SITE_ASSETS.arrowSubmitLight}
                      alt=""
                      className="w-[13px] h-[12px]"
                    />
                  </motion.button>
                </div>
                {subscribed && (
                  <p className="bp-body text-[#d6e59a] text-[14px] mt-2 m-0">
                    Thanks for subscribing! We&apos;ll keep you updated.
                  </p>
                )}
              </form>
            </RevealOnScroll>
          </div>
        </div>

        {/* Bottom Dark Pill Bar */}
        <RevealOnScroll delay={0.5}>
          <div
            className="rounded-[24px] md:rounded-full px-[20px] md:px-[30px] py-[16px] flex flex-col md:flex-row items-center justify-between gap-[16px]"
            style={{ backgroundColor: "#14261d" }}
          >
            <p className="bp-body text-[14px] text-[#f4f0e5]/75 m-0 text-center md:text-left">
              Designed by{" "}
              <a
                href="https://www.webestica.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f4f0e5] hover:text-[#e8722c] underline underline-offset-4 transition-colors"
              >
                Webestica
              </a>
              , Powered by{" "}
              <a
                href="https://www.framer.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f4f0e5] hover:text-[#e8722c] underline underline-offset-4 transition-colors"
              >
                Framer
              </a>
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-[10px]">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={FRAMER_TWEEN}
                  className="w-[38px] h-[38px] md:w-[42px] md:h-[42px] rounded-[8px] flex items-center justify-center hover:bg-[#e8722c]/20 transition-colors"
                >
                  <img src={s.icon} alt={s.name} className="w-full h-full object-contain" />
                </motion.a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-[20px]">
              <Link
                href="/legal-pages/terms-conditions"
                className="bp-body text-[14px] text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/legal-pages/privacy-policy"
                className="bp-body text-[14px] text-[#f4f0e5]/85 hover:text-[#e8722c] transition-colors"
              >
                Privacy
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </footer>
  );
}
