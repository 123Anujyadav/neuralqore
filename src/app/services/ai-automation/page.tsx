import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquare, Bot, Workflow, FileCheck2, BellRing, PlugZap, UserCheck, CheckCircle2, ArrowRight } from "lucide-react";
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

const service = SERVICES.find((s) => s.slug === "ai-automation")!;

export const metadata: Metadata = buildRouteMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

const workflowSteps = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Customer Messages Anytime",
    desc: "Enquiries arrive on WhatsApp or your website in the evening, on weekends, or during peak hours.",
  },
  {
    step: "02",
    icon: Bot,
    title: "Chatbot & AI Assistant Responds",
    desc: "Answers common product, timing, and service questions immediately using your verified business information.",
  },
  {
    step: "03",
    icon: PlugZap,
    title: "Synced to Website, App & CRM",
    desc: "Forms, contact details, and intent are automatically captured into your CRM without manual copy-paste.",
  },
  {
    step: "04",
    icon: UserCheck,
    title: "Clean Handover to Your Team",
    desc: "Staff pick up complex or high-value conversations seamlessly, backed by automated reminders and reports.",
  },
];

const practicalCapabilities = [
  { icon: MessageSquare, title: "WhatsApp Chatbots", desc: "Handle common customer enquiries, bookings, and lead capture directly on WhatsApp." },
  { icon: Bot, title: "Website Chatbots", desc: "Guide visitors to the right service or product and capture enquiries 24/7." },
  { icon: UserCheck, title: "AI Customer-Support Assistants", desc: "Support both customers and internal staff with reliable escalation rules." },
  { icon: Workflow, title: "Business Workflow Automation", desc: "Remove repetitive manual data entry between tools and spreadsheets." },
  { icon: BellRing, title: "Automated Reports & Reminders", desc: "Scheduled daily summaries, payment/appointment reminders, and follow-up alerts." },
  { icon: FileCheck2, title: "Form Automation & CRM Sync", desc: "Route website, mobile app, and chat forms straight into your CRM pipeline." },
];

export default function AiAutomationPage() {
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
        heroTag="Service 04 of 05 · Applied AI"
        accentBadge="Works on WhatsApp & Website"
        variant="studio-duo"
      />

      {/* 5–6. Practical AI Pipeline & Automation Capabilities (Distinctive Composition) */}
      <section id="service-capabilities" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22 space-y-12">
        <div data-reveal="">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Practical Business Flow
          </span>
          <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#EAF2F6] mb-3">
            How Practical AI Works in Everyday Operations
          </h2>
          <p className="text-[15px] text-[#8BA7BA] max-w-[740px] mb-8">
            No exaggerated hype — we implement dependable chatbots, support assistants, and workflow automation focused on faster customer replies and fewer manual tasks.
          </p>

          {/* 4-Node Practical Workflow Diagram */}
          <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflowSteps.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.step}
                  className="relative nq-glass nq-lift rounded-2xl p-6 border-t-2 border-t-[#22C7D6]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.28)] flex items-center justify-center text-[#22C7D6]">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6A76A]">
                      {node.step}
                    </span>
                  </div>
                  <h3 className="text-[17.5px] font-medium text-[#EAF2F6] mb-2">{node.title}</h3>
                  <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{node.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6 Practical AI & Automation Modules */}
        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {practicalCapabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="nq-glass nq-lift rounded-xl p-6 flex items-start gap-4">
                <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.24)] flex items-center justify-center text-[#22C7D6] shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-[16.5px] font-medium text-[#EAF2F6] mb-1.5">{keepCompounds(cap.title)}</h3>
                  <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 AI & Automation Offerings */}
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
      <ServiceFAQAccordion faqs={service.faqs} title="AI & Automation FAQs" />

      {/* 10 & 12. Related Services & Preselected Enquiry CTA */}
      <ServiceRelatedAndCTA service={service} />
    </main>
  );
}
