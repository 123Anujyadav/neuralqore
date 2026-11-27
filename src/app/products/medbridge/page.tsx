import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Activity, LayoutDashboard, AlertCircle, Building2, Stethoscope } from "lucide-react";
import {
  CHILD_PRODUCTS,
  MEDBRIDGE_CAPABILITY_GROUPS,
  PRODUCT_VIDEO_SLOTS,
} from "@/data/products";
import CinematicMediaBackdrop from "@/components/products/CinematicMediaBackdrop";
import MedBridgeWorkflowShowcase from "@/components/products/MedBridgeWorkflowShowcase";
import ParentArchitectureDiagram from "@/components/products/ParentArchitectureDiagram";
import ProductStructuredData from "@/components/products/ProductStructuredData";
import { buildRouteMetadata } from "@/lib/seo";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

const product = CHILD_PRODUCTS.find((p) => p.slug === "medbridge")!;

export const metadata: Metadata = buildRouteMetadata({
  title: "MedBridge — Healthcare Platform by NEURALQORE",
  description:
    "MedBridge is a healthcare management platform built by NEURALQORE to bring digital healthcare workflows into a more connected experience.",
  path: "/products/medbridge",
  ogTitle: "MedBridge — Built by NEURALQORE",
  ogDescription: product.summary,
});

function hasVideoAsset(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath.replace(/^\//, "")));
  } catch {
    return false;
  }
}

