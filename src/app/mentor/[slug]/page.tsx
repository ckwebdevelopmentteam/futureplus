import { notFound } from "next/navigation";
import { MENTORS } from "@/data/site-data";
import { MentorDetailClient } from "@/components/pages/MentorDetailClient";

export function generateStaticParams() {
  return MENTORS.map((m) => ({ slug: m.slug }));
}

export default async function MentorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mentor = MENTORS.find((m) => m.slug === slug);
  if (!mentor) notFound();

  return <MentorDetailClient mentor={mentor} />;
}
