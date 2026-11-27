import type { Metadata } from "next";
import Link from "next/link";
import { Database, Receipt, Package, Users, BarChart3, Building2, School, Hospital, Hotel, CheckCircle2, ArrowRight } from "lucide-react";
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

const service = SERVICES.find((s) => s.slug === "crm-erp-business-software")!;

export const metadata: Metadata = buildRouteMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

const unifiedModules = [
  { icon: Users, title: "Basic & Custom CRM", desc: "Capture leads, customer histories, and follow-ups so no enquiry is missed." },
  { icon: Database, title: "Custom ERP Solutions", desc: "Unify sales, purchasing, operations, and internal approvals around your workflow." },
  { icon: Package, title: "Inventory Management", desc: "Real-time stock levels, supplier tracking, and low-stock alerts." },
  { icon: Receipt, title: "Billing Software", desc: "Fast daily invoicing, GST-ready billing workflows, and payment reconciliation." },
  { icon: Users, title: "Staff Management", desc: "Role-based staff access, shifts, attendance, and accountability." },
  { icon: BarChart3, title: "Reports & Analytics", desc: "Clear daily, weekly, and monthly dashboards instead of scattered spreadsheets." },
];

const managementVerticals = [
  { icon: School, title: "School Management", desc: "Admissions, student records, fee billing, attendance, and parent communication." },
  { icon: Hospital, title: "Hospital Management", desc: "Patient records, appointments, billing, pharmacy, and staff coordination." },
  { icon: Hotel, title: "Hotel Management", desc: "Room bookings, front desk, housekeeping status, billing, and guest experience." },
  { icon: Building2, title: "Retail & Wholesale Trade", desc: "Everyday counter billing, wholesale invoicing, stock tracking, and reports." },
];

export default function CrmErpBusinessSoftwarePage() {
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
        heroTag="Service 03 of 05 · Enterprise Software"
        accentBadge="Built Around Your Workflow"
        variant="editorial-left"
      />

      {/* 5–6. Unified Operations Hub + Institutional Verticals (Distinctive Composition) */}
      <section id="service-capabilities" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22 space-y-12">
        {/* Banner: One System, Fewer Registers */}
        <div data-reveal="" className="rounded-2xl bg-gradient-to-r from-[#0E849A]/20 via-[#0B2239] to-[#061322] border border-[rgba(34,199,214,0.3)] p-7 md:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[740px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-2">
              Unified Operations Architecture
            </span>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.7rem)] font-display font-light text-[#EAF2F6] leading-tight mb-2">
              One System, Fewer Registers
            </h2>
            <p className="text-[14.5px] text-[#8BA7BA] leading-relaxed">
              Leads, billing, inventory, staff operations, and reports stop living in separate notebooks and spreadsheets — and connect directly with your NEURALQORE website, mobile app, and WhatsApp leads.
            </p>
          </div>
          <Link
            href={`/contact?service=${service.contactKey}`}
            className="nq-btn-luxury inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] bg-[#0E849A] text-white px-6 py-3.5 rounded-md hover:bg-[#14A3BA] transition-colors shrink-0"
          >
            <span>Book On-Site Workflow Study</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 6 Core CRM / ERP Modules */}
        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {unifiedModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div key={mod.title} className="nq-glass nq-lift rounded-xl p-6 flex items-start gap-4">
                <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.26)] flex items-center justify-center text-[#22C7D6] shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-[17px] font-medium text-[#EAF2F6] mb-1.5">{mod.title}</h3>
                  <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{mod.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Institutional Management Verticals */}
        <div data-reveal="">
          <div className="mb-6">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-2">
              Industry Management Platforms
            </span>
            <h2 className="text-[24px] md:text-[30px] font-display font-light text-[#EAF2F6]">
              Dedicated Software for Schools, Hospitals, Hotels &amp; Trade
            </h2>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {managementVerticals.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="nq-glass rounded-2xl p-6 border-t-2 border-t-[#0E849A]">
                  <Icon className="w-6 h-6 text-[#22C7D6] mb-3" />
                  <h3 className="text-[18px] font-display font-light text-[#EAF2F6] mb-2">
                    {v.title}
                  </h3>
                  <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Software Offering Cards */}
        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl p-6 border flex flex-col justify-between ${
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
                <ul className="space-y-2 text-[13.5px] text-[#8BA7BA] mb-6">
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
      <ServiceFAQAccordion faqs={service.faqs} title="CRM, ERP & Software FAQs" />

      {/* 10 & 12. Related Services & Preselected Enquiry CTA */}
      <ServiceRelatedAndCTA service={service} />
    </main>
  );
}
