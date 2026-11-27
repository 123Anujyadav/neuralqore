import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Mic, AlertCircle } from "lucide-react";
import {
  CHILD_PRODUCTS,
  LILY_AI_CAPABILITY_GROUPS,
  PRODUCT_VIDEO_SLOTS,
} from "@/data/products";
import CinematicMediaBackdrop from "@/components/products/CinematicMediaBackdrop";
import LilyVoiceExperience from "@/components/products/LilyVoiceExperience";
import ParentArchitectureDiagram from "@/components/products/ParentArchitectureDiagram";
import ProductStructuredData from "@/components/products/ProductStructuredData";
import { buildRouteMetadata } from "@/lib/seo";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

const product = CHILD_PRODUCTS.find((p) => p.slug === "lily-ai")!;

export const metadata: Metadata = buildRouteMetadata({
  title: "Lily AI — Voice Assistant by NEURALQORE",
  description:
    "Meet Lily AI, an AI-powered voice assistant experience by parent company NEURALQORE designed to make conversations, interactions, and workflows more intuitive.",
  path: "/products/lily-ai",
  ogTitle: "Lily AI — A NEURALQORE Product",
  ogDescription: product.summary,
});

function hasVideoAsset(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath.replace(/^\//, "")));
  } catch {
    return false;
  }
}

