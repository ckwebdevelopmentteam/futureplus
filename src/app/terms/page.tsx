import type { Metadata } from "next";
import { LegalDocView } from "@/components/pages/LegalDocView";
import { LEGAL_DOCUMENTS } from "@/data/legal-data";

const doc = LEGAL_DOCUMENTS.terms;

export const metadata: Metadata = {
  title: doc.seoTitle,
  description: doc.seoDescription,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDocView doc={doc} />;
}
