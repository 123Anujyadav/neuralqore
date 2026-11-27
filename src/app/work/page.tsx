import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles, Activity } from "lucide-react";
import { CHILD_PRODUCTS } from "@/data/products";
import WorkPortfolioExplorer from "@/components/work/WorkPortfolioExplorer";
import BreadcrumbStructuredData from "@/components/shared/BreadcrumbStructuredData";
import { buildRouteMetadata } from "@/lib/seo";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

export const metadata: Metadata = buildRouteMetadata({
  title: "Work, Projects & Product Ecosystem",
  description:
    "Explore NEURALQORE's internal products (Lily AI and MedBridge) alongside solution architecture overviews across healthcare, hospitality, food delivery, and gaming.",
  path: "/work",
  ogTitle: "Work & Projects | NEURALQORE",
  ogDescription:
    "Internal AI & healthcare products and full-stack software solution architectures engineered by NEURALQORE.",
});

export default function WorkPage() {
  return (
    <main className="bg-[#061322] text-[#EAF2F6]">
      <BreadcrumbStructuredData
        pageName="NEURALQORE Work & Projects"
        pagePath="/work"
        description="NEURALQORE internal products and platform architecture overviews."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />

      {/* 1. Editorial Hero */}
      <section className="relative min-h-[68svh] flex items-center pt-[128px] md:pt-[148px] pb-16 md:pb-22 bg-[#061322] border-b border-[rgba(232,240,244,0.08)] overflow-hidden">
        <div className="nq-intro-settle absolute inset-0 pointer-events-none">
          <Image
            src="/images/cta-developer-workspace.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-40"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061322] via-[#061322]/85 to-[#061322]/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#061322]/50 via-transparent to-[#061322]" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full z-10">
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-7 flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]/80">
            <Link href="/" className="hover:text-[#E8F0F4] transition-colors">
              Home
            </Link>
            <span className="text-[#C6A76A]/65">/</span>
            <span className="text-[#E8F0F4]">Work</span>
          </nav>

          <div className="max-w-[840px]">
            <div style={motionDelay(0.08)} className="nq-intro inline-flex items-center gap-3 mb-6">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] uppercase">
                Projects &amp; Product Ecosystem
              </span>
            </div>

            <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.35rem,5.2vw,4.35rem)] font-display font-light leading-[1.03] tracking-[-0.028em] text-[#EAF2F6] mb-6">
              Engineering ideas into{" "}
              <span className="italic font-normal text-[#C6A76A]">digital experiences.</span>
            </h1>

            <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.68] text-[#8BA7BA] max-w-[680px] mb-9">
              Explore NEURALQORE&apos;s internal software ventures — Lily AI and MedBridge — alongside solution architecture overviews across healthcare, hospitality, food delivery, and high-concurrency gaming.
            </p>

            <div style={motionDelay(0.44)} className="nq-intro flex flex-wrap items-center gap-4">
              <a
                href="#portfolio-explorer"
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)]"
              >
                <span>Browse Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/products"
                className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.13em] text-[#EAF2F6] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
              >
                Explore Product Ecosystem
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2–5. Featured Projects, Cards, Accessible Filtering & Architecture Storytelling */}
      <section id="portfolio-explorer" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <WorkPortfolioExplorer />
      </section>

      {/* 6. Product Ecosystem Connection — Light Editorial Paper Band */}
      <section className="bg-[#F4F7FA] text-[#061322] py-18 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <div data-reveal="" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[740px]">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-px bg-[#C6A76A]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                  Connected Product Ecosystem
                </span>
              </div>
              <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#061322]">
                Child Products Developed Under NEURALQORE
              </h2>
            </div>
            <Link
              href="/products"
              className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#0E849A] hover:text-[#061322] transition-colors"
            >
              Open Products Hub →
            </Link>
          </div>

          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CHILD_PRODUCTS.map((product) => {
              const Icon = product.slug === "lily-ai" ? Sparkles : Activity;
              return (
                <div key={product.slug} className="nq-paper-card nq-lift rounded-xl p-7 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E849A]">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{product.parentAttribution}</span>
                      </span>
                      <span className="text-[11px] text-[#455A6C] bg-[#F4F7FA] px-3 py-1 rounded-sm border border-[#DCE4EC]">
                        {product.status}
                      </span>
                    </div>
                    <h3 className="text-[26px] font-display font-light text-[#061322] mb-2">
                      {product.name}
                    </h3>
                    <p className="text-[14.5px] text-[#455A6C] leading-relaxed mb-6">
                      {product.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCE4EC] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.13em] text-[#0E849A] hover:text-[#061322] transition-colors"
                    >
                      <span>Explore {product.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={`/contact?product=${product.slug}`}
                      className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#455A6C] hover:text-[#0E849A] transition-colors"
                    >
                      Enquire →
                    </Link>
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
                Start Your Build
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#EAF2F6] leading-tight mb-3">
                HAVE AN IDEA WORTH BUILDING?
              </h2>
              <p className="text-[15px] text-[#8BA7BA] leading-relaxed">
                Share what you are planning — a website, mobile app, custom CRM/ERP, or AI workflow — and our team will outline a clear architecture and fixed quote.
              </p>
            </div>
            <Link
              href="/contact"
              className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-8 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)] shrink-0"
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
