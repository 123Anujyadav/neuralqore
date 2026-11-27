import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Search, Share2, Palette, Wrench, Smartphone, LifeBuoy, CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import ServiceFAQAccordion from "@/components/services/ServiceFAQAccordion";
import ServiceStructuredData from "@/components/services/ServiceStructuredData";
import {
  ServiceHeroSection,
  ServiceProblemsAndUseCases,
  ServiceDeliveryAndWhy,
  ServiceRelatedAndCTA,
} from "@/components/services/ServicePageChrome";
import { buildRouteMetadata } from "@/lib/seo";
import { keepCompounds } from "@/lib/typography";

const service = SERVICES.find((s) => s.slug === "digital-marketing-support")!;

export const metadata: Metadata = buildRouteMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

const fullJourneyStages = [
  {
    num: "01",
    title: "We Build It",
    desc: "Fast, mobile-friendly websites, e-commerce stores, and mobile applications designed around your business.",
  },
  {
    num: "02",
    title: "Customers Find It",
    desc: "Google Business Profile setup, local Varanasi SEO, branding, and managed social media bring nearby buyers to you first.",
  },
  {
    num: "03",
    title: "We Keep It Running",
    desc: "Ongoing website maintenance, application maintenance, and direct technical support from one local team.",
  },
];

const marketingAndSupportItems = [
  { icon: MapPin, title: "Google Business Profile Setup", desc: "Verified profile setup and optimisation so customers find you on Google Search and Maps." },
  { icon: Search, title: "Local SEO", desc: "Local Varanasi search optimisation so nearby customers reach your business before competitors." },
  { icon: Share2, title: "Social Media Management", desc: "Regular, managed presence across your business social channels." },
  { icon: Palette, title: "Branding & Logo Design", desc: "Cohesive logos and visual identity that give your business a clear, professional presence." },
  { icon: Wrench, title: "Website Maintenance", desc: "Ongoing updates, content refreshes, backups, and security care." },
  { icon: Smartphone, title: "Application Maintenance", desc: "Continuous Android & iOS compatibility updates, performance checks, and improvements." },
];

export default function DigitalMarketingSupportPage() {
  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <ServiceStructuredData
        service={service}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />

      {/* 1–4. Dedicated Hero + Visual */}
      <ServiceHeroSection
        service={service}
        heroTag="Service 05 of 05 · Growth & Lifecycle"
        accentBadge="One Team: Build, Grow & Maintain"
        variant="monograph"
      />

      {/* 5–6. Full-Journey Flywheel + Growth & Maintenance Capabilities (Distinctive Composition) */}
      <section id="service-capabilities" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22 space-y-12">
        {/* The Full Journey 3-Stage Strip */}
        <div data-reveal="">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            The Full Journey
          </span>
          <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#EAF2F6] mb-8">
            One Local Team for Visibility, Branding &amp; Ongoing Care
          </h2>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fullJourneyStages.map((stage) => (
              <div
                key={stage.num}
                className="rounded-2xl bg-gradient-to-br from-[#0E849A]/18 via-[#0B2239]/80 to-[#061322] border border-[rgba(34,199,214,0.26)] p-7"
              >
                <div className="font-mono text-[11px] text-[#22C7D6] mb-2">STAGE {stage.num}</div>
                <h3 className="text-[22px] font-display font-light text-[#EAF2F6] mb-2">
                  {stage.title}
                </h3>
                <p className="text-[14px] text-[#8BA7BA] leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Growth & Maintenance Capabilities */}
        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {marketingAndSupportItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="nq-glass nq-lift rounded-xl p-6 flex items-start gap-4">
                <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.24)] flex items-center justify-center text-[#22C7D6] shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-[16.5px] font-medium text-[#EAF2F6] mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ongoing Technical Support Banner */}
        <div className="nq-glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[rgba(34,199,214,0.28)]">
          <div className="flex items-start gap-4">
            <LifeBuoy className="w-6 h-6 text-[#22C7D6] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[20px] font-display font-light text-[#EAF2F6] mb-1">
                Ongoing Technical Support &amp; End-to-End Maintenance
              </h3>
              <p className="text-[14px] text-[#8BA7BA]">
                Every NEURALQORE website package includes a free Google Business Profile setup, and every project includes 3 months of free post-launch maintenance.
              </p>
            </div>
          </div>
          <Link
            href={`/contact?service=${service.contactKey}`}
            className="nq-btn-luxury inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] bg-[#0E849A] text-white px-6 py-3.5 rounded-md hover:bg-[#14A3BA] transition-colors shrink-0"
          >
            <span>Request Growth &amp; Support Plan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 Offering Cards */}
        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl p-7 border flex flex-col justify-between ${
                pkg.highlighted
                  ? "bg-[#0B2239] border-[#22C7D6]/45 shadow-[0_14px_40px_rgba(14,132,154,0.2)]"
                  : "nq-glass border-[rgba(34,199,214,0.16)]"
              }`}
            >
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#22C7D6] mb-2">
                  {pkg.audience}
                </div>
                <h3 className="text-[22px] font-display font-light text-[#EAF2F6] mb-4">
                  {keepCompounds(pkg.name)}
                </h3>
                <ul className="space-y-2.5 text-[13.5px] text-[#8BA7BA] mb-6">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22C7D6] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/contact?service=${service.contactKey}`}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#22C7D6] hover:text-white transition-colors pt-4 border-t border-[rgba(34,199,214,0.14)]"
              >
                <span>Enquire About {pkg.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7–8. Business Problems & Practical Use Cases */}
      <ServiceProblemsAndUseCases service={service} />

      {/* 9. Delivery Approach & Why NEURALQORE */}
      <ServiceDeliveryAndWhy service={service} />

      {/* 11. Relevant FAQs */}
      <ServiceFAQAccordion faqs={service.faqs} title="Marketing & Support FAQs" />

      {/* 10 & 12. Related Services & Preselected Enquiry CTA */}
      <ServiceRelatedAndCTA service={service} />
    </main>
  );
}
