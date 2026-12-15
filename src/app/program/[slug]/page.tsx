import { notFound } from "next/navigation";
import { MENTORS, PROGRAMS } from "@/data/site-data";
import { ProgramDetailClient } from "@/components/pages/ProgramDetailClient";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) notFound();

  const mentor =
    MENTORS.find((m) => m.slug === program.mentorSlug) ?? MENTORS[0];

  return <ProgramDetailClient program={program} mentor={mentor} />;
}
