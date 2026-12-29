"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { SITE_CONFIG, STEM_KITS, type StemKitItem } from "@/data/site-data";
import { TactileButton } from "../ui/TactileButton";

const field = "min-h-12 w-full rounded-xl border border-secondary/20 bg-white px-4 text-base font-normal focus-visible:outline-2 focus-visible:outline-secondary";

export function StemKitEnquiryDialog({
  initialKit,
  onClose,
}: {
  initialKit: StemKitItem["id"] | "all";
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const leadId = useRef<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "received" | "error" | "unavailable">("idle");
  const sending = status === "sending";

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      leadId.current ??= crypto.randomUUID();
      const response = await fetch("/api/stem-kits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: leadId.current,
          kitId: data.get("kitId"),
          parentName: data.get("parentName"),
          phone: data.get("phone"),
          page: window.location.pathname,
        }),
      });
      if (response.status === 503) {
        setStatus("unavailable");
        return;
      }
      setStatus(response.ok ? "received" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      id="stem-kit-enquiry"
      ref={dialog}
      onClose={onClose}
      aria-labelledby="kit-enquiry-title"
      className="fixed inset-0 m-auto mb-0 max-h-[92dvh] w-full max-w-full sm:max-w-lg overflow-y-auto overscroll-contain rounded-t-[28px] bg-(--bp-cream) p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-(--bp-forest) shadow-xl backdrop:bg-black/45 sm:mb-auto sm:rounded-[28px] sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="kit-enquiry-title" className="bp-card-title-lg">STEM kit enquiry</h2>
        <button
          type="button"
          aria-label="Close enquiry"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-secondary hover:bg-secondary-soft focus-visible:outline-2"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {status === "received" ? (
        <div role="status" className="mt-5">
          <Check className="mb-3 text-secondary" size={32} aria-hidden="true" />
          <h3 className="bp-card-title-lg">Enquiry received</h3>
          <p className="bp-body mt-2 mb-6">Our team will call you about pricing and availability.</p>
          <TactileButton fullWidth onClick={() => dialog.current?.close()}>Done</TactileButton>
        </div>
      ) : (
        <form
          method="post"
          onSubmit={submit}
          onChange={() => {
            leadId.current = null;
            setStatus("idle");
          }}
        >
          <p className="bp-body mt-2 mb-5">Leave your details for a call about kit prices and availability.</p>
          <fieldset disabled={sending} className="grid gap-4 text-base font-semibold">
            <label className="grid gap-1.5">
              STEM kit
              <select className={field} name="kitId" defaultValue={initialKit}>
                <option value="all">All STEM kits</option>
                {STEM_KITS.map((kit) => (
                  <option key={kit.id} value={kit.id}>{kit.title}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5">
              Parent or guardian name
              <input className={field} name="parentName" autoComplete="name" maxLength={100} pattern={".*\\S.*"} required />
            </label>
            <label className="grid gap-1.5">
              Phone number
              <input
                className={field}
                type="tel"
                autoComplete="tel"
                name="phone"
                placeholder="Enter phone number"
                pattern={"\\+?(?:[0-9][ ]?){10,15}"}
                title="Enter 10 to 15 digits, with an optional country code."
                maxLength={30}
                required
              />
            </label>
          </fieldset>
          <p className="my-4 text-sm text-(--bp-sage-muted)">
            We’ll use your details to follow up on this enquiry.{" "}
            <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link>
          </p>
          {(status === "error" || status === "unavailable") && (
            <p role="alert" className="mb-4 rounded-xl bg-secondary-soft p-3 text-sm">
              {status === "unavailable" ? "Online enquiries are temporarily unavailable." : "We couldn’t confirm your enquiry. Try again or call us."}{" "}
              <a href={SITE_CONFIG.phoneHref} className="font-bold text-secondary underline">{SITE_CONFIG.phoneDisplay}</a>
            </p>
          )}
          <TactileButton type="submit" fullWidth disabled={sending}>
            {sending ? "Sending…" : "Submit Enquiry"}
          </TactileButton>
        </form>
      )}
    </dialog>
  );
}
