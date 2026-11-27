import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Smartphone, MessageCircle, MapPin, Search, Server, RefreshCw, Languages, CheckCircle2, ArrowRight } from "lucide-react";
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

const service = SERVICES.find((s) => s.slug === "website-development")!;

export const metadata: Metadata = buildRouteMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

const webFeatureModules = [
  { icon: Globe, title: "Responsive Website Design", desc: "Built mobile-first so pages look crisp and load quickly on phones, tablets, and desktops." },
  { icon: MessageCircle, title: "WhatsApp Integration", desc: "Direct WhatsApp enquiry buttons so customers can message your team in one tap." },
  { icon: MapPin, title: "Google Maps Integration", desc: "Embedded directions and free Google Business Profile setup with every website package." },
  { icon: Search, title: "Basic SEO", desc: "Clean semantic structure, metadata, and local search readiness from launch day." },
  { icon: Server, title: "Domain and Hosting", desc: "1-year domain and hosting setup handled end-to-end without technical headaches." },
  { icon: RefreshCw, title: "Website Redesign", desc: "Modernise slow or outdated websites into fast, conversion-ready digital storefronts." },
];

export default function WebsiteDevelopmentPage() {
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
        heroTag="Service 01 of 05 · Web Engineering"
        accentBadge="Free Google Business Profile Setup"
        variant="split-right"
      />

      {/* 5–6. Website Packages & Responsive Blueprint Showcase (Distinctive Composition) */}
      <section id="service-capabilities" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22 space-y-12">
        <div data-reveal="" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block">
              Service Overview — Four Website Options
            </span>
            <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#EAF2F6] leading-[1.04]">
              From <span className="whitespace-nowrap">5-Page</span> Business Presence to Full <span className="whitespace-nowrap">E-Commerce</span> &amp; Portals
            </h2>
            <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
              Every NEURALQORE website is designed for local and enterprise customers first: clear navigation, WhatsApp contact buttons, Google Maps directions, basic SEO, and optional Hindi / English bilingual pages.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {service.addOns?.map((addon) => (
                <span
                  key={addon}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-mono text-[#22C7D6] bg-[#0B2239] border border-[rgba(34,199,214,0.24)] px-3.5 py-1.5 rounded-full"
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>Add-on: {addon}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Responsive Dual-Viewport Architecture Frame */}
          <div className="lg:col-span-6 nq-luxury-card rounded-xl p-6 md:p-7">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[rgba(232,240,244,0.1)]">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C6A76A]">
                Responsive Desktop &amp; Mobile Architecture
              </span>
              <Smartphone className="w-4 h-4 text-[#22C7D6]" />
            </div>

            <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {webFeatureModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.14)] p-4"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon className="w-4 h-4 text-[#22C7D6]" />
                      <h3 className="text-[14px] font-medium text-[#EAF2F6]">{mod.title}</h3>
                    </div>
                    <p className="text-[12px] text-[#8BA7BA] leading-relaxed">{mod.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Website Tier Matrix */}
        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl p-6 md:p-7 border flex flex-col justify-between ${
                pkg.highlighted
                  ? "bg-[#0B2239] border-[#22C7D6]/45 shadow-[0_14px_40px_rgba(14,132,154,0.2)]"
                  : "nq-glass border-[rgba(34,199,214,0.16)]"
              }`}
            >
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#22C7D6] mb-2">
                  {pkg.audience}
                </div>
                <h3 className="text-[21px] font-display font-light text-[#EAF2F6] mb-4">
                  {pkg.name}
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
                <span>Select {pkg.name}</span>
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
      <ServiceFAQAccordion faqs={service.faqs} title="Website Development FAQs" />

      {/* 10 & 12. Related Services & Preselected Enquiry CTA */}
      <ServiceRelatedAndCTA service={service} />
    </main>
  );
}
