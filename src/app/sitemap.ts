import type { MetadataRoute } from "next";
import { COURSES, SITE_CONFIG } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.canonicalBase;
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/courses`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/parents`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/schools`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/integrated`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/refund`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const courseRoutes: MetadataRoute.Sitemap = COURSES.map((course) => ({
    url: `${base}/courses/${course.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreRoutes, ...courseRoutes];
}
