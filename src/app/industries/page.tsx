import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Smartphone, Database, Bot, Workflow, LifeBuoy } from "lucide-react";
import { INDUSTRIES, CROSS_INDUSTRY_CAPABILITIES } from "@/data/industries";
import IndustryExplorer from "@/components/industries/IndustryExplorer";
import IndustriesHeroVideoBackground from "@/components/industries/IndustriesHeroVideoBackground";
import BreadcrumbStructuredData from "@/components/shared/BreadcrumbStructuredData";
import { buildRouteMetadata } from "@/lib/seo";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

export const metadata: Metadata = buildRouteMetadata({
  title: "Industries & Digital Capabilities",
  description:
    "Explore how NEURALQORE supports healthcare, hospitality, education, retail & e-commerce, real estate, and startups with tailored websites, apps, CRM/ERP, and AI.",
  path: "/industries",
  ogTitle: "Industries We Serve | NEURALQORE",
  ogDescription:
    "Software, automation, and AI capabilities engineered for shops, Banarasi saree sellers, clinics, hotels, schools, and growing teams.",
});

const capIcons = [Globe, Smartphone, Database, Bot, Workflow, LifeBuoy];

export default function IndustriesPage() {
  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <BreadcrumbStructuredData
        pageName="Industries & Business Environments"
        pagePath="/industries"
        description="Industries NEURALQORE can support with websites, mobile apps, CRM/ERP software, and practical AI automation."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
      />

      {/* 1. Editorial Sector Hero */}
      <section className="relative min-h-[68svh] flex items-center pt-[128px] md:pt-[148px] pb-16 md:pb-22 bg-[#061322] border-b border-[rgba(232,240,244,0.08)] overflow-hidden">
        <IndustriesHeroVideoBackground />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full z-10">
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-7 flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]/80">
            <Link href="/" className="hover:text-[#E8F0F4] transition-colors">
              Home
            </Link>
            <span className="text-[#C6A76A]/65">/</span>
            <span className="text-[#E8F0F4]">Industries</span>
          </nav>

          <div className="max-w-[840px]">
            <div style={motionDelay(0.08)} className="nq-intro inline-flex items-center gap-3 mb-6">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] uppercase">
                Industries &amp; Sector Capabilities
              </span>
            </div>

            <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.35rem,5.2vw,4.35rem)] font-display font-light leading-[1.03] tracking-[-0.028em] text-[#EAF2F6] mb-6">
              Technology that moves{" "}
              <span className="italic font-normal text-[#C6A76A]">industries forward.</span>
            </h1>

            <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.68] text-[#8BA7BA] max-w-[680px] mb-9">
              Software, automation, and AI deliver real value only when tailored to how an industry actually operates — from Varanasi retail shops, saree sellers, clinics, schools, and hotels to scalable digital startups.
            </p>

            <div style={motionDelay(0.44)} className="nq-intro flex flex-wrap items-center gap-4">
              <a
                href="#industry-explorer"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
              >
                <span>Explore Industry Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.13em] text-[#EAF2F6] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
              >
                Discuss Your Requirements
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Industry Showcase — Light Editorial Paper Band */}
      <section className="bg-[#F4F7FA] text-[#061322] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="max-w-[780px] mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                Who We Support
              </span>
            </div>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-display font-light text-[#061322] mb-3">
              Sectors &amp; Potential Software Applications
            </h2>
            <p className="text-[15.5px] text-[#455A6C] leading-relaxed">
              The sectors we serve — and how our software, web, mobile, and AI capabilities apply to each.
            </p>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((sector) => (
              <Link
                key={sector.slug}
                href={sector.href}
                className="group nq-paper-card nq-lift rounded-xl p-6 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E849A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#0E849A]">
                      {sector.categoryGroup}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#0E849A]/70 group-hover:text-[#0E849A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>
                  <h3 className="text-[19px] font-display font-light text-[#061322] group-hover:text-[#0E849A] transition-colors mb-2">
                    {sector.name}
                  </h3>
                  <p className="text-[13px] text-[#455A6C] leading-relaxed mb-4">{sector.summary}</p>
                </div>
                <div className="space-y-3 pt-3 border-t border-[#DCE4EC]">
                  <div className="flex flex-wrap gap-1.5">
                    {sector.recommendedSolutions.map((sol) => (
                      <span
                        key={sol}
                        className="text-[10.5px] text-[#061322]/85 bg-[#F4F7FA] border border-[#DCE4EC] px-2.5 py-0.5 rounded-sm"
                      >
                        {sol}
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E849A] flex items-center gap-1">
                    <span>Explore Sector</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3 & 4. Interactive Industry Explorer + Solution Architecture Diagram */}
      <section
        id="industry-explorer"
        className="bg-[#0B2239]/45 border-y border-[rgba(34,199,214,0.12)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <div data-reveal="" className="max-w-[780px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
              Interactive Industry Explorer
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
              Select a Sector to Explore Challenges &amp; Solutions
            </h2>
            <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
              See typical operational challenges, potential software and AI solutions, and the NEURALQORE services aligned with each sector.
            </p>
          </div>

          <IndustryExplorer />
        </div>
      </section>

      {/* 5. Cross-Industry Capabilities */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22 space-y-10">
        <div data-reveal="" className="max-w-[760px]">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Cross-Industry Capabilities
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-display font-light text-[#EAF2F6] mb-3">
            Core Engineering Pillars Across Every Sector
          </h2>
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CROSS_INDUSTRY_CAPABILITIES.map((cap, idx) => {
            const Icon = capIcons[idx] || Globe;
            return (
              <Link
                key={cap.title}
                href={cap.href}
                className="group nq-glass rounded-2xl p-6 hover:border-[rgba(34,199,214,0.42)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.26)] flex items-center justify-center text-[#22C7D6] mb-4">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-[19px] font-display font-light text-[#EAF2F6] group-hover:text-[#22C7D6] transition-colors mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-[13.5px] text-[#8BA7BA] leading-relaxed mb-4">{cap.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#22C7D6]">
                  <span>Explore Capability</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="bg-[#0B2239]/65 border-t border-[rgba(34,199,214,0.16)] py-16 md:py-22">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="nq-glass rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[680px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-3">
                Free Sector Consultation
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-tight mb-3">
                YOUR INDUSTRY. YOUR CHALLENGE. OUR ENGINEERING.
              </h2>
              <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
                Tell us what your organisation runs and we will recommend a practical software, web, mobile, or AI architecture tailored to your daily workflow.
              </p>
            </div>
            <Link
              href="/contact?service=general-consultation"
              className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-8 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)] shrink-0"
            >
              <span>Consult With Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
