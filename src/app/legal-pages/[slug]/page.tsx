import Link from "next/link";
import { notFound } from "next/navigation";
import { PillBadge } from "@/components/ui/PillBadge";
import { AppearOnMount } from "@/components/motion/MotionPrimitives";

interface LegalSection {
  heading: string;
  lead?: string;
  paragraphs?: string[];
  bullets?: string[];
  hasContactLink?: boolean;
}

interface LegalDoc {
  slug: string;
  title: string;
  updated: string;
  introHeading: string;
  introParagraphs: string[];
  sections: LegalSection[];
}

const LEGAL_DOCS: Record<string, LegalDoc> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    updated: "August 25, 2026",
    introHeading: "Introduction",
    introParagraphs: [
      "Your privacy matters to us. This Privacy Policy explains how BrightPath collects, uses, stores, and protects your personal information when you use our website, learning services, and mentoring sessions.",
      "By using BrightPath, you agree to the practices described in this Privacy Policy.",
    ],
    sections: [
      {
        heading: "Information we collect",
        lead: "We may collect information that helps us provide a better learning experience, including:",
        bullets: [
          "Name and contact details",
          "Email address and phone number",
          "Learner age and education level",
          "Learning goals and subject preferences",
          "Session attendance and scheduling information",
          "Learning progress and mentor notes",
          "Messages and information submitted through forms",
          "Payment and billing information",
          "Device, browser, and website usage information",
        ],
      },
      {
        heading: "How we use your information",
        lead: "We use your information to:",
        bullets: [
          "Create and manage learner accounts",
          "Plan and personalise learning sessions",
          "Match learners with suitable mentors",
          "Track learning progress and provide feedback",
          "Schedule and manage sessions",
          "Process payments and manage subscriptions",
          "Respond to questions and support requests",
          "Send important service and account updates",
          "Improve our learning experience and website",
          "Protect BrightPath against fraud, misuse, and security threats",
        ],
      },
      {
        heading: "Learning information",
        paragraphs: [
          "We may use information about a learner's level, goals, progress, attendance, and session feedback to help mentors prepare effective and personalised learning experiences. This information is used only for providing and improving our educational services.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "BrightPath uses cookies and similar technologies to remember preferences, understand website activity, and improve website performance. You can manage or disable cookies through your browser settings, although some features may not work as intended.",
        ],
      },
      {
        heading: "Payment information",
        paragraphs: [
          "If you pay online, payment details are processed securely by our payment provider. BrightPath does not see or store your full card number or payment credentials.",
        ],
      },
      {
        heading: "Data security",
        paragraphs: [
          "We use reasonable technical and organisational measures to protect your personal information from unauthorised access, loss, misuse, or disclosure. However, no online service or storage system can be guaranteed to be completely secure.",
        ],
      },
      {
        heading: "Third-party services",
        paragraphs: [
          "We may work with trusted third-party providers for services such as payment processing, scheduling, communications, analytics, hosting, and website functionality. These providers only receive the information needed to provide their services and are expected to handle it appropriately.",
        ],
      },
      {
        heading: "Sharing your information",
        paragraphs: [
          "We do not sell your personal information. We may share relevant information with mentors, service providers, or other trusted partners when necessary to provide BrightPath services, operate our platform, or meet legal requirements.",
        ],
      },
      {
        heading: "Your rights",
        lead: "Depending on applicable law, you may request to:",
        bullets: [
          "Access the personal information we hold about you",
          "Correct inaccurate or outdated information",
          "Request deletion of your personal information",
          "Withdraw consent where applicable",
          "Opt out of marketing communications",
          "Ask questions about how your information is used",
        ],
      },
      {
        heading: "Children's information",
        paragraphs: [
          "BrightPath may provide learning services to children and young learners. Where appropriate, we rely on a parent or guardian to provide information and manage the learner's account. We take reasonable steps to protect learner information and use it only for providing our educational services.",
        ],
      },
      {
        heading: "Data retention",
        paragraphs: [
          "We keep personal information only for as long as reasonably necessary to provide our services, maintain appropriate records, meet legal obligations, resolve disputes, and protect our legitimate interests. When information is no longer needed, we take reasonable steps to delete or securely dispose of it.",
        ],
      },
      {
        heading: "Policy updates",
        paragraphs: [
          "We may update this Privacy Policy from time to time to reflect changes to our services, technology, or legal requirements. Any changes will become effective when the updated policy is published on our website.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "If you have questions about this Privacy Policy, how we handle your information, or your privacy rights,",
        ],
        hasContactLink: true,
      },
    ],
  },
  "terms-conditions": {
    slug: "terms-conditions",
    title: "Terms & Conditions",
    updated: "August 27, 2026",
    introHeading: "Acceptance of terms",
    introParagraphs: [
      "By using BrightPath, you agree to these Terms & Conditions. If you do not agree with them, please discontinue using our website and services.",
    ],
    sections: [
      {
        heading: "Using BrightPath",
        paragraphs: [
          "BrightPath provides personalised learning sessions, educational resources, and mentoring support for learners. Users agree to provide accurate information and use our services responsibly.",
        ],
      },
      {
        heading: "Learner accounts",
        paragraphs: [
          "Parents, guardians, or learners are responsible for keeping account information accurate and login details secure. Please let us know if you believe your account has been accessed without permission.",
        ],
      },
      {
        heading: "Learning sessions",
        paragraphs: [
          "Sessions are intended for the learner registered with BrightPath and should not be shared with another person. Session times, formats, and mentor assignments may vary based on the learner's needs and availability.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "All payments must be completed through the payment methods provided by BrightPath. Prices and available plans may change from time to time. Any applicable payment, cancellation, or refund terms will be communicated before purchase.",
        ],
      },
      {
        heading: "Our content",
        paragraphs: [
          "Learning materials, lesson plans, videos, text, graphics, worksheets, branding, and other BrightPath content belong to BrightPath or our content partners. They may not be copied, reproduced, shared, or redistributed without permission.",
        ],
      },
      {
        heading: "User conduct",
        lead: "When using BrightPath, users agree not to:",
        bullets: [
          "Share or distribute BrightPath learning materials without permission",
          "Upload harmful, misleading, or inappropriate content",
          "Attempt to access accounts, systems, or information without authorisation",
          "Interfere with or disrupt our website or learning services",
          "Use BrightPath in a way that violates applicable laws",
        ],
      },
      {
        heading: "Mentor and learner interactions",
        paragraphs: [
          "Learners are expected to communicate respectfully with mentors and other members of the BrightPath community. We may take appropriate action if behaviour negatively affects the safety, learning experience, or wellbeing of others.",
        ],
      },
      {
        heading: "Account suspension",
        paragraphs: [
          "We may suspend or terminate access to BrightPath if an account is used in violation of these Terms, our policies, or applicable laws.",
        ],
      },
      {
        heading: "Educational disclaimer",
        paragraphs: [
          "BrightPath is designed to support learning, confidence, and academic development. While our mentors provide personalised guidance and support, we cannot guarantee specific academic, examination, professional, or other outcomes.",
        ],
      },
      {
        heading: "Third-party services",
        paragraphs: [
          "BrightPath may use trusted third-party services for payments, scheduling, communications, or other platform features. Their services may be subject to their own terms and privacy policies.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these Terms & Conditions from time to time to reflect changes to our services or legal requirements. Continued use of BrightPath after an update means you accept the revised terms.",
        ],
      },
      {
        heading: "Questions",
        paragraphs: [
          "If you have questions about these Terms & Conditions, please contact the BrightPath team.",
        ],
        hasContactLink: true,
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((slug) => ({ slug }));
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) notFound();

  return (
    <section className="w-full pt-[100px] md:pt-[130px] xl:pt-[146px] pb-[80px] md:pb-[120px] bg-[#f4f0e5]">
      <div className="bp-container max-w-[860px]">
        <AppearOnMount delay={0.2} y={30} className="flex flex-col gap-[20px]">
          <PillBadge text={`Last Updated: ${doc.updated}`} bg="#f6d7e8" />
          <h1 className="bp-h1 m-0">{doc.title}</h1>
        </AppearOnMount>

        <AppearOnMount
          delay={0.35}
          y={30}
          className="mt-[40px] md:mt-[60px] rounded-[24px] bg-white border border-[rgba(20,38,29,0.12)] p-[24px] md:p-[48px] flex flex-col gap-[32px]"
        >
          <div className="flex flex-col gap-[12px]">
            <h2 className="bp-card-title-lg text-[#14261d] m-0">
              {doc.introHeading}
            </h2>
            {doc.introParagraphs.map((p, i) => (
              <p key={i} className="bp-body m-0" style={{ color: "#45564b" }}>
                {p}
              </p>
            ))}
          </div>

          {doc.sections.map((sec) => (
            <div key={sec.heading} className="flex flex-col gap-[10px]">
              <h3 className="bp-card-title text-[#14261d] m-0">
                {sec.heading}
              </h3>
              {sec.lead && (
                <p className="bp-body-medium text-[#14261d] m-0">{sec.lead}</p>
              )}
              {sec.paragraphs?.map((p, i) => (
                <p key={i} className="bp-body m-0" style={{ color: "#45564b" }}>
                  {p}{" "}
                  {sec.hasContactLink && i === sec.paragraphs!.length - 1 && (
                    <Link
                      href="/contact"
                      className="text-[#497e64] hover:text-[#e8722c] underline underline-offset-4 transition-colors"
                    >
                      please contact the BrightPath team.
                    </Link>
                  )}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 flex flex-col gap-[6px] m-0">
                  {sec.bullets.map((b) => (
                    <li key={b} className="bp-body" style={{ color: "#45564b" }}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </AppearOnMount>
      </div>
    </section>
  );
}
