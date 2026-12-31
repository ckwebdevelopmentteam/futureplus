"use client";

import { FormEvent, useEffect, useState } from "react";
import { GUIDANCE_GRADES } from "@/data/guidance";
import { motion } from "framer-motion";
import {
  buildWhatsAppUrl,
  CONTACT_STEPS,
  COURSES,
  OFFICES,
  SITE_ASSETS,
  SITE_CONFIG,
} from "@/data/site-data";
import {
  AppearOnMount,
  FRAMER_TWEEN,
  RevealOnScroll,
} from "@/components/motion/MotionPrimitives";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { SchoolEnquiryForm } from "@/components/sections/SchoolEnquiryForm";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { PillBadge } from "@/components/ui/PillBadge";
import { TactileButton } from "@/components/ui/TactileButton";

type EnquiryTab = "parent" | "school" | "general";

const CLASS_OPTIONS = GUIDANCE_GRADES.map((grade) => `Class ${grade}`);

const GENERAL_TYPES = [
  "Future+ Scanning (free session)",
  "Parent",
  "School",
  "Other",
];

const PROCESS_COLORS = [
  { bg: "#bcd7ec", border: "#5488b2", shadow: "4px 4px 0px 0px #5488b2" },
  { bg: "#cddd8b", border: "#a0af64", shadow: "4px 4px 0px 0px #a0af64" },
  { bg: "#f0c9df", border: "#be8fa9", shadow: "4px 4px 0px 0px #be8fa9" },
  { bg: "#f5ccb0", border: "#ba9275", shadow: "4px 4px 0px 0px #ba9275" },
];

