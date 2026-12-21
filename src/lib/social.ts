import type { Metadata } from "next";
import { publicSiteUrl, siteUrl } from "./site";

export const ogImageUrl = `${publicSiteUrl}/og-image.png`;
export const ogImageAlt =
  "Open Ledger: bootstrapped grants, pitch competitions, and founder credits sorted by upcoming deadline.";

export function absoluteUrl(path: string) {
  const base = siteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function socialTags(
  title: string,
  description: string,
  path: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
