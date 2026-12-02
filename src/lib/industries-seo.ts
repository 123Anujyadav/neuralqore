import type { Metadata } from "next";
import type { IndustrySector } from "@/data/industries";
import { buildRouteMetadata } from "@/lib/seo";

/** Build route-specific SEO, canonical URL, and Open Graph metadata for an industry detail page. */
export function buildIndustryMetadata(sector: IndustrySector): Metadata {
  return buildRouteMetadata({
    title: sector.seoTitle,
    description: sector.seoDescription,
    path: sector.href,
    ogTitle: `${sector.name} | NEURALQORE`,
    ogDescription: sector.seoDescription,
  });
}
