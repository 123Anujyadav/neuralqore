import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/ui/galaxy-interactive-hero-section";

export const metadata: Metadata = buildRouteMetadata({
  title: "NEURALQORE — Intelligence • Reimagined",
  description:
    "From intelligent AI systems and custom software to high-performance websites and mobile applications, NEURALQORE transforms business ideas into powerful digital solutions.",
  path: "/",
  ogTitle: "NEURALQORE — Intelligence • Reimagined",
  ogDescription:
    "Websites, mobile apps, custom software, CRM/ERP, AI automation, and digital products including Lily AI and MedBridge.",
});
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import IndustriesSection from "@/components/IndustriesSection";
import Features from "@/components/Features";
import Technology from "@/components/Technology";
import BusinessOutcomes from "@/components/BusinessOutcomes";
import ProductEcosystemSection from "@/components/ProductEcosystemSection";
import FeaturedWork from "@/components/FeaturedWork";
import Process from "@/components/Process";
import FinalCTA from "@/components/FinalCTA";
import { CinematicSectionDivider } from "@/components/motion/CinematicPrimitives";

export default function Home() {
  return (
    <main className="bg-[#061322] text-[#E8F0F4] min-h-screen">
      {/* 1. Cinematic Hero Section */}
      <HeroSection />

      {/* 2. Company Introduction */}
      <About />

      <CinematicSectionDivider label="Practice Areas" />

      {/* 3. Core Services Overview */}
      <Services />

      {/* 4. Why Choose NEURALQORE */}
      <WhyChooseUs />

      {/* 5. Industries We Serve */}
      <IndustriesSection />

      <CinematicSectionDivider label="Engineering Stack" />

      {/* 6. Technology & Engineering Capabilities */}
      <Features />
      <Technology />
      <BusinessOutcomes />

      <CinematicSectionDivider label="Product Ecosystem" />

      {/* 7. Product Ecosystem (Lily AI & MedBridge) */}
      <ProductEcosystemSection />

      {/* 8. Featured Work & Project Showcase */}
      <FeaturedWork />

      {/* 9. Six-Step Working Process */}
      <Process />

      {/* 10. Consultation CTA (11. Global Footer in layout.tsx) */}
      <FinalCTA />
    </main>
  );
}