export default function MedBridgePage() {
  const videoSlot = PRODUCT_VIDEO_SLOTS.medbridge;
  const hasVideo = hasVideoAsset(videoSlot.publicVideoPath);

  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <ProductStructuredData
        pageName="MedBridge"
        pagePath="/products/medbridge"
        description={product.summary}
        productName="MedBridge"
        productCategory="Healthcare Management Software"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "MedBridge", path: "/products/medbridge" },
        ]}
      />

      {/* Section 1: Premium Healthcare Hero */}
      <section className="relative min-h-[82svh] flex items-center pt-[120px] md:pt-[140px] pb-18 md:pb-24 bg-[#061322] border-b border-[rgba(34,199,214,0.16)] overflow-hidden">
        <CinematicMediaBackdrop
          posterSrc={videoSlot.posterImagePath}
          posterAlt="MedBridge connected digital healthcare platform visualization"
          videoSrc={videoSlot.publicVideoPath}
          hasLocalVideo={hasVideo}
          variant="clinical"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full z-10">
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-6 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#8BA7BA]">
            <Link href="/" className="hover:text-[#22C7D6] transition-colors">
              Home
            </Link>
            <span className="text-[#8BA7BA]/40">/</span>
            <Link href="/products" className="hover:text-[#22C7D6] transition-colors">
              Products
            </Link>
            <span className="text-[#8BA7BA]/40">/</span>
            <span className="text-[#22C7D6]">MedBridge</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div style={motionDelay(0.08)} className="nq-intro flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2239]/90 border border-[rgba(34,199,214,0.28)] text-[10.5px] font-mono tracking-[0.18em] text-[#22C7D6] uppercase">
                  <Activity className="w-3.5 h-3.5" />
                  <span>{product.parentAttribution}</span>
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#061322]/85 border border-[rgba(34,199,214,0.2)] text-[10.5px] font-mono text-[#8BA7BA] uppercase">
                  {product.status}
                </span>
              </div>

              <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.4rem,5.2vw,4.3rem)] font-display font-light leading-[1.02] tracking-[-0.03em] text-[#EAF2F6] mb-6">
                CONNECTED HEALTHCARE.{" "}
                <span className="text-[#22C7D6]">BETTER EXPERIENCES.</span>
              </h1>

              <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.68] text-[#8BA7BA] max-w-[610px] mb-9">
                {product.summary}
              </p>

              <div style={motionDelay(0.44)} className="nq-intro flex flex-wrap items-center gap-4">
                <a
                  href="#dashboard-showcase"
                  className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Explore Dashboard Concept</span>
                </a>
                <Link
                  href="/contact?product=medbridge"
                  className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.13em] text-[#EAF2F6] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
                >
                  <span>Contact NEURALQORE</span>
                </Link>
              </div>
            </div>

            {/* Right Clinical Architecture Overview Card */}
            <div style={motionDelay(0.36)} className="nq-intro lg:col-span-5">
              <div className="nq-luxury-card nq-glass-media rounded-xl p-6 md:p-7 space-y-5">
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A76A]">
                  <span>Connected Care Architecture</span>
                  <span className="text-[#B8C5D0]">Concept Layout</span>
                </div>

                <div className="space-y-3">
                  {[
                    { title: "Patient & Appointment Flow", tag: "FRONT DESK" },
                    { title: "Clinical Records Structure", tag: "CARE RECORDS" },
                    { title: "Administrative & Reporting Suite", tag: "OPERATIONS" },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="nq-inset rounded-xl bg-[#061322]/90 border border-[rgba(34,199,214,0.16)] p-4 flex items-center justify-between gap-3"
                    >
                      <span className="text-[13.5px] text-[#EAF2F6] font-medium">{item.title}</span>
                      <span className="font-mono text-[9.5px] text-[#22C7D6] bg-[#0B2239] px-2.5 py-1 rounded-full border border-[rgba(34,199,214,0.2)]">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Product Dashboard Showcase + Healthcare Workflow Visualization */}
      <section id="dashboard-showcase" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24 space-y-8">
        <div data-reveal="" className="max-w-[780px]">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Product Dashboard &amp; Workflow Showcase
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
            Connected Healthcare Operations Concept
          </h2>
          <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
            Switch between conceptual dashboard views covering healthcare overview, patient management, appointments, medical records, administrative workflows, and analytics.
          </p>
        </div>

        <MedBridgeWorkflowShowcase />
      </section>

      {/* Section 4: Platform Architecture & Planned Module Areas */}
      <section className="bg-[#0B2239]/40 border-y border-[rgba(34,199,214,0.12)] py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-12">
          <div data-reveal="" className="max-w-[780px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
              Platform Architecture
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
              Built Within the NEURALQORE Ecosystem
            </h2>
            <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
              MedBridge inherits NEURALQORE&apos;s full-stack architecture while organising healthcare workflows into clear, modular operational layers.
            </p>
          </div>

          <ParentArchitectureDiagram defaultFocus="medbridge" />

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEDBRIDGE_CAPABILITY_GROUPS.map((group) => (
              <div key={group.category} className="nq-glass nq-lift rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-[#22C7D6] px-2.5 py-1 rounded-full bg-[#061322]/85 border border-[rgba(34,199,214,0.22)] mb-4">
                    {group.statusLabel}
                  </span>
                  <h3 className="text-[20px] font-display font-light text-[#EAF2F6] mb-2">
                    {group.category}
                  </h3>
                  <p className="text-[13.5px] text-[#8BA7BA] leading-relaxed mb-5">
                    {group.description}
                  </p>
                </div>
                <ul className="space-y-2 pt-4 border-t border-[rgba(34,199,214,0.12)] text-[12.5px] text-[#EAF2F6]/85">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22C7D6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Product Value & Pending Verification Notice */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24 space-y-8">
        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="nq-glass rounded-2xl p-7 md:p-8">
            <div className="flex items-center gap-2.5 mb-3">
              <Stethoscope className="w-5 h-5 text-[#22C7D6]" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#22C7D6]">
                Intended Purpose &amp; Users
              </span>
            </div>
            <h2 className="text-[24px] font-display font-light text-[#EAF2F6] mb-3">
              Designed for Connected Clinical Operations
            </h2>
            <p className="text-[14px] text-[#8BA7BA] leading-relaxed">
              MedBridge is aimed at clinics, hospitals, and healthcare administrative teams seeking to bring fragmented patient intake, appointments, records, and operational reporting into one connected digital platform.
            </p>
          </div>

          <div className="nq-glass rounded-2xl p-7 md:p-8">
            <div className="flex items-center gap-2.5 mb-3">
              <Building2 className="w-5 h-5 text-[#22C7D6]" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#22C7D6]">
                Business Value Focus
              </span>
            </div>
            <h2 className="text-[24px] font-display font-light text-[#EAF2F6] mb-3">
              Reducing Administrative Friction
            </h2>
            <p className="text-[14px] text-[#8BA7BA] leading-relaxed">
              By unifying front-desk scheduling, care workflows, and administrative summaries under one roof, teams spend less time reconciling separate notebooks and spreadsheets and more time coordinating care.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0B2239]/65 border border-[rgba(34,199,214,0.22)] p-6 md:p-8 flex flex-col md:flex-row items-start gap-5">
          <AlertCircle className="w-5 h-5 text-[#22C7D6] shrink-0 mt-0.5" />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#22C7D6] mb-2">
              Verified Specifications Pending Confirmation
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] text-[#8BA7BA]">
              {product.pendingItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22C7D6] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <section className="bg-[#0B2239]/65 border-t border-[rgba(34,199,214,0.16)] py-16 md:py-22">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="nq-glass rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[680px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-3">
                MedBridge · Built by NEURALQORE
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-tight mb-3">
                BUILD A MORE CONNECTED HEALTHCARE EXPERIENCE.
              </h2>
              <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
                Speak with NEURALQORE about MedBridge or custom hospital and clinic software engineered around your operational workflows.
              </p>
            </div>
            <Link
              href="/contact?product=medbridge"
              className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-8 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)] shrink-0"
            >
              <span>Contact NEURALQORE</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
