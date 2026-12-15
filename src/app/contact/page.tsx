"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_PROCESS, SITE_ASSETS } from "@/data/site-data";
import {
  AppearOnMount,
  FRAMER_TWEEN,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { FaqSection } from "@/components/sections/FaqSection";

const PROGRAM_OPTIONS = [
  "Mathematics",
  "Science",
  "English",
  "Coding",
  "Not sure yet",
];

const PROCESS_COLORS = [
  { bg: "#c9e0f2", border: "#5488b2", shadow: "4px 4px 0px 0px #5488b2" },
  { bg: "#d6e59a", border: "#a0af64", shadow: "4px 4px 0px 0px #a0af64" },
  { bg: "#f6d7e8", border: "#be8fa9", shadow: "4px 4px 0px 0px #be8fa9" },
  { bg: "#f9d8c0", border: "#ba9275", shadow: "4px 4px 0px 0px #ba9275" },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("Mathematics");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* 1. CONTACT HERO + FORM */}
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[150px] bg-[#f4f0e5]">
        <div className="bp-container">
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-[50px] lg:gap-[80px] xl:gap-[100px] items-start">
            {/* Left Info Column (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-[36px] md:gap-[48px]">
              <div className="flex flex-col gap-[20px] md:gap-[24px]">
                <AppearOnMount delay={0.2} y={30}>
                  <PillBadge
                    text="Replies within one working day"
                    bg="#f6d7e8"
                  />
                </AppearOnMount>

                <AppearOnMount delay={0.35} y={30}>
                  <h1 className="bp-h1 m-0 flex flex-wrap items-center gap-x-[14px] gap-y-1">
                    <span>Let&apos;s</span>
                    <span>find</span>
                    <span>the</span>
                    <span>right</span>
                    <HighlightWord>fit</HighlightWord>
                  </h1>
                </AppearOnMount>

                <AppearOnMount delay={0.45} y={30}>
                  <p
                    className="bp-body m-0 max-w-[460px]"
                    style={{ color: "#45564b" }}
                  >
                    Tell us a little about the learner and we&apos;ll come back
                    with a suggested program, level and a free first session
                    slot.
                  </p>
                </AppearOnMount>
              </div>

              {/* 3 Contact Detail Rows */}
              <AppearOnMount delay={0.55} y={30} className="flex flex-col gap-[20px]">
                {/* Email */}
                <div className="flex items-center gap-[16px]">
                  <div
                    className="w-[44px] h-[44px] md:w-[50px] md:h-[50px] rounded-[10px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "#c9e0f2",
                      borderColor: "#5488b2",
                      boxShadow: "3px 4px 0px 0px #5488b2",
                    }}
                  >
                    <img
                      src={SITE_ASSETS.contactEmailIcon}
                      alt=""
                      className="w-[22px] h-auto"
                    />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <p className="bp-body text-[14px] m-0 text-[#45564b]">Email</p>
                    <a
                      href="mailto:hello@yourbrand.com"
                      className="bp-label-display text-[#14261d] hover:text-[#e8722c] transition-colors"
                    >
                      hello@yourbrand.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-center gap-[16px]">
                  <div
                    className="w-[44px] h-[44px] md:w-[50px] md:h-[50px] rounded-[10px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "#d6e59a",
                      borderColor: "#a0af64",
                      boxShadow: "3px 4px 0px 0px #a0af64",
                    }}
                  >
                    <img
                      src={SITE_ASSETS.contactHoursIcon}
                      alt=""
                      className="w-[22px] h-auto"
                    />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <p className="bp-body text-[14px] m-0 text-[#45564b]">Hours</p>
                    <div className="bp-label-display text-[#14261d]">
                      Mon–Sat, 9:00–19:00
                    </div>
                  </div>
                </div>

                {/* Where */}
                <div className="flex items-center gap-[16px]">
                  <div
                    className="w-[44px] h-[44px] md:w-[50px] md:h-[50px] rounded-[10px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "#f6d7e8",
                      borderColor: "#be8fa9",
                      boxShadow: "3px 4px 0px 0px #be8fa9",
                    }}
                  >
                    <img
                      src={SITE_ASSETS.contactWhereIcon}
                      alt=""
                      className="w-[22px] h-auto"
                    />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <p className="bp-body text-[14px] m-0 text-[#45564b]">Where</p>
                    <div className="bp-label-display text-[#14261d]">
                      In-center and live online
                    </div>
                  </div>
                </div>
              </AppearOnMount>
            </div>

            {/* Right Sky-Blue Form Card (4 cols) */}
            <AppearOnMount
              delay={0.35}
              y={30}
              className="lg:col-span-4 rounded-[20px] p-[20px] md:p-[40px]"
              style={{ backgroundColor: "#c9e0f2" }}
            >
              <div className="flex flex-col gap-[24px] md:gap-[30px]">
                <h2 className="bp-card-title-lg text-[#14261d] m-0">
                  Book the free session
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={FRAMER_TWEEN}
                    className="rounded-[16px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.15)] p-[24px] md:p-[30px] flex flex-col gap-[16px]"
                  >
                    <PillBadge text="Request received" bg="#d6e59a" />
                    <h3 className="bp-card-title text-[#14261d] m-0">
                      Thanks, {name}! We&apos;ll reply within one working day.
                    </h3>
                    <p className="bp-body m-0 text-[#45564b]">
                      We&apos;ve logged your interest in{" "}
                      <strong className="text-[#14261d]">{selectedProgram}</strong>{" "}
                      and will email available intro slots to{" "}
                      <strong className="text-[#14261d]">{email}</strong>.
                    </p>
                    <div>
                      <TactileButton
                        onClick={() => {
                          setSubmitted(false);
                          setName("");
                          setEmail("");
                          setMessage("");
                        }}
                        variant="white"
                      >
                        Send another request
                      </TactileButton>
                    </div>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-[24px]"
                  >
                    {/* Name + Email 2-col row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                      <label className="flex flex-col gap-[8px]">
                        <span className="bp-body-medium text-[#45564b]">
                          Your name*
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.12)] px-[16px] py-[13px] bp-body text-[#14261d] placeholder:text-[#45564b]/60 focus:outline-none focus:border-[#14261d] transition-colors"
                        />
                      </label>

                      <label className="flex flex-col gap-[8px]">
                        <span className="bp-body-medium text-[#45564b]">
                          Email address*
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="hello@yourbrand.com"
                          className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.12)] px-[16px] py-[13px] bp-body text-[#14261d] placeholder:text-[#45564b]/60 focus:outline-none focus:border-[#14261d] transition-colors"
                        />
                      </label>
                    </div>

                    {/* Program Radio Chips */}
                    <div className="flex flex-col gap-[10px]">
                      <span className="bp-body-medium text-[#14261d]">
                        Program*
                      </span>
                      <div className="flex flex-wrap gap-[12px]">
                        {PROGRAM_OPTIONS.map((prog) => {
                          const checked = selectedProgram === prog;
                          return (
                            <label
                              key={prog}
                              className={`inline-flex items-center gap-[10px] rounded-[10px] px-[14px] py-[10px] border cursor-pointer transition-colors ${
                                checked
                                  ? "bg-white border-[#14261d]"
                                  : "bg-[#f4f0e5] border-[rgba(20,38,29,0.1)] hover:border-[#14261d]/40"
                              }`}
                            >
                              <input
                                type="radio"
                                name="Project Type"
                                value={prog}
                                checked={checked}
                                onChange={() => setSelectedProgram(prog)}
                                className="sr-only"
                              />
                              <span
                                className={`w-[16px] h-[16px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                  checked
                                    ? "border-[#14261d] bg-[#14261d]"
                                    : "border-[#14261d]/40 bg-[#f4f0e5]"
                                }`}
                              >
                                {checked && (
                                  <span className="w-[6px] h-[6px] rounded-full bg-white" />
                                )}
                              </span>
                              <span className="bp-body text-[#14261d] text-[15px]">
                                {prog}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Message Textarea */}
                    <label className="flex flex-col gap-[8px]">
                      <span className="bp-body-medium text-[#45564b]">
                        Tell us about the learner
                      </span>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Age or level, what's going well, what's tricky…"
                        className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.12)] px-[16px] py-[14px] bp-body text-[#14261d] placeholder:text-[#45564b]/60 focus:outline-none focus:border-[#14261d] transition-colors resize-y"
                      />
                    </label>

                    {/* Submit Button + Sub-note */}
                    <div className="flex flex-col gap-[12px] pt-[4px]">
                      <TactileButton type="submit" variant="primary" fullWidth>
                        Send request
                      </TactileButton>
                      <p
                        className="bp-body text-center text-[14px] m-0"
                        style={{ color: "#45564b" }}
                      >
                        No commitment, the first session is free either way.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </AppearOnMount>
          </div>
        </div>
      </section>

      {/* 2. PROCESS SECTION (WARM STONE) */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[150px]"
        style={{ backgroundColor: "#eae4d3" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll
            delay={0.2}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]"
          >
            <div className="flex flex-col gap-[14px]">
              <PillBadge text="No surprises" bg="#f6d7e8" />
              <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                <span>What</span>
                <span>happens</span>
                <span>after</span>
                <span>you</span>
                <HighlightWord>send it</HighlightWord>
              </h2>
            </div>

            <p
              className="bp-body m-0 max-w-[440px] lg:text-right"
              style={{ color: "#45564b" }}
            >
              Every learner is different. In the free first session we find the
              right starting point then move at a pace that fits.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[30px]">
            {CONTACT_PROCESS.map((item, idx) => {
              const badge = PROCESS_COLORS[idx];
              return (
                <RevealOnScroll key={item.step} delay={0.3 + idx * 0.1}>
                  <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[20px] md:p-[30px] flex items-start gap-[20px] md:gap-[30px] h-full">
                    <div
                      className="w-[40px] md:w-[48px] aspect-square rounded-[10px] border flex items-center justify-center shrink-0 bp-body text-[#14261d]"
                      style={{
                        backgroundColor: badge.bg,
                        borderColor: badge.border,
                        boxShadow: badge.shadow,
                      }}
                    >
                      {item.step}
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <div className="flex flex-wrap items-baseline gap-x-[6px]">
                        <h3 className="bp-card-title text-[#14261d] m-0">
                          {item.title}
                        </h3>
                        <span className="bp-body italic text-[#45564b]">
                          {item.suffix}
                        </span>
                      </div>
                      <p className="bp-body m-0" style={{ color: "#45564b" }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FAQs */}
      <FaqSection />
    </>
  );
}
