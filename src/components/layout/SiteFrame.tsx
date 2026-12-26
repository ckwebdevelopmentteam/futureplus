"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      {pathname === "/free-scanning" ? (
        <>
          {children}
          <div className="hidden lg:contents">
            <FloatingContact scanning />
          </div>
        </>
      ) : (
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
          <FloatingContact key={pathname} />
        </div>
      )}
    </MotionConfig>
  );
}
