import { notFound } from "next/navigation";
import { getIndustryByRouteSlug } from "@/data/industries";
import IndustryDetailTemplate from "@/components/industries/IndustryDetailTemplate";
import { buildIndustryMetadata } from "@/lib/industries-seo";

const sector = getIndustryByRouteSlug("retail")!;

export const metadata = buildIndustryMetadata(sector);

export default function RetailIndustryPage() {
  if (!sector) notFound();
  return <IndustryDetailTemplate sector={sector} />;
}
