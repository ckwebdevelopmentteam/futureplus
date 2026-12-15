import type { Metadata } from "next";
import { LegalDocView } from "@/components/pages/LegalDocView";
import { LEGAL_DOCUMENTS } from "@/data/legal-data";

const doc = LEGAL_DOCUMENTS.privacy;

export const metadata: Metadata = {
  title: doc.seoTitle,
  description: doc.seoDescription,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalDocView doc={doc} />;
}
