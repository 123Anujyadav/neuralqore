import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Layers, MonitorSmartphone, CheckSquare, MessageSquareCode } from "lucide-react";
import {
  DETAILED_PROCESS_STAGES,
  COLLABORATION_PRACTICES,
  QUALITY_PRINCIPLES,
} from "@/data/process";
import ProcessTimelineInteractive from "@/components/process/ProcessTimelineInteractive";
import BreadcrumbStructuredData from "@/components/shared/BreadcrumbStructuredData";
import { buildRouteMetadata } from "@/lib/seo";
import { motionDelay } from "@/components/motion/CinematicPrimitives";
import { keepCompounds } from "@/lib/typography";

export const metadata: Metadata = buildRouteMetadata({
  title: "Development Process & Engineering Lifecycle",
  description:
    "How NEURALQORE takes software and AI projects from initial consultation and architecture to testing, deployment, training, and ongoing support.",
  path: "/process",
  ogTitle: "Development Process | NEURALQORE",
  ogDescription:
    "Structured seven-stage software and AI delivery process built around transparency, design approval, and reliable engineering.",
});

const qualityIcons = [ShieldCheck, Layers, MonitorSmartphone, CheckSquare, MessageSquareCode];

export default function ProcessPage() {
  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <BreadcrumbStructuredData
        pageName="NEURALQORE Development Process"
        pagePath="/process"
        description="NEURALQORE's structured software and AI development lifecycle from discovery to training and ongoing support."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ]}
      />

      {/* 1. Editorial Lifecycle Hero */}
      <section className="relative min-h-[68svh] flex items-center pt-[128px] md:pt-[148px] pb-16 md:pb-22 bg-[#061322] border-b border-[rgba(232,240,244,0.08)] overflow-hidden">
        <div className="nq-intro-settle absolute inset-0 pointer-events-none">
          <Image
            src="/images/nq-outcomes-editorial.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-40"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061322] via-[#061322]/85 to-[#061322]/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#061322]/45 via-transparent to-[#061322]" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full z-10">
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-7 flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]/80">
            <Link href="/" className="hover:text-[#E8F0F4] transition-colors">
              Home
            </Link>
            <span className="text-[#C6A76A]/65">/</span>
            <span className="text-[#E8F0F4]">Process</span>
          </nav>

          <div className="max-w-[840px]">
            <div style={motionDelay(0.08)} className="nq-intro inline-flex items-center gap-3 mb-6">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] uppercase">
                NEURALQORE Engineering Lifecycle
              </span>
            </div>

            <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.35rem,5.2vw,4.35rem)] font-display font-light leading-[1.03] tracking-[-0.028em] text-[#EAF2F6] mb-6">
              From vision to{" "}
              <span className="italic font-normal text-[#C6A76A]">intelligent reality.</span>
            </h1>

            <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.68] text-[#8BA7BA] max-w-[660px] mb-9">
              NEURALQORE follows a structured, milestone-driven development process for websites, mobile apps, business software, and AI systems — keeping requirements clear, designs approved upfront, and teams trained at launch.
            </p>

            <div style={motionDelay(0.44)} className="nq-intro flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
              >
                <span>Start a Project Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#interactive-timeline"
                className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.13em] text-[#EAF2F6] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
              >
                Explore 7 Stages
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Process Overview: Connected Visual Lifecycle */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-22">
        <div data-reveal="" className="max-w-[780px] mb-10">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Lifecycle Overview
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-display font-light text-[#EAF2F6] mb-3">
            A Connected Journey Under One Roof
          </h2>
          <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
            Every stage connects cleanly to the next — avoiding hand-off gaps between discovery, UI design, software engineering, testing, launch, and post-launch maintenance. Timelines are scoped transparently per project requirements.
          </p>
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {DETAILED_PROCESS_STAGES.map((stage, idx) => (
            <div
              key={stage.id}
              className="relative nq-glass nq-lift rounded-xl p-4 border-t-2 border-t-[#22C7D6] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] text-[#22C7D6]">{stage.num}</span>
                  {idx < DETAILED_PROCESS_STAGES.length - 1 && (
                    <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-[#22C7D6]/50" />
                  )}
                </div>
                <h3 className="text-[14.5px] font-medium text-[#EAF2F6] mb-1.5">{stage.title}</h3>
              </div>
              <p className="text-[12px] text-[#8BA7BA] leading-relaxed line-clamp-3">
                {stage.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 & 4. Detailed Development Stages + Interactive Process Timeline */}
      <section
        id="interactive-timeline"
        className="bg-[#0B2239]/45 border-y border-[rgba(34,199,214,0.12)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-8">
          <div data-reveal="" className="max-w-[780px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
              Interactive Stage Explorer
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
              Explore Each Stage of Delivery
            </h2>
            <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
              Select any stage below (or navigate with keyboard arrow keys) to review its purpose, engineering activities, deliverables, and expected client involvement.
            </p>
          </div>

          <ProcessTimelineInteractive />
        </div>
      </section>

      {/* 5. Collaboration Model — Light Architectural Paper Band */}
      <section className="bg-[#F4F7FA] text-[#061322] py-18 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <div data-reveal="" className="max-w-[760px]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                Collaboration Model
              </span>
            </div>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-display font-light text-[#061322] mb-3">
              Clear Communication, Approvals &amp; Progress Visibility
            </h2>
            <p className="text-[15.5px] text-[#455A6C] leading-relaxed">
              Built for business owners and operational teams who want clarity at every milestone — not technical black boxes.
            </p>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {COLLABORATION_PRACTICES.map((item, i) => (
              <div key={item.title} className="nq-paper-card nq-lift rounded-xl p-6 md:p-7">
                <div className="text-[11px] font-medium tracking-[0.16em] text-[#0E849A] mb-3">0{i + 1}</div>
                <h3 className="text-[19px] font-display font-light text-[#061322] mb-2">
                  {keepCompounds(item.title)}
                </h3>
                <p className="text-[13.5px] text-[#455A6C] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Quality Principles */}
      <section className="bg-[#0B2239]/40 border-y border-[rgba(34,199,214,0.12)] py-16 md:py-22">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <div data-reveal="" className="max-w-[760px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
              Engineering Standards
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-display font-light text-[#EAF2F6]">
              Quality Principles Built Into Every Release
            </h2>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {QUALITY_PRINCIPLES.map((principle, idx) => {
              const Icon = qualityIcons[idx] || ShieldCheck;
              return (
                <div key={principle.num} className="nq-glass rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="nq-icon-tile w-10 h-10 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.26)] flex items-center justify-center text-[#22C7D6] mb-4">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-[17px] font-medium text-[#EAF2F6] mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-[13px] text-[#8BA7BA] leading-relaxed">{principle.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="bg-[#061322] py-16 md:py-22">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="nq-glass rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[rgba(34,199,214,0.22)]">
            <div className="max-w-[660px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-3">
                Step 01 Starts Here
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-tight mb-3">
                LET&apos;S BUILD SOMETHING MEANINGFUL.
              </h2>
              <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
                Start with a free consultation to map your workflows, scope your solution, and receive a clear, fixed quote.
              </p>
            </div>
            <Link
              href="/contact"
              className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-8 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)] shrink-0"
            >
              <span>Schedule Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
