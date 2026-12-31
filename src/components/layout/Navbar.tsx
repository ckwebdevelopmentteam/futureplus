"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";
import { BrandLogo } from "../ui/BrandLogo";
import { TactileButton } from "../ui/TactileButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "For Parents", href: "/parents" },
  { label: "For Schools", href: "/schools" },
  { label: "Partner Schools", href: "/integrated" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      setScrolled(window.scrollY > 0);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function handlePageNavigation(href: string) {
    setOpen(false);
    if (href === pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      data-site-navbar
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuToggle.current?.focus();
        }
      }}
      className={`fp-nav-enter fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        open || scrolled ? "bg-(--bp-cream)/95 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="bp-container py-[12px] md:py-[20px]">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onNavigate={() => handlePageNavigation("/")}
            className="fp-brand-link inline-flex items-center shrink-0"
            aria-label="Future+ Foundery Home"
          >
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-[26px]"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onNavigate={() => handlePageNavigation(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`fp-nav-link bp-body-medium whitespace-nowrap transition-colors duration-300 ${
                    active
                      ? "text-secondary"
                      : "text-[#14261d] hover:text-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-[12px]">
            <div className="hidden md:block">
              <TactileButton href="/contact?type=parent" variant="nav">
                Enrol Your Child
              </TactileButton>
            </div>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              ref={menuToggle}
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={open ? "site-mobile-navigation" : undefined}
              className="xl:hidden w-[44px] h-[44px] rounded-full bg-cta border border-secondary-edge flex flex-col items-center justify-center gap-[6px] cursor-pointer relative transition-[filter] hover:brightness-95"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={FRAMER_TWEEN}
                className="w-[18px] h-[2px] bg-white rounded-full block"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={FRAMER_TWEEN}
                className="w-[18px] h-[2px] bg-white rounded-full block"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer + Backdrop */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={FRAMER_TWEEN}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[68px] md:top-[84px] bg-[#14261d]/70 z-30 xl:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={FRAMER_TWEEN}
              className="relative z-40 max-h-[calc(100dvh-68px)] overflow-y-auto xl:hidden bg-(--bp-cream) border-b border-[rgba(20,38,29,0.1)] px-[20px] md:px-[30px] md:max-h-[calc(100dvh-90px)] pt-[12px] pb-[28px]"
            >
              <nav
                id="site-mobile-navigation"
                aria-label="Mobile navigation"
                className="flex flex-col gap-[16px]"
              >
                {NAV_LINKS.map((item, index) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onNavigate={() => handlePageNavigation(item.href)}
                      aria-current={active ? "page" : undefined}
                      style={{ animationDelay: `${index * 35}ms` }}
                      className={`fp-menu-link bp-card-title transition-colors duration-300 ${
                        active ? "text-secondary" : "text-[#14261d]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-[8px] flex flex-col sm:flex-row gap-[10px]">
                  <TactileButton
                    href="/contact?type=parent"
                    variant="primary"
                    fullWidth
                  >
                    Enrol Your Child
                  </TactileButton>
                  <TactileButton
                    href="/schools#partnership"
                    variant="white"
                    fullWidth
                  >
                    School Partnership
                  </TactileButton>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