function ContactFormsArea() {
  const [activeTab, setActiveTab] = useState<EnquiryTab>("parent");

  // Parent Enquiry state
  const [studentName, setStudentName] = useState("");
  const [parentMobile, setParentMobile] = useState("");
  const [currentClass, setCurrentClass] = useState("Class 8");
  const [schoolName, setSchoolName] = useState("");
  const [wantsGuidance, setWantsGuidance] = useState(false);
  const [hasOtherInterest, setHasOtherInterest] = useState(false);
  const [otherInterest, setOtherInterest] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [parentSubmitted, setParentSubmitted] = useState(false);

  // General / Scanning state
  const [genName, setGenName] = useState("");
  const [genMobile, setGenMobile] = useState("");
  const [genType, setGenType] = useState("Future+ Scanning (free session)");
  const [genMessage, setGenMessage] = useState("");
  const [genSubmitted, setGenSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get("type");
    const courseParam = params.get("course");

    if (typeParam === "school") {
      setActiveTab("school");
    } else if (typeParam === "scanning") {
      setActiveTab("general");
      setGenType("Future+ Scanning (free session)");
      if (courseParam) {
        setGenMessage(`Interested in Future+ Scanning regarding ${courseParam}.`);
      }
    } else if (typeParam === "parent") {
      setActiveTab("parent");
    }

    if (courseParam) {
      setSelectedCourses((prev) =>
        prev.includes(courseParam) ? prev : [...prev, courseParam]
      );
    }
  }, []);

  const toggleCourse = (title: string) => {
    setSelectedCourses((prev) =>
      prev.includes(title) ? prev.filter((c) => c !== title) : [...prev, title]
    );
  };

  const handleParentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !parentMobile.trim()) return;
    setParentSubmitted(true);
  };

  const handleGeneralSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!genName.trim() || !genMobile.trim()) return;
    setGenSubmitted(true);
  };

  const courseNames = selectedCourses.map(
    (title) => COURSES.find((course) => course.title === title)?.shortName ?? title
  );
  const parentWaText = [
    "Hi Future+ Foundery! Parent Enrolment / Enquiry:",
    `• Student Name: ${studentName}`,
    `• Mobile: ${parentMobile}`,
    `• Current Class: ${currentClass}`,
    schoolName.trim() && `• School: ${schoolName.trim()}`,
    wantsGuidance && "• Please help me discover my child’s interests.",
    hasOtherInterest && (otherInterest.trim()
      ? `• Other interest: ${otherInterest.trim()}`
      : "• My child is interested in something outside the course list."),
    courseNames.length > 0 && `• Courses of interest: ${courseNames.join(", ")}`,
  ].filter(Boolean).join("\n");

  const generalWaText = `Hi Future+ Foundery! ${genType}:
• Name: ${genName}
• Mobile: ${genMobile}${genMessage ? `\n• Message: ${genMessage}` : ""}`;

  return (
    <div id="enquiry" className="flex scroll-mt-5 flex-col gap-[20px]">
      {/* 3 Tab Buttons */}
      <div
        role="tablist"
        aria-label="Enquiry form type"
        className="flex flex-wrap gap-[10px]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "parent"}
          onClick={() => setActiveTab("parent")}
          className={`rounded-full px-[20px] py-[11px] border bp-body-medium cursor-pointer transition-colors ${
            activeTab === "parent"
              ? "bg-secondary text-white border-secondary"
              : "bg-white text-[#14261d] border-[rgba(20,38,29,0.2)] hover:border-[#14261d]"
          }`}
        >
          Enrol Your Child (Parent)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "school"}
          onClick={() => setActiveTab("school")}
          className={`rounded-full px-[20px] py-[11px] border bp-body-medium cursor-pointer transition-colors ${
            activeTab === "school"
              ? "bg-secondary text-white border-secondary"
              : "bg-white text-[#14261d] border-[rgba(20,38,29,0.2)] hover:border-[#14261d]"
          }`}
        >
          School partnership
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "general"}
          onClick={() => setActiveTab("general")}
          className={`rounded-full px-[20px] py-[11px] border bp-body-medium cursor-pointer transition-colors ${
            activeTab === "general"
              ? "bg-secondary text-white border-secondary"
              : "bg-white text-[#14261d] border-[rgba(20,38,29,0.2)] hover:border-[#14261d]"
          }`}
        >
          Free Future+ Scanning / General
        </button>
      </div>

      {/* Tab Panel 1: PARENT ENQUIRY */}
      {activeTab === "parent" && (
        <div
          className="rounded-[24px] p-[22px] md:p-[40px] border border-[rgba(20,38,29,0.16)]"
          style={{ backgroundColor: "#bcd7ec" }}
        >
          <div className="flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[6px]">
              <PillBadge text="Parent Enquiry" bg="#ffffff" />
              <h2 className="bp-card-title-lg text-[#14261d] m-0">
                Enquire for Your Child
              </h2>
              <p className="bp-body m-0">
                Foundation courses are designed for {SITE_CONFIG.foundationClassRange}.
              </p>
            </div>

            {parentSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={FRAMER_TWEEN}
                className="rounded-[18px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.15)] p-[24px] md:p-[30px] flex flex-col gap-[16px]"
              >
                <PillBadge text="Details ready" bg="#cddd8b" />
                <h3 className="bp-card-title text-[#14261d] m-0">
                  Thank you! Your enquiry for {studentName} ({currentClass}) is
                  ready.
                </h3>
                <p className="bp-body text-[#45564b] m-0">
                  Tap below to send your child&apos;s enquiry straight to our
                  counselling desk on WhatsApp ({SITE_CONFIG.phoneDisplay}) for
                  the fastest response.
                </p>
                <div className="flex flex-wrap gap-[12px]">
                  <a
                    href={buildWhatsAppUrl(parentWaText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[#14261d] bg-[#25D366] px-[24px] py-[12px] bp-body-medium text-[#14261d] shadow-[0px_4px_0px_0px_#14261d]"
                  >
                    Send on WhatsApp Now →
                  </a>
                  <TactileButton
                    variant="white"
                    onClick={() => setParentSubmitted(false)}
                  >
                    Edit Details
                  </TactileButton>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleParentSubmit}
                className="flex flex-col gap-[20px]"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                  <label className="flex flex-col gap-[6px]">
                    <span className="bp-body-medium text-[#14261d]">
                      Student name*
                    </span>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter student name"
                      className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                    />
                  </label>

                  <label className="flex flex-col gap-[6px]">
                    <span className="bp-body-medium text-[#14261d]">
                      Mobile number*
                    </span>
                    <input
                      type="tel"
                      required
                      value={parentMobile}
                      onChange={(e) => setParentMobile(e.target.value)}
                      placeholder="+91"
                      className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                    />
                  </label>

                  <label className="flex flex-col gap-[6px]">
                    <span className="bp-body-medium text-[#14261d]">
                      Current class*
                    </span>
                    <select
                      value={currentClass}
                      onChange={(e) => setCurrentClass(e.target.value)}
                      className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                    >
                      {CLASS_OPTIONS.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-[6px]">
                    <span className="bp-body-medium text-[#14261d]">
                      School name
                    </span>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="Enter school name"
                      className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                    />
                  </label>
                </div>

                <fieldset className="min-w-0 text-[#14261d]">
                  <legend className="bp-body-medium">
                    What would your child like to explore? <span className="text-note font-normal">(Optional)</span>
                  </legend>
                  <p className="mt-1 mb-3 text-note">
                    It’s okay if you’re still figuring this out.
                  </p>
                  <div className="grid gap-3 md:grid-cols-2">
                    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-secondary bg-secondary-soft p-4 has-checked:bg-secondary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary">
                      <input
                        type="checkbox"
                        checked={wantsGuidance}
                        onChange={(e) => setWantsGuidance(e.target.checked)}
                        className="mt-1 size-5 shrink-0 cursor-pointer accent-secondary"
                      />
                      <span className="flex flex-col gap-1">
                        <span className="font-semibold">Help me discover my child’s interests</span>
                        <span className="text-note">I’d like guidance on where to start.</span>
                      </span>
                    </label>
                    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-black/10 bg-(--bp-cream) p-4 hover:border-secondary has-checked:border-secondary has-checked:bg-secondary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary">
                      <input
                        type="checkbox"
                        checked={hasOtherInterest}
                        onChange={(e) => setHasOtherInterest(e.target.checked)}
                        className="mt-1 size-5 shrink-0 cursor-pointer accent-secondary"
                      />
                      <span className="flex flex-col gap-1">
                        <span className="font-semibold">My child has another interest</span>
                        <span className="text-note">Tell us what they enjoy outside these courses.</span>
                      </span>
                    </label>
                  </div>
                  {hasOtherInterest && (
                    <label className="mt-3 flex flex-col gap-1.5">
                      <span className="bp-body-medium">What do they enjoy?</span>
                      <input
                        type="text"
                        value={otherInterest}
                        onChange={(e) => setOtherInterest(e.target.value)}
                        maxLength={200}
                        placeholder="Drawing, animals, building things…"
                        className="w-full rounded-[10px] border border-black/15 bg-(--bp-cream) px-[14px] py-[12px] bp-body focus:outline-secondary"
                      />
                    </label>
                  )}
                  <p className="mt-5 mb-2 bp-body-medium">
                    Or choose any courses that look interesting
                  </p>
                  <div className="flex flex-wrap gap-[8px]">
                    {COURSES.map((c) => {
                      const active = selectedCourses.includes(c.title);
                      return (
                        <button
                          key={c.slug}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleCourse(c.title)}
                          className={`rounded-full px-[12px] py-[6px] border text-note font-medium cursor-pointer transition-colors ${
                            active
                              ? "bg-secondary text-white border-secondary"
                              : "bg-[#f4f0e5] text-[#14261d] border-[rgba(20,38,29,0.14)] hover:border-[#14261d]"
                          }`}
                        >
                          {active ? "✓ " : ""}
                          {c.shortName}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <TactileButton type="submit" variant="primary" fullWidth>
                  Submit Parent Enquiry
                </TactileButton>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Tab Panel 2: FREE FUTURE+ SCANNING / GENERAL CONTACT */}
      {activeTab === "general" && (
        <div
          className="rounded-[24px] p-[22px] md:p-[40px] border border-[#a0af64]"
          style={{ backgroundColor: "#cddd8b" }}
        >
          <div className="flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[6px]">
              <PillBadge text="100% FREE Future+ Scanning & General" bg="#ffffff" />
              <h2 className="bp-card-title-lg text-[#14261d] m-0">
                Book Free Future+ Scanning or Ask a Question
              </h2>
            </div>

            {genSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={FRAMER_TWEEN}
                className="rounded-[18px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.15)] p-[24px] md:p-[30px] flex flex-col gap-[16px]"
              >
                <PillBadge text="Session details ready" bg="#bcd7ec" />
                <h3 className="bp-card-title text-[#14261d] m-0">
                  Thank you, {genName}! We&apos;ve prepared your {genType} request.
                </h3>
                <div className="flex flex-wrap gap-[12px]">
                  <a
                    href={buildWhatsAppUrl(generalWaText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[#14261d] bg-[#25D366] px-[24px] py-[12px] bp-body-medium text-[#14261d] shadow-[0px_4px_0px_0px_#14261d]"
                  >
                    Confirm on WhatsApp ({SITE_CONFIG.phoneDisplay}) →
                  </a>
                  <TactileButton
                    variant="white"
                    onClick={() => setGenSubmitted(false)}
                  >
                    Send Another Request
                  </TactileButton>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleGeneralSubmit}
                className="flex flex-col gap-[20px]"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                  <label className="flex flex-col gap-[6px]">
                    <span className="bp-body-medium text-[#14261d]">
                      Name*
                    </span>
                    <input
                      type="text"
                      required
                      value={genName}
                      onChange={(e) => setGenName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                    />
                  </label>

                  <label className="flex flex-col gap-[6px]">
                    <span className="bp-body-medium text-[#14261d]">
                      Mobile number*
                    </span>
                    <input
                      type="tel"
                      required
                      value={genMobile}
                      onChange={(e) => setGenMobile(e.target.value)}
                      placeholder="+91"
                      className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-[6px]">
                  <span className="bp-body-medium text-[#14261d]">
                    Enquiry type*
                  </span>
                  <select
                    value={genType}
                    onChange={(e) => setGenType(e.target.value)}
                    className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                  >
                    {GENERAL_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-[6px]">
                  <span className="bp-body-medium text-[#14261d]">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    value={genMessage}
                    onChange={(e) => setGenMessage(e.target.value)}
                    placeholder="Share student class, interests or any question..."
                    className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5] resize-y"
                  />
                </label>

                <TactileButton type="submit" variant="primary" fullWidth>
                  Contact Future+ Foundery
                </TactileButton>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Tab Panel 3: SCHOOL PARTNERSHIP */}
      {activeTab === "school" && <SchoolEnquiryForm bgColor="var(--bp-section-pink)" />}
    </div>
  );
}

export function ContactPageClient() {
  return (
    <>
      {/* 1. CONTACT HERO + 3-TAB FORM */}
      <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[100px] xl:pb-[140px] bg-(--bp-cream)">
        <div className="bp-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[44px] lg:gap-[60px] items-start">
            {/* Left Contact Info & Offices Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-[32px]">
              <div className="flex flex-col gap-[18px]">
                <AppearOnMount delay={0.15} y={30}>
                  <PillBadge text="Contact & enquiries" bg="#f0c9df" />
                </AppearOnMount>

                <AppearOnMount delay={0.25} y={30}>
                  <h1 className="bp-h1 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1 text-[44px] md:text-[62px] xl:text-[74px]">
                    <span>Let&apos;s</span>
                    <span>Talk</span>
                    <span>About</span>
                    <span>Your</span>
                    <span>Child&apos;s</span>
                    <HighlightWord>Future</HighlightWord>
                  </h1>
                </AppearOnMount>

                <AppearOnMount delay={0.34} y={30}>
                  <p className="bp-body m-0" style={{ color: "#45564b" }}>
                    Parents, schools or anyone curious — choose the tab that
                    fits and our team will connect with you.
                  </p>
                </AppearOnMount>
              </div>

              {/* Email + Phone + Quick WhatsApp */}
              <AppearOnMount delay={0.42} y={30} className="flex flex-col gap-[18px]">
                <div className="flex items-center gap-[16px]">
                  <div
                    className="w-[46px] h-[46px] rounded-[10px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "#bcd7ec",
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
                    <span className="bp-body text-base text-[#45564b]">Email</span>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="bp-label-display text-[#14261d] hover:text-[#e8722c] transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-[16px]">
                  <div
                    className="w-[46px] h-[46px] rounded-[10px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "#cddd8b",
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
                    <span className="bp-body text-base text-[#45564b]">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="bp-label-display text-[#14261d] hover:text-[#e8722c] transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </AppearOnMount>

              {/* 3 Office Cards */}
              <AppearOnMount delay={0.5} y={30} className="flex flex-col gap-[12px]">
                {OFFICES.map((office) => (
                  <div
                    key={office.label}
                    className="rounded-[16px] bg-white border border-[rgba(20,38,29,0.16)] p-[16px] flex flex-col gap-[4px]"
                  >
                    <span className="text-sm font-semibold uppercase tracking-[0.06em] fp-gradient-text-readable">
                      {office.label}
                    </span>
                    <p className="bp-body text-base text-[#14261d] m-0">
                      {office.streetLines.join(", ")}
                    </p>
                  </div>
                ))}
              </AppearOnMount>
            </div>

            {/* Right Interactive 3-Tab Enquiry Panel (7 cols) */}
            <AppearOnMount delay={0.3} y={20} className="lg:col-span-7">
              <ContactFormsArea />
            </AppearOnMount>
          </div>
        </div>
      </section>

      {/* 2. PROCESS SECTION (WARM STONE) */}
      <section
        className="w-full py-[80px] md:py-[100px] xl:py-[130px]"
        style={{ backgroundColor: "var(--bp-stone)" }}
      >
        <div className="bp-container flex flex-col gap-[40px] md:gap-[50px]">
          <RevealOnScroll
            delay={0.18}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px]"
          >
            <div className="flex flex-col gap-[12px]">
              <PillBadge text="Clear process" bg="#ffffff" />
              <h2 className="bp-h2 m-0 flex flex-wrap items-center gap-x-[12px] gap-y-1">
                <span>What</span>
                <span>Happens</span>
                <HighlightWord>Next</HighlightWord>
              </h2>
            </div>

            <p
              className="bp-body m-0 max-w-[440px] lg:text-right"
              style={{ color: "#45564b" }}
            >
              From your first message or Free Future+ Scanning request to live
              Discovery classes.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[30px]">
            {CONTACT_STEPS.map((item, idx) => {
              const badge = PROCESS_COLORS[idx];
              return (
                <RevealOnScroll key={item.step} delay={0.22 + idx * 0.1}>
                  <div className="rounded-[20px] bg-white border border-[rgba(20,38,29,0.2)] p-[20px] md:p-[28px] flex items-start gap-[20px] h-full">
                    <div
                      className="w-[44px] aspect-square rounded-[10px] border flex items-center justify-center shrink-0 bp-body-medium text-[#14261d]"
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

      {/* 3. FAQS + CTA */}
      <FaqSection />
      <CTABanner variant="home" />
    </>
  );
}
