import { notFound } from "next/navigation";
import { getIndustryByRouteSlug } from "@/data/industries";
import IndustryDetailTemplate from "@/components/industries/IndustryDetailTemplate";
import { buildIndustryMetadata } from "@/lib/industries-seo";

const sector = getIndustryByRouteSlug("food-restaurants-delivery")!;

export const metadata = buildIndustryMetadata(sector);

export default function FoodRestaurantsDeliveryIndustryPage() {
  if (!sector) notFound();
  return <IndustryDetailTemplate sector={sector} />;
}
