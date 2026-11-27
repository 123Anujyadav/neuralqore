import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, Cpu, Building2, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFAQAccordion from "@/components/services/ServiceFAQAccordion";
import ServiceStructuredData from "@/components/services/ServiceStructuredData";
import {
  OFFERING_PILLARS,
  CLIENT_VALUE_LAYERS,
  SERVICES,
  SERVICES_HUB_DIFFERENTIATORS,
  SERVICES_HUB_FAQS,
} from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { CLIENT_SIX_STEPS, TYPICAL_TIMELINES } from "@/data/process";
import { CORE_CAPABILITIES } from "@/data/company";
import { buildRouteMetadata } from "@/lib/seo";
import { CinematicReveal, SpotlightSurface } from "@/components/motion/CinematicPrimitives";
import { keepCompounds } from "@/lib/typography";

export const metadata: Metadata = buildRouteMetadata({
  title: "Services & Digital Solutions",
  description:
    "Explore NEURALQORE's five core service areas: Website Development, Mobile App Development, CRM/ERP & Business Software, AI & Automation, and Digital Marketing & Support.",
  path: "/services",
  ogTitle: "Services & Digital Solutions | NEURALQORE",
  ogDescription:
    "End-to-end websites, mobile apps, CRM/ERP software, AI automation, and digital marketing & maintenance built under one roof.",
});

