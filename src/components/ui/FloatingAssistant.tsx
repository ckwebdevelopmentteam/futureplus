"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { COURSES, buildWhatsAppUrl } from "@/data/site-data";
import { assistantReply, type AssistantLanguage, type AssistantTopic } from "@/lib/assistant";
import styles from "./FloatingAssistant.module.css";

const PROMPTS: { topic: AssistantTopic; en: string; ml: string }[] = [
  { topic: "courses", en: "Find a course", ml: "കോഴ്സ് കണ്ടെത്തുക" },
  { topic: "guidance", en: "Free guidance", ml: "സൗജന്യ ഗൈഡൻസ്" },
  { topic: "fees", en: "Fees and batches", ml: "ഫീസും ബാച്ചുകളും" },
  { topic: "schools", en: "School partnerships", ml: "സ്കൂൾ പങ്കാളിത്തം" },
];

type Exchange = { question: string; reply?: ReturnType<typeof assistantReply> };

export function FloatingAssistant() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<AssistantLanguage>("en");
  const [question, setQuestion] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [pending, setPending] = useState(false);
  const ml = language === "ml";
  const course = pathname.startsWith("/courses/") ? COURSES.find(({ slug }) => pathname === `/courses/${slug}`) : undefined;
  const whatsapp = buildWhatsAppUrl(
    course ? `Hi Future+ Foundery! I’d like to enquire about ${course.title}.`
      : pathname === "/schools" || pathname === "/integrated" ? "Hi Future+ Foundery! I’d like to discuss a school partnership."
      : undefined,
  );

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [exchanges]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = question.trim();
    if (!value || pending) return;
    setQuestion("");
    setPending(true);
    setExchanges((items) => [...items, { question: value }]);
    let reply = assistantReply(undefined, language);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: value, language }),
        signal: AbortSignal.timeout(9000),
      });
      if (response.ok) reply = await response.json();
    } catch {
      // Keep the team handoff available when the network is offline.
    }
    setExchanges((items) => [...items.slice(0, -1), { question: value, reply }]);
    setPending(false);
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls="futureplus-assistant"
        onClick={() => dialog.current?.showModal()}
        className="fixed right-4 bottom-[4.8rem] z-50 inline-flex min-h-12 items-center gap-2 rounded-full border border-[#14261d] bg-[#1b3428] px-4 text-sm font-bold text-white shadow-[0px_4px_0px_0px_#14261d] hover:bg-[#14261d] md:right-6 md:bottom-[5.6rem]"
      >
        <MessageCircle size={20} aria-hidden="true" /> Ask Future+
      </button>

      <dialog id="futureplus-assistant" ref={dialog} aria-labelledby="assistant-title" className={styles.dialog}>
        <div className="flex min-h-0 flex-col overflow-hidden">
          <header className="flex items-start justify-between gap-3 bg-[#14261d] px-5 py-4 text-white">
            <div>
              <h2 id="assistant-title" className="m-0 font-display text-xl font-bold">Ask Future+</h2>
              <div className="mt-2 flex gap-2" aria-label="Answer language">
                <button type="button" lang="en" aria-pressed={!ml} className={styles.language} onClick={() => setLanguage("en")}>English</button>
                <button type="button" lang="ml" aria-pressed={ml} className={styles.language} onClick={() => setLanguage("ml")}>മലയാളം</button>
              </div>
            </div>
            <button type="button" aria-label="Close assistant" className="grid size-10 place-items-center rounded-full hover:bg-white/15"
              onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </header>
          <div ref={history} className={`${styles.history} grid content-start gap-4 overflow-y-auto p-4`} lang={language}>
            <p className="m-0 text-sm">{ml ? "കോഴ്സുകൾ, സൗജന്യ ഗൈഡൻസ്, സ്കൂൾ പങ്കാളിത്തം എന്നിവയെക്കുറിച്ച് ചോദിക്കാം." : "Ask about courses, free guidance or school partnerships."}</p>
            <div className="flex flex-wrap gap-2">
              {PROMPTS.map((prompt) => (
                <button key={prompt.topic} type="button" disabled={pending}
                  className="rounded-full border border-[#14261d]/20 bg-white px-3 py-2 text-sm font-semibold text-[#1b3428] hover:border-[#497e64] disabled:opacity-60"
                  onClick={() => setExchanges((items) => [...items, { question: prompt[language], reply: assistantReply(prompt.topic, language) }])}>
                  {prompt[language]}
                </button>
              ))}
            </div>
            <div role="log" aria-label={ml ? "സംഭാഷണം" : "Conversation"} className="grid gap-3">
              {exchanges.map(({ question: message, reply }, index) => (
                <div key={index} className="grid gap-2">
                  <p className="m-0 max-w-[90%] justify-self-end rounded-2xl bg-[#e6f0ea] px-3 py-2 text-sm break-words">{message}</p>
                  <div className="max-w-[96%] rounded-2xl bg-white px-3 py-2 text-sm">
                    {reply?.text ?? (ml ? "ഉത്തരം തയ്യാറാക്കുന്നു…" : "Finding an answer…")}
                    {reply?.href && <Link href={reply.href} onClick={() => dialog.current?.close()} className="mt-2 block font-semibold text-[#1b3428] underline underline-offset-4">{reply.label}</Link>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={send} className="border-t border-[#14261d]/10 bg-white px-4 py-3" lang={language}>
            <div className="flex gap-2">
              <input value={question} onChange={(event) => setQuestion(event.target.value)} name="question" maxLength={250}
                aria-label={ml ? "നിങ്ങളുടെ ചോദ്യം" : "Your question"} placeholder={ml ? "ഒരു ചോദ്യം ചോദിക്കൂ" : "Type a question"}
                className="min-w-0 flex-1 rounded-xl border border-[#14261d]/25 px-3 py-2 text-base" />
              <button type="submit" aria-label={ml ? "ചോദ്യം അയക്കുക" : "Send question"} disabled={pending || !question.trim()}
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#1b3428] text-white disabled:opacity-50">
                <Send size={17} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 mb-0 text-xs text-[#45564b]">
              {ml ? "ചോദ്യത്തിൽ വ്യക്തിഗത വിവരങ്ങൾ ചേർക്കരുത്." : "Please leave personal details out of the chat."}
            </p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#1b3428] underline underline-offset-4">
              {ml ? "വാട്ട്‌സ്ആപ്പിൽ ബന്ധപ്പെടുക" : "Talk to our team on WhatsApp"} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </form>
        </div>
      </dialog>
    </>
  );
}
