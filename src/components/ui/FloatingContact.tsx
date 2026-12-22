"use client";

import Link from "next/link";
import { ChevronUp, ClipboardList, MessageCircle, Phone } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-data";

const optionClass = "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-secondary";

export function FloatingContact({ scanning = false }: { scanning?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const widget = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const isOpen = hovered || expanded;

  function close() {
    setHovered(false);
    setExpanded(false);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !widget.current?.contains(event.target)) close();
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (widget.current?.contains(document.activeElement)) trigger.current?.focus();
      close();
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={widget}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(max(1rem,env(safe-area-inset-bottom))+30px)] z-50 md:right-6 md:bottom-[54px]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => {
        if (!widget.current?.contains(document.activeElement)) setHovered(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => {
          if (expanded) close();
          else setExpanded(true);
        }}
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 bg-secondary px-4 py-2 font-semibold text-white shadow-[0_4px_0_var(--bp-secondary-hover)] transition-colors hover:bg-(--bp-secondary-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
      >
        <MessageCircle size={18} aria-hidden="true" />
        Let’s talk
        <ChevronUp size={15} aria-hidden="true" className={isOpen ? "rotate-180" : undefined} />
      </button>

      <div id={panelId} hidden={!isOpen} className="absolute right-0 bottom-full w-60 max-w-[calc(100vw-2rem)] pb-3">
        <div className="grid gap-1 rounded-2xl border border-secondary/25 bg-white p-2 shadow-lg">
          <Link
            href={scanning ? "/contact?type=scanning#enquiry" : "/contact#enquiry"}
            onClick={close}
            className={`${optionClass} bg-secondary-soft text-secondary`}
          >
            <ClipboardList size={19} aria-hidden="true" /> Contact form
          </Link>
          <a href={SITE_CONFIG.phoneHref} onClick={close} className={optionClass}>
            <Phone size={19} aria-hidden="true" /> Call us
          </a>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" onClick={close} className={optionClass}>
            <MessageCircle size={19} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