export default function LilyAIPage() {
  const videoSlot = PRODUCT_VIDEO_SLOTS.lilyAi;
  const hasVideo = hasVideoAsset(videoSlot.publicVideoPath);

  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <ProductStructuredData
        pageName="Lily AI"
        pagePath="/products/lily-ai"
        description={product.summary}
        productName="Lily AI"
        productCategory="AI Voice Assistant Application"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Lily AI", path: "/products/lily-ai" },
        ]}
      />

      {/* Section 1: Cinematic Hero */}
      <section className="relative min-h-[82svh] flex items-center pt-[120px] md:pt-[140px] pb-18 md:pb-24 bg-[#061322] border-b border-[rgba(34,199,214,0.16)] overflow-hidden">
        <CinematicMediaBackdrop
          posterSrc={videoSlot.posterImagePath}
          posterAlt="Lily AI glowing cyan and teal voice waveform visualization"
          videoSrc={videoSlot.publicVideoPath}
          hasLocalVideo={hasVideo}
          variant="voice"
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
            <span className="text-[#22C7D6]">Lily AI</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div style={motionDelay(0.08)} className="nq-intro flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2239]/90 border border-[rgba(34,199,214,0.28)] text-[10.5px] font-mono tracking-[0.18em] text-[#22C7D6] uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{product.parentAttribution}</span>
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#061322]/85 border border-[rgba(34,199,214,0.2)] text-[10.5px] font-mono text-[#8BA7BA] uppercase">
                  {product.status}
                </span>
              </div>

              <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.4rem,5.2vw,4.4rem)] font-display font-light leading-[1.02] tracking-[-0.03em] text-[#EAF2F6] mb-6">
                MEET LILY.{" "}
                <span className="text-[#22C7D6]">INTELLIGENCE THAT LISTENS.</span>
              </h1>

              <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.68] text-[#8BA7BA] max-w-[600px] mb-9">
                {product.summary}
              </p>

              <div style={motionDelay(0.44)} className="nq-intro flex flex-wrap items-center gap-4">
                <a
                  href="#voice-experience"
                  className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
                >
                  <Mic className="w-4 h-4" />
                  <span>Preview Voice Experience</span>
                </a>
                <Link
                  href="/contact?product=lily-ai"
                  className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.13em] text-[#EAF2F6] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
                >
                  <span>Request Product Brief</span>
                </Link>
              </div>
            </div>

            {/* Right Editorial Voice Overview Card */}
            <div style={motionDelay(0.36)} className="nq-intro lg:col-span-5">
              <div className="nq-luxury-card nq-glass-media rounded-xl p-6 md:p-7 space-y-5">
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A76A]">
                  <span>Acoustic Voice Concept</span>
                  <span className="text-[#B8C5D0]">Conversational UI</span>
                </div>

                <div className="rounded-lg bg-[#061322]/90 border border-[rgba(232,240,244,0.08)] p-6 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-[#0E849A]/20 border border-[#22C7D6]/40 flex items-center justify-center text-[#22C7D6] mb-5">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div style={motionDelay(0.6)} className="nq-intro-bars flex items-center justify-center gap-1.5 h-16 w-full" aria-hidden="true">
                    {[24, 48, 72, 38, 90, 62, 100, 76, 50, 88, 66, 40, 74, 46, 26].map((h, i) => (
                      <span
                        key={i}
                        className="w-1.5 rounded-full bg-gradient-to-t from-[#0E849A] via-[#22C7D6] to-[#EAF2F6]/80"
                        style={{ height: `${h}%`, ["--nq-i" as string]: i }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-center text-[10.5px] font-mono">
                  <div className="rounded-lg bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] py-2.5 px-2 text-[#EAF2F6]">
                    Voice UI
                  </div>
                  <div className="rounded-lg bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] py-2.5 px-2 text-[#EAF2F6]">
                    Dialogue
                  </div>
                  <div className="rounded-lg bg-[#061322]/80 border border-[rgba(34,199,214,0.14)] py-2.5 px-2 text-[#EAF2F6]">
                    Workflows
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 & 4: Product Interface Showcase + Interactive Voice Experience */}
      <section id="voice-experience" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24 space-y-8">
        <div data-reveal="" className="max-w-[760px]">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Interface Showcase &amp; Interactive Demonstration
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
            Conversational Voice Interface &amp; Waveform Preview
          </h2>
          <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
            Explore the conceptual voice assistant interface, audio waveform, language switcher, and conversation history layout. Trigger a simulated voice turn below.
          </p>
        </div>

        <LilyVoiceExperience />
      </section>

      {/* Section 3: Product Capabilities (Clearly labeled Planned / Pending) */}
      <section className="bg-[#0B2239]/40 border-y border-[rgba(34,199,214,0.12)] py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <div data-reveal="" className="max-w-[760px]">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
              Planned Capabilities &amp; Roadmap Areas
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
              Designed Around Five Core Pillars
            </h2>
            <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
              Every capability group below is transparently labelled as planned, conceptual, or pending verification until production release notes are finalized.
            </p>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LILY_AI_CAPABILITY_GROUPS.map((group) => (
              <div key={group.category} className="nq-glass nq-lift rounded-2xl p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#22C7D6] px-2.5 py-1 rounded-full bg-[#061322]/85 border border-[rgba(34,199,214,0.22)]">
                      {group.statusLabel}
                    </span>
                  </div>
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

      {/* Section 5: Architecture & Ecosystem */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24 space-y-10">
        <div data-reveal="" className="max-w-[760px]">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#22C7D6] block mb-3">
            Architecture &amp; Parent Ecosystem
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] mb-3">
            Powered by Parent Company NEURALQORE
          </h2>
          <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
            Lily AI is built on NEURALQORE&apos;s unified engineering, cloud, and AI foundation.
          </p>
        </div>

        <ParentArchitectureDiagram defaultFocus="lily-ai" />

        {/* Pending Verification Disclosure */}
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
            <div className="max-w-[660px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-3">
                Lily AI · A NEURALQORE Product
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-tight mb-3">
                LET&apos;S MAKE EVERY INTERACTION SMARTER.
              </h2>
              <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
                Connect with NEURALQORE to learn more about Lily AI or explore custom AI voice and assistant workflows for your business.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                href="/about"
                className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#EAF2F6] border border-[rgba(34,199,214,0.3)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
              >
                Discover NEURALQORE
              </Link>
              <Link
                href="/contact?product=lily-ai"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
