import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/data/company";

export interface RouteSeoInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
}

const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "NEURALQORE — Intelligence • Reimagined",
};

/** Build consistent per-route Metadata preserving shared OpenGraph & Twitter card images. */
export function buildRouteMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  noIndex = false,
}: RouteSeoInput): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const resolvedOgTitle = ogTitle ?? `${title} | ${COMPANY.name}`;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: COMPANY.name,
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: ["/twitter-image"],
    },
  };
}
