"use client";

import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-data";
import { ScanningRequestForm } from "./ScanningRequestForm";

export function MobileScanningRequest({
  onlineRequests,
  buttonClassName,
}: {
  onlineRequests: boolean;
  buttonClassName: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="lg:hidden">
      <div className="fixed inset-x-0 bottom-0 z-40 rounded-t-[20px] border-t border-secondary/15 bg-white px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-center shadow-[0_-6px_24px_rgba(20,38,29,0.12)]">
        <div className="mx-auto max-w-md">
          <p className="mb-2 text-sm text-(--bp-forest)">
            <strong>Free guidance session</strong> · {SITE_CONFIG.foundationClassRange}
          </p>
          <button type="button" aria-haspopup="dialog" className={buttonClassName} onClick={() => dialogRef.current?.showModal()}>
            Request a free session <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-scanning-title"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-[24px] border border-secondary/20 bg-white p-5 text-(--bp-forest) shadow-xl backdrop:bg-black/50"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 id="mobile-scanning-title" className="bp-card-title-lg m-0">Request a free session</h2>
          <button
            type="button"
            aria-label="Close request form"
            className="grid size-11 shrink-0 place-items-center rounded-full text-secondary hover:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <ScanningRequestForm onlineRequests={onlineRequests} />
      </dialog>
    </div>
  );
}
