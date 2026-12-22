"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-data";
import { GUIDANCE_GRADES } from "./guidance";

const fieldClass = "min-h-11 w-full rounded-lg border border-[#ded9e6] bg-white px-3.5 py-2 text-base placeholder:text-[#938b9c] focus-visible:outline-2 focus-visible:outline-secondary";
const requestMessage = "Hi Future+ Foundery! I'd like to enquire about the Early Career Discovery Programme for my child.";

export function ScanningRequestForm({ placement }: { placement: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "received" | "error" | "unavailable">("idle");
  const [fallbackUrl, setFallbackUrl] = useState("");
  const submission = useRef<{ fingerprint: string; id: string; placement: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const details = new FormData(event.currentTarget);
    if (status === "sending" || status === "received") return;

    const campaign = new URLSearchParams(window.location.search);
    const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term"];
    const attribution = Object.fromEntries(campaignKeys.map((key) => [key, campaign.get(key)]));
    const campaignLabel = Object.values(attribution)
      .filter((value): value is string => Boolean(value))
      .map((value) => value.replace(/[^\w .-]/g, "").trim().slice(0, 80))
      .filter(Boolean)
      .join(" / ");
    const parentName = String(details.get("parentName")).trim();
    const phone = String(details.get("phone")).trim();
    const grade = String(details.get("grade"));
    const fingerprint = JSON.stringify({ parentName, phone, grade, attribution });
    if (submission.current?.fingerprint !== fingerprint) {
      submission.current = { fingerprint, id: crypto.randomUUID(), placement };
    }
    const { id, placement: ctaPlacement } = submission.current;
    const message = [
      requestMessage,
      "",
      `Parent / guardian: ${parentName}`,
      `Phone number: ${phone}`,
      `Child's current class: ${grade}`,
      `Source: Future+ Foundery Early Career Discovery landing page${campaignLabel ? ` (${campaignLabel})` : ""}`,
    ].join("\n");
    setFallbackUrl(buildWhatsAppUrl(message));
    setStatus("sending");

    try {
      const response = await fetch("/api/free-scanning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId: id, parentName, phone, grade, attribution, ctaPlacement }),
      });
      if (response.status === 503) {
        setStatus("unavailable");
        return;
      }
      if (!response.ok) throw new Error("Lead delivery failed");
    } catch {
      setStatus("error");
      return;
    }

    setStatus("received");
    const track = (window as Window & { fbq?: (command: string, event: string) => void }).fbq;
    track?.("track", "Lead");
  }

  if (status === "received") {
    return (
      <p role="status" className="rounded-xl bg-secondary-soft p-4 text-secondary">
        <strong>Enquiry received.</strong> Our team will contact you to arrange your guidance session.
      </p>
    );
  }

  return (
    <>
      <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-3">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Choose your child’s class</legend>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {GUIDANCE_GRADES.map((grade) => (
              <label key={grade} className="relative cursor-pointer">
                <input type="radio" name="grade" value={grade} aria-label={`Class ${grade}`} required className="peer sr-only" />
                <span aria-hidden="true" className="flex min-h-10 items-center justify-center rounded-lg border border-[#ded9e6] text-sm font-semibold text-[#493e55] transition-colors hover:border-secondary peer-checked:border-secondary peer-checked:bg-secondary-soft peer-checked:text-secondary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary">{grade}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1.5 text-sm font-semibold">
          Parent or guardian name
          <input
            className={fieldClass}
            name="parentName"
            autoComplete="name"
            placeholder="Enter your name"
            maxLength={100}
            pattern={".*\\S.*"}
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Phone number
          <input
            className={fieldClass}
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+91  Enter phone number"
            pattern={"\\+?(?:[0-9][ ]?){10,15}"}
            title="Enter 10 to 15 digits, with an optional country code."
            maxLength={30}
            required
          />
        </label>
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#6933a5] to-[#5551a9] px-5 py-3 font-bold text-white transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary disabled:opacity-60">
          {status === "sending" ? "Sending enquiry…" : "Submit enquiry"}
          {status !== "sending" && <ArrowUpRight size={18} aria-hidden="true" />}
        </button>
        {(status === "error" || status === "unavailable") && (
          <div role="alert" className="rounded-lg bg-secondary-soft p-3 text-sm leading-relaxed text-[#493e55]">
            <p>{status === "unavailable" ? "The online enquiry form is temporarily unavailable." : "We couldn’t confirm your enquiry. Please try again."}</p>
            <a href={fallbackUrl} className="mt-2 inline-flex items-center gap-1 font-semibold text-secondary underline">Send your enquiry on WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        )}
        <p className="text-sm leading-relaxed text-(--bp-sage-muted)">
          We’ll use your details to get in touch about your session.{" "}
          <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link>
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
