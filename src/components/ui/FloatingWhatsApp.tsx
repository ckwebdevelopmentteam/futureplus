"use client";

import { motion } from "framer-motion";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-data";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Future+ Foundery on WhatsApp at ${SITE_CONFIG.phoneDisplay}`}
      initial={{ opacity: 1, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...FRAMER_TWEEN, delay: 0.1 }}
      whileHover={{ y: -3, boxShadow: "0px 7px 0px 0px #14261d" }}
      whileTap={{ y: 1, boxShadow: "0px 3px 0px 0px #14261d" }}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 inline-flex items-center gap-[10px] rounded-full bg-[#25D366] text-[#14261d] border border-[#14261d] px-[16px] py-[11px] md:px-[20px] md:py-[13px] shadow-[0px_4px_0px_0px_#14261d] cursor-pointer select-none"
    >
      <span className="relative flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#14261d] text-white shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-[15px] h-[15px]"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.25-4.81-4.18-4.96-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.19-.14.32-.29.49-.15.17-.31.38-.44.51-.14.15-.29.31-.13.6.17.29.75 1.24 1.61 2 1.1.98 2.03 1.29 2.32 1.43.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
        <span className="absolute -top-[2px] -right-[2px] w-[8px] h-[8px] rounded-full bg-[#05B9F5] border border-[#14261d]" />
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="font-display font-bold text-[14px] md:text-[15px] tracking-[-0.02em]">
          WhatsApp Us
        </span>
        <span className="hidden sm:block text-[11px] font-medium opacity-85 mt-[2px]">
          Enrol &amp; Schools · +91 9249186939
        </span>
      </span>
    </motion.a>
  );
}
