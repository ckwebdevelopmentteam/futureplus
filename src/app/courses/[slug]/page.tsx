import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailClient } from "@/components/pages/CourseDetailClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { COURSES, SITE_ASSETS, SITE_CONFIG } from "@/data/site-data";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) {
    return {
      title: "Course Not Found",
    };
  }

  return {
    title: course.seoTitle,
    description: course.seoDescription,
    keywords: [
      course.title,
      course.shortName,
      course.trackLabel,
      "Classes 5–10 foundation course",
      "Future+ Foundery",
      ...course.keywords,
    ],
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
    openGraph: {
      images: [{ url: SITE_ASSETS.logoOfficial, width: 1080, height: 1080, alt: SITE_CONFIG.name }],
      title: course.seoTitle,
      description: course.seoDescription,
      url: `${SITE_CONFIG.canonicalBase}/courses/${course.slug}`,
      type: "website",
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();

  const relatedCourses = COURSES.filter(
    (c) => c.trackId === course.trackId && c.slug !== course.slug
  );

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.seoDescription,
    educationalLevel: "Classes 5–10",
    courseMode: "online",
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.canonicalBase,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_CONFIG.canonicalBase}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: `${SITE_CONFIG.canonicalBase}/courses`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: course.title,
        item: `${SITE_CONFIG.canonicalBase}/courses/${course.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd data={breadcrumbSchema} />
      <CourseDetailClient course={course} relatedCourses={relatedCourses} />
    </>
  );
}
