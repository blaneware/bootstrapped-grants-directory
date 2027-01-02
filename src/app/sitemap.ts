import type { MetadataRoute } from "next";
import { DEADLINE_VIEWS, ELIGIBILITY_SLUGS, TYPE_SLUGS } from "@/lib/labels";
import { getProgramSlugs } from "@/lib/programs";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  return [
    { url: base, lastModified: now },
    { url: `${base}/about`, lastModified: now },
    { url: `${base}/submit`, lastModified: now },
    { url: `${base}/sponsor`, lastModified: now },
    { url: `${base}/deadlines/january-march-2027`, lastModified: now },
    ...Object.keys(TYPE_SLUGS).map((type) => ({ url: `${base}/type/${type}`, lastModified: now })),
    ...Object.keys(ELIGIBILITY_SLUGS).map((tag) => ({ url: `${base}/eligibility/${tag}`, lastModified: now })),
    ...Object.keys(DEADLINE_VIEWS).map((status) => ({ url: `${base}/deadlines/${status}`, lastModified: now })),
    ...getProgramSlugs().map((slug) => ({ url: `${base}/programs/${slug}`, lastModified: now })),
  ];
}
