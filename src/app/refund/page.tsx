import type { Metadata } from "next";
import { LegalDocView } from "@/components/pages/LegalDocView";
import { LEGAL_DOCUMENTS } from "@/data/legal-data";

const doc = LEGAL_DOCUMENTS.refund;

export const metadata: Metadata = {
  title: doc.seoTitle,
  description: doc.seoDescription,
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return <LegalDocView doc={doc} />;
}
