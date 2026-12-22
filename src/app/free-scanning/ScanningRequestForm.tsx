"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-data";

const fieldClass = "min-h-12 w-full rounded-xl border border-secondary/25 bg-white px-4 py-2 text-base focus-visible:outline-2 focus-visible:outline-secondary";
const requestMessage = "Hi Future+ Foundery! I'd like to request a free Future+ Scanning session.";

export function ScanningRequestForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const details = new FormData(event.currentTarget);
    const campaign = new URLSearchParams(window.location.search);
    const attribution = ["utm_source", "utm_medium", "utm_campaign"]
      .map((key) => (campaign.get(key) ?? "").replace(/[^\w .-]/g, "").trim().slice(0, 80))
      .filter(Boolean)
      .join(" / ");

    const message = [
      requestMessage,
      "",
      `Parent / guardian: ${String(details.get("parentName")).trim()}`,
      `WhatsApp number: ${String(details.get("phone")).trim()}`,
      `Child's current class: ${details.get("grade")}`,
      `Source: Free Scanning landing page${attribution ? ` (${attribution})` : ""}`,
    ].join("\n");

    window.location.assign(buildWhatsAppUrl(message));
  }

  return (
    <>
      <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="grid gap-1.5 text-sm font-semibold">
          Parent or guardian name
          <input
            className={fieldClass}
            name="parentName"
            autoComplete="name"
            maxLength={100}
            pattern={".*\\S.*"}
            required
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-semibold">
            WhatsApp number
            <input
              className={fieldClass}
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+91"
              pattern={"\\+?(?:[0-9][ ]?){10,15}"}
              title="Enter 10 to 15 digits, with an optional country code."
              maxLength={30}
              required
            />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Child’s current class
            <select className={fieldClass} name="grade" defaultValue="" required>
              <option value="" disabled>Select a class</option>
              {[5, 6, 7, 8, 9, 10].map((grade) => (
                <option key={grade} value={grade}>Class {grade}</option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold text-white transition-colors hover:bg-(--bp-secondary-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
          Continue to WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <p className="text-sm leading-relaxed text-(--bp-sage-muted)">
          Tap Send in WhatsApp to submit your request. Our team will reply there to arrange your session. <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link>
        </p>
      </form>
      <noscript>
        <a className="mt-3 inline-block font-semibold text-secondary underline" href={buildWhatsAppUrl(requestMessage)}>
          Request your session directly on WhatsApp
        </a>
      </noscript>
    </>
  );
}
