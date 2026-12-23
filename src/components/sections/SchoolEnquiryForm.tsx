"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-data";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";
import { PillBadge } from "../ui/PillBadge";
import { TactileButton } from "../ui/TactileButton";

export function SchoolEnquiryForm({ bgColor = "var(--bp-section-blue)" }: { bgColor?: string }) {
  const [schoolName, setSchoolName] = useState("");
  const [repName, setRepName] = useState("");
  const [designation, setDesignation] = useState("");
  const [cityState, setCityState] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [classes, setClasses] = useState("Classes 5–10");
  const [studentsCount, setStudentsCount] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!schoolName.trim() || !repName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappText = `Hi Future+ Foundery! School Partnership Enquiry:
• School: ${schoolName}
• Representative: ${repName}${designation ? ` (${designation})` : ""}
• City/State: ${cityState}
• Mobile: ${phone}
• Email: ${email}
• Classes: ${classes}${studentsCount ? ` (~${studentsCount} students)` : ""}${
    message ? `\n• Notes: ${message}` : ""
  }`;

  return (
    <div
      id="partnership"
      className="rounded-[24px] p-[22px] md:p-[40px] border border-[rgba(20,38,29,0.16)]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex flex-col gap-[24px] md:gap-[28px]">
        <div className="flex flex-col gap-[8px]">
          <PillBadge text="School partnership enquiry" bg="#ffffff" />
          <h2 className="bp-card-title-lg text-[#14261d] m-0">
            Discuss a School Partnership
          </h2>
          <p className="bp-body text-[14px] text-[#45564b] m-0">
            Want to share your school logo? Email it to{" "}
            <strong className="text-[#14261d]">{SITE_CONFIG.email}</strong> after
            sending this form.
          </p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={FRAMER_TWEEN}
            className="rounded-[18px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.16)] p-[24px] md:p-[32px] flex flex-col gap-[16px]"
          >
            <PillBadge text="Partnership enquiry saved" bg="#cddd8b" />
            <h3 className="bp-card-title text-[#14261d] m-0">
              Thank you, {repName}! We have prepared your request for{" "}
              {schoolName}.
            </h3>
            <p className="bp-body text-[#45564b] m-0">
              Send your details directly to our School Partnerships desk on
              WhatsApp so our Kerala / Bengaluru coordinator can schedule a call.
            </p>
            <div className="flex flex-wrap gap-[12px]">
              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#14261d] bg-[#25D366] px-[26px] py-[13px] bp-body-medium text-[#14261d] shadow-[0px_4px_0px_0px_#14261d]"
              >
                Send on WhatsApp ({SITE_CONFIG.phoneDisplay}) →
              </a>
              <TactileButton
                variant="white"
                onClick={() => setSubmitted(false)}
              >
                Edit / New Enquiry
              </TactileButton>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  School name*
                </span>
                <input
                  type="text"
                  required
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Enter full school name"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  Name of authorised representative*
                </span>
                <input
                  type="text"
                  required
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  placeholder="Principal / Correspondent / Coordinator"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  Designation
                </span>
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="e.g. Principal, Vice Principal"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  City and state
                </span>
                <input
                  type="text"
                  value={cityState}
                  onChange={(e) => setCityState(e.target.value)}
                  placeholder="e.g. Kochi, Kerala"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  School website
                </span>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  Contact number*
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  Email address
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="principal@school.edu"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>

              <label className="flex flex-col gap-[6px]">
                <span className="bp-body-medium text-[#14261d] text-[15px]">
                  Classes interested
                </span>
                <input
                  type="text"
                  value={classes}
                  onChange={(e) => setClasses(e.target.value)}
                  placeholder="Classes 5–10"
                  className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-[6px]">
              <span className="bp-body-medium text-[#14261d] text-[15px]">
                Approximate number of students
              </span>
              <input
                type="text"
                value={studentsCount}
                onChange={(e) => setStudentsCount(e.target.value)}
                placeholder="e.g. 250"
                className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5]"
              />
            </label>

            <label className="flex flex-col gap-[6px]">
              <span className="bp-body-medium text-[#14261d] text-[15px]">
                Partnership requirements or message
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share preferred timelines, batches, or questions..."
                className="w-full rounded-[10px] bg-[#f4f0e5] border border-[rgba(20,38,29,0.14)] px-[14px] py-[12px] bp-body text-[#14261d] focus:outline-none focus:border-[#0866F5] resize-y"
              />
            </label>

            <TactileButton type="submit" variant="primary" fullWidth>
              Submit School Enquiry
            </TactileButton>
          </form>
        )}
      </div>
    </div>
  );
}
