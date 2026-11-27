import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone, Bell, CreditCard, Shield, MapPin, LayoutDashboard, Store, CheckCircle2, ArrowRight } from "lucide-react";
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

const service = SERVICES.find((s) => s.slug === "mobile-app-development")!;

export const metadata: Metadata = buildRouteMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

const appWorkflowLayers = [
  { icon: Shield, title: "Customer Authentication", desc: "Secure user logins, profiles, and saved order/booking history." },
  { icon: Smartphone, title: "Orders & Bookings", desc: "Direct mobile ordering and appointment/room booking without middlemen." },
  { icon: Bell, title: "Push Notifications", desc: "Bring regular customers back with timely updates and offers." },
  { icon: CreditCard, title: "Payment Integration", desc: "Seamless UPI, card, and wallet checkout inside your app." },
  { icon: LayoutDashboard, title: "Admin Dashboards", desc: "Manage catalogues, orders, notifications, and users in one place." },
  { icon: MapPin, title: "Delivery & Live Tracking", desc: "Partner workflows, multi-vendor support, and live order status." },
];

export default function MobileAppDevelopmentPage() {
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
        heroTag="Service 02 of 05 · Mobile Engineering"
        accentBadge="Play Store & App Store Support"
        variant="cinema-banner"
      />

      {/* 5–6. Mobile Platforms & App Architecture Showcase (Distinctive Composition) */}
      <section id="service-capabilities" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22 space-y-12">
        <div data-reveal="" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Platform Capabilities */}
          <div className="lg:col-span-5 nq-glass rounded-2xl p-7 md:p-8 space-y-6">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-2">
                Android &amp; iOS Engineering
              </span>
              <h2 className="text-[26px] md:text-[32px] font-display font-light text-[#EAF2F6] leading-tight">
                Native &amp; <span className="whitespace-nowrap">Cross-Platform</span> Mobile Applications
              </h2>
            </div>

            <p className="text-[14.5px] text-[#8BA7BA] leading-relaxed">
              Whether you need a lean Android catalogue app or a full Android + iOS ordering, booking, and live delivery platform, NEURALQORE builds it to connect seamlessly with your website and CRM.
            </p>

            <div className="space-y-3">
              {[
                { label: "Android Development", detail: "Native Kotlin / Java applications optimised for everyday smartphones." },
                { label: "iOS Development", detail: "Native Swift and unified cross-platform experiences for Apple devices." },
                { label: "Publishing Support", detail: "Play Store and App Store publishing assistance included with every app." },
              ].map((item) => (
                <div
                  key={item.label}
                  className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.16)] p-4"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#22C7D6] mb-1">
                    {item.label}
                  </div>
                  <p className="text-[13px] text-[#EAF2F6]/85">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 6-Module Mobile Feature Architecture */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {appWorkflowLayers.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.title} className="nq-glass rounded-xl p-6 flex items-start gap-4">
                  <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.26)] flex items-center justify-center text-[#22C7D6] shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-medium text-[#EAF2F6] mb-1">{mod.title}</h3>
                    <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{mod.desc}</p>
                  </div>
                </div>
              );
            })}

            <div className="sm:col-span-2 rounded-xl bg-[#0E849A]/18 border border-[rgba(34,199,214,0.3)] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Store className="w-5 h-5 text-[#22C7D6]" />
                <span className="text-[13.5px] text-[#EAF2F6]">
                  <strong>Included with every app:</strong> Google Play Store &amp; Apple App Store publishing support + 3 months free maintenance.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Mobile App Tiers */}
        <div data-reveal="">
          <div className="mb-6">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-2">
              Three Levels of Application
            </span>
            <h2 className="text-[24px] md:text-[30px] font-display font-light text-[#EAF2F6]">
              Basic, Business &amp; Advanced Mobile Apps
            </h2>
          </div>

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
                  <span>Request {pkg.name} Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7–8. Business Problems & Practical Use Cases */}
      <ServiceProblemsAndUseCases service={service} />

      {/* 9. Delivery Approach & Why NEURALQORE */}
      <ServiceDeliveryAndWhy service={service} />

      {/* 11. Relevant FAQs */}
      <ServiceFAQAccordion faqs={service.faqs} title="Mobile App Development FAQs" />

      {/* 10 & 12. Related Services & Preselected Enquiry CTA */}
      <ServiceRelatedAndCTA service={service} />
    </main>
  );
}
