"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ScanningRequestForm } from "./ScanningRequestForm";
import { GUIDANCE_CLASS_RANGE, GUIDANCE_PROGRAMME } from "./guidance";

const RequestContext = createContext<((placement: string) => void) | null>(null);

export function ScanningRequestButton({
  placement,
  className,
  children,
  ariaLabel,
  tabIndex,
}: {
  placement: string;
  className: string;
  children?: ReactNode;
  ariaLabel?: string;
  tabIndex?: number;
}) {
  const openRequest = useContext(RequestContext);
  if (!openRequest) throw new Error("Scanning request buttons require ScanningRequestProvider");

  return (
    <button type="button" aria-haspopup="dialog" aria-controls="scanning-request-dialog" aria-label={ariaLabel} tabIndex={tabIndex} data-cta-placement={placement} className={className} onClick={() => openRequest(placement)}>
      {children ?? <>Enquire now <ArrowUpRight size={17} aria-hidden="true" /></>}
    </button>
  );
}

export function ScanningRequestProvider({ children, buttonClassName }: { children: ReactNode; buttonClassName: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [placement, setPlacement] = useState("header");

  function openRequest(nextPlacement: string) {
    setPlacement(nextPlacement);
    dialogRef.current?.showModal();
  }

  return (
    <RequestContext.Provider value={openRequest}>
      {children}
      <div className="fixed inset-x-0 bottom-0 z-40 rounded-t-2xl border-t border-secondary/15 bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(43,25,64,0.10)] min-[900px]:hidden">
        <div className="mx-auto max-w-md">
          <p className="mb-2 text-center text-base text-[#493e55]"><strong>{GUIDANCE_PROGRAMME}</strong> · {GUIDANCE_CLASS_RANGE}</p>
          <ScanningRequestButton placement="mobile-fixed" className={buttonClassName}>Enquire now <ArrowUpRight size={18} aria-hidden="true" /></ScanningRequestButton>
        </div>
      </div>

      <dialog
        id="scanning-request-dialog"
        ref={dialogRef}
        aria-labelledby="scanning-request-title"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-[24px] border border-secondary/20 bg-white p-5 text-[#252231] shadow-xl backdrop:bg-black/50 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-note font-bold text-secondary uppercase">{GUIDANCE_PROGRAMME}</p>
            <h2 id="scanning-request-title" className="m-0 text-[22px] leading-tight font-bold tracking-tight">Enquire about Future+ Foundery</h2>
            <p className="mt-2 text-base leading-relaxed text-[#625c6d]">Tell us your child’s class and how we can contact you. Our team will help arrange a personal guidance session.</p>
          </div>
          <button
            type="button"
            aria-label="Close request form"
            className="grid size-10 shrink-0 place-items-center rounded-full text-secondary hover:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <ScanningRequestForm placement={placement} />
      </dialog>
    </RequestContext.Provider>
  );
}
