import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles, Activity, Mic, LayoutDashboard } from "lucide-react";
import { PRODUCT_VIDEO_SLOTS } from "@/data/products";
import CinematicMediaBackdrop from "@/components/products/CinematicMediaBackdrop";
import ParentArchitectureDiagram from "@/components/products/ParentArchitectureDiagram";
import EngineeringPhilosophyShowcase from "@/components/products/EngineeringPhilosophyShowcase";
import ProductStructuredData from "@/components/products/ProductStructuredData";
import { buildRouteMetadata } from "@/lib/seo";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

export const metadata: Metadata = buildRouteMetadata({
  title: "Products Ecosystem — Lily AI & MedBridge",
  description:
    "Discover intelligent products engineered by NEURALQORE to simplify experiences, connect systems, and transform how people work — featuring Lily AI and MedBridge.",
  path: "/products",
  ogTitle: "Products Ecosystem — Lily AI & MedBridge | NEURALQORE",
  ogDescription:
    "NEURALQORE builds intelligent software products including Lily AI (AI voice assistant) and MedBridge (healthcare management platform).",
});

function hasVideoAsset(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath.replace(/^\//, "")));
  } catch {
    return false;
  }
}

export default function ProductsPage() {
  const videoSlot = PRODUCT_VIDEO_SLOTS.neuralqore;
  const hasVideo = hasVideoAsset(videoSlot.publicVideoPath);

  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <ProductStructuredData
        pageName="NEURALQORE Products Ecosystem"
        pagePath="/products"
        description="Discover intelligent products engineered by NEURALQORE — Lily AI and MedBridge."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />

      {/* Section 1: Cinematic Product Hero */}
      <section className="relative min-h-[78svh] flex items-center pt-[120px] md:pt-[140px] pb-18 md:pb-24 bg-[#061322] border-b border-[rgba(34,199,214,0.16)] overflow-hidden">
        <CinematicMediaBackdrop
          posterSrc={videoSlot.posterImagePath}
          posterAlt="NEURALQORE neural network product ecosystem atmosphere"
          videoSrc={videoSlot.publicVideoPath}
          hasLocalVideo={hasVideo}
          variant="neural"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full z-10">
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-6 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#8BA7BA]">
            <Link href="/" className="hover:text-[#22C7D6] transition-colors">
              Home
            </Link>
            <span className="text-[#8BA7BA]/40">/</span>
            <span className="text-[#22C7D6]">Products</span>
          </nav>

          <div className="max-w-[820px]">
            <div style={motionDelay(0.08)} className="nq-intro inline-flex items-center gap-3 mb-6">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] uppercase">
                NEURALQORE · Intelligence · Reimagined
              </span>
            </div>

            <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.4rem,5.4vw,4.5rem)] font-display font-light leading-[1.02] tracking-[-0.03em] text-[#EAF2F6] mb-6">
              INTELLIGENCE, BUILT INTO{" "}
              <span className="text-[#22C7D6]">PRODUCTS.</span>
            </h1>

            <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.68] text-[#8BA7BA] max-w-[660px] mb-9">
              Discover intelligent products engineered by NEURALQORE to simplify experiences, connect systems, and transform how people work.
            </p>

            <div style={motionDelay(0.44)} className="nq-intro flex flex-wrap items-center gap-4">
              <Link
                href="/products/lily-ai"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-all duration-200 shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Lily AI</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products/medbridge"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-mono font-medium tracking-[0.14em] uppercase text-[#EAF2F6] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.3)] px-7 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-all duration-200"
              >
                <Activity className="w-4 h-4 text-[#22C7D6]" />
                <span>Explore MedBridge</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Parent Company Architecture */}
      <section id="ecosystem-architecture" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div data-reveal="" className="max-w-[760px] mb-10">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Parent-Company Architecture
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-[1.04] mb-3">
            NEURALQORE → Lily AI &amp; MedBridge
          </h2>
          <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
            NEURALQORE is the parent technology company behind both product ventures — providing unified cloud infrastructure, AI engineering, interface craft, and ongoing lifecycle support.
          </p>
        </div>

        <ParentArchitectureDiagram defaultFocus="parent" />
      </section>

      {/* Section 3: Featured Product Showcases */}
      <section id="featured-products" className="bg-[#0B2239]/40 border-y border-[rgba(34,199,214,0.12)] py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-12">
          <div data-reveal="" className="max-w-[760px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
              Featured Products
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6]">
              Two Distinct Products. One Engineering Foundation.
            </h2>
          </div>

          {/* Showcase 1: Lily AI */}
          <div data-reveal="" className="nq-glass rounded-2xl overflow-hidden border border-[rgba(34,199,214,0.24)] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#22C7D6] bg-[#061322]/85 px-3 py-1 rounded-full border border-[rgba(34,199,214,0.24)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    A NEURALQORE Product
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#8BA7BA] px-2.5 py-1 rounded-full border border-[rgba(34,199,214,0.16)]">
                    Voice AI Concept
                  </span>
                </div>

                <h3 className="text-[30px] md:text-[38px] font-display font-light text-[#EAF2F6] mb-3">
                  Lily AI
                </h3>
                <p className="text-[15px] text-[#8BA7BA] leading-relaxed mb-6">
                  An AI-powered voice assistant and conversational agent concept designed to make spoken interactions, customer guidance, and everyday workflows feel effortless.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  <div className="nq-inset rounded-xl bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] p-4">
                    <div className="font-mono text-[10px] text-[#22C7D6] uppercase mb-1">
                      Voice Waveform UX
                    </div>
                    <p className="text-[12.5px] text-[#8BA7BA]">
                      Responsive acoustic feedback &amp; conversational voice-state transitions.
                    </p>
                  </div>
                  <div className="nq-inset rounded-xl bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] p-4">
                    <div className="font-mono text-[10px] text-[#22C7D6] uppercase mb-1">
                      Workflow Concept
                    </div>
                    <p className="text-[12.5px] text-[#8BA7BA]">
                      Structured around NEURALQORE&apos;s connected web, app &amp; CRM systems.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/products/lily-ai"
                  className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.15em] bg-[#0E849A] text-white px-6 py-3.5 rounded-md hover:bg-[#14A3BA] transition-colors"
                >
                  <span>Explore Lily AI</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Lily AI Editorial Showcase Panel */}
            <div data-reveal="image" className="lg:col-span-6 relative min-h-[320px] bg-[#061322] p-6 md:p-8 flex flex-col justify-between">
              <Image
                src="/products/lily-ai-voice-backdrop.jpg"
                alt="Lily AI voice waveform atmosphere"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/45 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#C6A76A] bg-[#061322]/85 px-3 py-1 rounded-sm border border-[rgba(198,167,106,0.28)]">
                  Voice Assistant Concept
                </span>
                <Mic className="w-4 h-4 text-[#22C7D6]" />
              </div>

              <div className="relative z-10 nq-glass nq-glass-media rounded-xl p-5 border border-[rgba(34,199,214,0.24)] mt-auto">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-[#0E849A]/30 border border-[#22C7D6]/45 flex items-center justify-center text-[#22C7D6]">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13.5px] font-medium text-[#EAF2F6]">
                      Conversational Voice Interface
                    </div>
                    <div className="font-mono text-[10px] text-[#8BA7BA]">
                      Interactive Waveform • Multilingual Concept
                    </div>
                  </div>
                </div>
                <div className="nq-bars flex items-end gap-1.5 h-8" aria-hidden="true">
                  {[28, 52, 78, 44, 92, 65, 84, 48, 70, 38, 60, 32].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-full bg-gradient-to-t from-[#0E849A] to-[#22C7D6]"
                      style={{ height: `${h}%`, opacity: 0.85, ["--nq-i" as string]: i }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Showcase 2: MedBridge */}
          <div data-reveal="" className="nq-glass rounded-2xl overflow-hidden border border-[rgba(34,199,214,0.24)] grid grid-cols-1 lg:grid-cols-12">
            {/* MedBridge Editorial Showcase Panel */}
            <div data-reveal="image" className="lg:col-span-6 order-2 lg:order-1 relative min-h-[320px] bg-[#061322] p-6 md:p-8 flex flex-col justify-between">
              <Image
                src="/products/medbridge-clinical-backdrop.jpg"
                alt="MedBridge connected healthcare technology atmosphere"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/45 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#C6A76A] bg-[#061322]/85 px-3 py-1 rounded-sm border border-[rgba(198,167,106,0.28)]">
                  Healthcare Platform Concept
                </span>
                <LayoutDashboard className="w-4 h-4 text-[#22C7D6]" />
              </div>

              <div className="relative z-10 nq-glass nq-glass-media rounded-xl p-5 border border-[rgba(34,199,214,0.24)] mt-auto space-y-3">
                <div className="font-mono text-[10px] text-[#22C7D6] uppercase tracking-wider">
                  Conceptual Workflow Layers
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono text-[#EAF2F6]">
                  <div className="rounded-lg bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] py-2 px-2">
                    Patient Flow
                  </div>
                  <div className="rounded-lg bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] py-2 px-2">
                    Care Admin
                  </div>
                  <div className="rounded-lg bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] py-2 px-2">
                    Reports
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 p-7 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#22C7D6] bg-[#061322]/85 px-3 py-1 rounded-full border border-[rgba(34,199,214,0.24)]">
                    <Activity className="w-3.5 h-3.5" />
                    Built by NEURALQORE
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#8BA7BA] px-2.5 py-1 rounded-full border border-[rgba(34,199,214,0.16)]">
                    Healthcare Platform Concept
                  </span>
                </div>

                <h3 className="text-[30px] md:text-[38px] font-display font-light text-[#EAF2F6] mb-3">
                  MedBridge
                </h3>
                <p className="text-[15px] text-[#8BA7BA] leading-relaxed mb-6">
                  A healthcare management platform designed to bring digital healthcare workflows — patient management, scheduling, administrative operations, and reporting — into a more connected experience.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  <div className="nq-inset rounded-xl bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] p-4">
                    <div className="font-mono text-[10px] text-[#22C7D6] uppercase mb-1">
                      Connected Workflows
                    </div>
                    <p className="text-[12.5px] text-[#8BA7BA]">
                      Patient intake, appointments, records, and institutional reporting concepts.
                    </p>
                  </div>
                  <div className="nq-inset rounded-xl bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] p-4">
                    <div className="font-mono text-[10px] text-[#22C7D6] uppercase mb-1">
                      Trustworthy Design
                    </div>
                    <p className="text-[12.5px] text-[#8BA7BA]">
                      Calm clinical interface architecture built for staff clarity and speed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/products/medbridge"
                  className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.15em] bg-[#0E849A] text-white px-6 py-3.5 rounded-md hover:bg-[#14A3BA] transition-colors"
                >
                  <span>Explore MedBridge</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Engineering Philosophy */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div data-reveal="" className="max-w-[760px] mb-10">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Engineering Philosophy
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
            How NEURALQORE Engineers Every Product
          </h2>
          <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
            Select a principle to see how NEURALQORE builds durable, human-centred digital products.
          </p>
        </div>

        <EngineeringPhilosophyShowcase />
      </section>

      {/* Section 5: Final CTA */}
      <section className="bg-[#0B2239]/65 border-t border-[rgba(34,199,214,0.16)] py-16 md:py-22">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="nq-glass rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[680px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-3">
                NEURALQORE Ecosystem
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-tight mb-3">
                THE NEXT GENERATION OF INTELLIGENCE STARTS HERE.
              </h2>
              <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
                Explore Lily AI and MedBridge, or partner with NEURALQORE to build a custom intelligent product tailored to your organisation.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <a
                href="#featured-products"
                className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#EAF2F6] border border-[rgba(34,199,214,0.3)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
              >
                Explore Our Products
              </a>
              <Link
                href="/contact"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
