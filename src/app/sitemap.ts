import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";

const PUBLIC_ROUTES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services", changeFrequency: "weekly", priority: 0.95 },
  { path: "/services/website-development", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/mobile-app-development", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/crm-erp-business-software", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/ai-automation", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/digital-marketing-support", changeFrequency: "monthly", priority: 0.85 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products/lily-ai", changeFrequency: "monthly", priority: 0.85 },
  { path: "/products/medbridge", changeFrequency: "monthly", priority: 0.85 },
  { path: "/work", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries", changeFrequency: "monthly", priority: 0.85 },
  { path: "/industries/retail", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/banarasi-saree-handicraft-sellers", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/healthcare", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/hospitality", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/education", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/real-estate-sales-teams", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/food-restaurants-delivery", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries/startups-freelancers-gaming", changeFrequency: "monthly", priority: 0.8 },
  { path: "/process", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