const techStacksByDomain = [
  { group: "Web & Frontend", items: ["Next.js", "React", "TypeScript", "JavaScript"] },
  { group: "Backend & APIs", items: ["Python", "FastAPI", "Node.js", "Java", "Django"] },
  { group: "Mobile & Cross-Platform", items: ["Android", "iOS", "Store Publishing", "Real-Time Sync"] },
  { group: "Data, Cloud & AI", items: ["PostgreSQL", "MongoDB", "AWS", "Docker", "PyTorch", "LLMs"] },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#061322] text-[#E8F0F4]">
      <ServiceStructuredData breadcrumbs={[{ name: "Services", path: "/services" }]} />

      {/* 1. Premium Services Hero */}
      <PageHero
        eyebrow="Our Offering — Software • Services • Hosting & Support"
        title="End-to-End Digital Services"
        accentWord="Under One Roof."
        description="NEURALQORE designs, builds, launches, and supports websites, mobile apps, CRM/ERP software, AI automation, and digital growth systems — tailored to how your business actually works."
        breadcrumbs={[{ label: "Services" }]}
        primaryCta={{ label: "Book Free Consultation", href: "/contact" }}
        secondaryCta={{ label: "Explore 5 Service Lines", href: "#service-cards" }}
        badge="3 Months Free Maintenance"
      />

      {/* 2. Introduction to Engineering Capabilities & Client Value-Add */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <CinematicReveal className="max-w-[780px] mb-12">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-3">
            Engineering &amp; Delivery Foundation
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#E8F0F4] leading-[1.04] mb-4">
            Software, Implementation Services &amp; Ongoing Support
          </h2>
          <p className="text-[15.5px] md:text-[16.5px] text-[#B8C5D0] leading-relaxed">
            Every engagement combines practical software engineering with hands-on onboarding, store publishing, domain and hosting setup, and local support.
          </p>
        </CinematicReveal>

        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {OFFERING_PILLARS.map((pillar, i) => (
            <SpotlightSurface key={pillar.title} className="nq-luxury-card nq-lift rounded-2xl p-7 border-t-2 border-t-[#22C7D6]">
              <div className="font-mono text-[11px] text-[#C6A76A] mb-2">PILLAR 0{i + 1}</div>
              <h3 className="text-[22px] font-display font-light text-[#E8F0F4] mb-3">{pillar.title}</h3>
              <p className="text-[14px] text-[#B8C5D0] leading-relaxed">{pillar.desc}</p>
            </SpotlightSurface>
          ))}
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_VALUE_LAYERS.map((layer) => (
            <SpotlightSurface key={layer.layer} className="nq-luxury-card nq-lift rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-1">
                <Layers className="w-4 h-4 text-[#22C7D6]" />
                <h3 className="text-[17px] font-medium text-[#E8F0F4]">{keepCompounds(layer.layer)}</h3>
              </div>
              <p className="text-[12.5px] text-[#B8C5D0] mb-4">{layer.subtitle}</p>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] font-mono text-[#22C7D6] bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] px-3 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightSurface>
          ))}
        </div>
      </section>

      {/* 3. Five Major Service Categories + 4. Individual Service Overview Cards */}
      <section id="service-cards" className="bg-[#0B2239]/38 border-y border-[rgba(34,199,214,0.12)] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <CinematicReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-3">
                Five Service Categories
              </span>
              <h2 className="text-[clamp(1.9rem,4.2vw,3.3rem)] font-display font-light text-[#E8F0F4] leading-[1.02]">
                Choose the Right Capability for Your Business
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="text-[11px] font-mono uppercase tracking-wider px-3.5 py-2 rounded-full bg-[#061322]/85 border border-[rgba(34,199,214,0.2)] text-[#E8F0F4] hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
                >
                  {s.num} · {s.shortTitle}
                </Link>
              ))}
            </div>
          </CinematicReveal>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <SpotlightSurface
                key={service.slug}
                className="group nq-luxury-card nq-lift rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-[195px] w-full bg-[#061322] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 440px"
                      className="object-cover opacity-95 group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/40 to-transparent" />
                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                      <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#C6A76A] bg-[#061322]/85 px-3 py-1 rounded-sm border border-[rgba(198,167,106,0.28)]">
                        {service.num} / 05
                      </span>
                      <span className="text-[10.5px] text-[#E8F0F4] bg-[#061322]/85 px-3 py-1 rounded-sm border border-[rgba(232,240,244,0.14)]">
                        {service.timeline}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-7">
                    <h3 className="text-[22px] font-display font-light text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed mb-5">
                      {service.tagline}
                    </p>
                    <ul className="space-y-1.5 text-[12.5px] text-[#E8F0F4]/88 mb-6">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#22C7D6] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 md:px-7 pb-6 pt-4 border-t border-[rgba(184,197,208,0.12)] flex items-center justify-between gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.contactKey}`}
                    className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#B8C5D0] hover:text-[#22C7D6] transition-colors"
                  >
                    Enquire →
                  </Link>
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What Makes Our Approach Different — Light Architectural Band */}
      <section className="bg-[#F4F7FA] text-[#061322] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <CinematicReveal className="max-w-[740px] mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                The NEURALQORE Difference
              </span>
            </div>
            <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#061322]">
              What Makes Our Engineering &amp; Service Model Different
            </h2>
          </CinematicReveal>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES_HUB_DIFFERENTIATORS.map((item) => (
              <div key={item.num} className="nq-paper-card nq-lift rounded-xl p-6 md:p-7">
                <div className="text-[11px] font-medium tracking-[0.18em] text-[#0E849A] mb-3">{item.num}</div>
                <h3 className="text-[19px] font-display font-light text-[#061322] mb-2">{item.title}</h3>
                <p className="text-[13.5px] text-[#455A6C] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Industries and Business Use Cases */}
      <section className="bg-[#0B2239]/35 border-y border-[rgba(34,199,214,0.12)] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-2">
                Industries &amp; Use Cases
              </span>
              <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#E8F0F4]">
                Who We Build For
              </h2>
            </div>
            <Link
              href="/industries"
              className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
            >
              View Full Industries Guide →
            </Link>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((sector) => (
              <SpotlightSurface key={sector.name} className="nq-luxury-card nq-lift rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4 text-[#22C7D6]" />
                    <h3 className="text-[16px] font-medium text-[#E8F0F4]">{sector.name}</h3>
                  </div>
                  <p className="text-[12.5px] text-[#B8C5D0] leading-relaxed mb-4">{sector.summary}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sector.recommendedSolutions.map((sol) => (
                    <span
                      key={sol}
                      className="text-[10px] font-mono text-[#22C7D6] bg-[#061322]/85 border border-[rgba(34,199,214,0.16)] px-2.5 py-0.5 rounded-full"
                    >
                      {sol}
                    </span>
                  ))}
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Delivery Methodology */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <div data-reveal="" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-2">
              Delivery Methodology
            </span>
            <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#E8F0F4]">
              Six Clear Steps from Consultation to Support
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {TYPICAL_TIMELINES.map((t) => (
              <span
                key={t.category}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2239] border border-[rgba(34,199,214,0.2)] text-[12px]"
              >
                <Clock className="w-3.5 h-3.5 text-[#C6A76A]" />
                <span className="text-[#B8C5D0]">{t.category}:</span>
                <span className="font-mono text-[#22C7D6]">{t.duration}</span>
              </span>
            ))}
          </div>
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {CLIENT_SIX_STEPS.map((step) => (
            <SpotlightSurface key={step.num} className="nq-luxury-card nq-lift rounded-xl p-5 border-t-2 border-t-[#22C7D6]">
              <div className="font-mono text-[11px] text-[#C6A76A] mb-1.5">{step.num}</div>
              <h3 className="text-[16px] font-medium text-[#E8F0F4] mb-1.5">{step.title}</h3>
              <p className="text-[12.5px] text-[#B8C5D0] leading-relaxed">{step.desc}</p>
            </SpotlightSurface>
          ))}
        </div>
      </section>

      {/* 8. Relevant Technology Capabilities */}
      <section className="bg-[#0B2239]/40 border-y border-[rgba(34,199,214,0.12)] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <div data-reveal="">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-2">
              Technology Capabilities
            </span>
            <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#E8F0F4] mb-3">
              Built with Modern, Maintainable Architecture
            </h2>
            <p className="text-[15px] text-[#B8C5D0] max-w-[700px]">
              Every solution combines proven engineering practices with modern AI, web, mobile, and cloud infrastructure.
            </p>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {techStacksByDomain.map((stack) => (
              <SpotlightSurface key={stack.group} className="nq-luxury-card nq-lift rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Cpu className="w-4 h-4 text-[#22C7D6]" />
                  <h3 className="text-[16px] font-medium text-[#E8F0F4]">{stack.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11.5px] font-mono text-[#E8F0F4]/90 bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightSurface>
            ))}
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_CAPABILITIES.map((cap) => (
              <div key={cap.title} className="rounded-xl bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] p-5">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[#C6A76A] mb-1.5">
                  {cap.tag}
                </div>
                <h3 className="text-[15.5px] font-medium text-[#E8F0F4] mb-1.5">{cap.title}</h3>
                <p className="text-[12.5px] text-[#B8C5D0] leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <ServiceFAQAccordion faqs={SERVICES_HUB_FAQS} title="Common Questions About Our Services" />

      {/* 10. Strong Project Consultation CTA */}
      <section className="bg-[#0B2239]/55 border-t border-[rgba(34,199,214,0.16)] py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="nq-luxury-card rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[660px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
                Free Consultation &amp; Fixed Quote
              </span>
              <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] font-display font-light text-[#E8F0F4] leading-tight mb-3">
                Let&apos;s Recommend the Right Solution for Your Business
              </h2>
              <p className="text-[15px] text-[#B8C5D0] leading-relaxed">
                Share your requirements and our team will prepare a clear scope, realistic delivery timeline, and fixed quote — backed by 3 months of free maintenance on every project.
              </p>
            </div>
            <Link
              href="/contact"
              className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-8 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_12px_30px_rgba(14,132,154,0.34)] shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
