import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Compass,
  Sparkles,
  Activity,
} from "lucide-react";
import { INDUSTRIES, type IndustrySector } from "@/data/industries";
import { COMPANY } from "@/data/company";
import BreadcrumbStructuredData from "@/components/shared/BreadcrumbStructuredData";
import { IndustrySolutionsInteractive } from "@/components/industries/IndustrySolutionsInteractive";
import {
  CinematicReveal,
  StaggerGroup,
  StaggerItem,
  motionDelay,
} from "@/components/motion/CinematicPrimitives";

function IndustryHero({ sector }: { sector: IndustrySector }) {
  const breadcrumbNav = (
    <div className="nq-intro-fade mb-7 flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]">
        <Link href="/" className="hover:text-[#22C7D6] transition-colors">
          Home
        </Link>
        <span className="text-[#C6A76A]/65">/</span>
        <Link href="/industries" className="hover:text-[#22C7D6] transition-colors">
          Industries
        </Link>
        <span className="text-[#C6A76A]/65">/</span>
        <span className="text-[#E8F0F4]">{sector.name}</span>
      </nav>

      <Link
        href="/industries"
        className="inline-flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#B8C5D0] hover:text-[#22C7D6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] rounded"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All Industries</span>
      </Link>
    </div>
  );

  const metaLine = (
    <div style={motionDelay(0.08)} className="nq-intro flex flex-wrap items-center gap-4 mb-5">
      <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#C6A76A] uppercase">
        <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
        <span>{sector.heroTag}</span>
      </span>
      <span className="text-[11.5px] px-3 py-1 rounded-full bg-[#0B2239] border border-[rgba(184,197,208,0.2)] text-[#E8F0F4]">
        {sector.categoryGroup}
      </span>
    </div>
  );

  const ctas = (
    <div style={motionDelay(0.46)} className="nq-intro flex flex-wrap items-center gap-4">
      <Link
        href={`/contact?service=${sector.primaryContactService}`}
        className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_12px_28px_rgba(14,132,154,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
      >
        <span>Book Free Consultation</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
      <a
        href="#solutions"
        className="nq-btn-luxury inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] uppercase text-[#E8F0F4] bg-[#0B2239]/80 border border-[rgba(184,197,208,0.28)] px-6 py-4 rounded-md hover:border-[#C6A76A] hover:text-[#C6A76A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
      >
        <span>Explore Solutions</span>
      </a>
    </div>
  );

  if (sector.heroVariant === "cinema-banner") {
    return (
      <section className="relative pt-[132px] md:pt-[156px] pb-20 md:pb-28 bg-[#061322] border-b border-[rgba(184,197,208,0.14)] overflow-hidden">
        <div className="nq-intro-settle absolute inset-0 pointer-events-none">
          <Image
            src={sector.image}
            alt={sector.imageAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061322] via-[#061322]/85 to-[#061322]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-transparent to-[#061322]/80" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 z-10">
          {breadcrumbNav}
          <div className="max-w-[820px]">
            {metaLine}
            <h1
              style={motionDelay(0.16)}
              className="nq-intro-mask text-[clamp(2.4rem,5.2vw,4.45rem)] font-display font-light leading-[1.03] tracking-[-0.03em] text-[#E8F0F4] mb-6"
            >
              {sector.heroHeadline}{" "}
              <span className="italic font-normal text-[#C6A76A]">{sector.heroAccent}</span>
            </h1>
            <p
              style={motionDelay(0.32)}
              className="nq-intro text-[16.5px] md:text-[18.5px] leading-[1.72] text-[#B8C5D0] max-w-[680px] mb-9"
            >
              {sector.heroDescription}
            </p>
            {ctas}
          </div>
        </div>
      </section>
    );
  }

  if (sector.heroVariant === "monograph") {
    return (
      <section className="relative pt-[132px] md:pt-[152px] pb-18 md:pb-24 bg-[#061322] border-b border-[rgba(184,197,208,0.14)]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          {breadcrumbNav}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              {metaLine}
              <h1
                style={motionDelay(0.16)}
                className="nq-intro-mask text-[clamp(2.35rem,5vw,4.3rem)] font-display font-light leading-[1.03] tracking-[-0.03em] text-[#E8F0F4]"
              >
                {sector.heroHeadline}{" "}
                <span className="italic font-normal text-[#C6A76A]">{sector.heroAccent}</span>
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <p style={motionDelay(0.32)} className="nq-intro text-[16px] leading-[1.72] text-[#B8C5D0]">
                {sector.heroDescription}
              </p>
              {ctas}
            </div>
          </div>

          <div
            style={motionDelay(0.3)}
            className="nq-intro-image relative h-[280px] sm:h-[340px] md:h-[420px] rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#0B2239]"
          >
            <Image
              src={sector.image}
              alt={sector.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 1320px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/80 via-[#061322]/20 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[14.5px] md:text-[15.5px] text-[#E8F0F4] max-w-[680px]">
              {sector.summary}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const imageFirst = sector.heroVariant === "editorial-left";

  return (
    <section className="relative pt-[128px] md:pt-[148px] pb-20 md:pb-24 bg-[#061322] border-b border-[rgba(184,197,208,0.14)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {breadcrumbNav}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className={`lg:col-span-7 ${imageFirst ? "lg:order-2" : ""}`}>
            {metaLine}
            <h1
              style={motionDelay(0.16)}
              className="nq-intro-mask text-[clamp(2.3rem,5vw,4.15rem)] font-display font-light leading-[1.03] tracking-[-0.03em] text-[#E8F0F4] mb-5"
            >
              {sector.heroHeadline}{" "}
              <span className="italic font-normal text-[#C6A76A]">{sector.heroAccent}</span>
            </h1>
            <p
              style={motionDelay(0.32)}
              className="nq-intro text-[16px] md:text-[18px] leading-[1.72] text-[#B8C5D0] max-w-[650px] mb-8"
            >
              {sector.heroDescription}
            </p>
            {ctas}
          </div>

          <div className={`lg:col-span-5 ${imageFirst ? "lg:order-1" : ""}`}>
            <figure className="relative rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#0B2239]">
              <div style={motionDelay(0.24)} className="nq-intro-image relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={sector.image}
                  alt={sector.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/75 via-transparent to-transparent" />
              </div>
              <figcaption className="px-5 py-4 text-[13px] text-[#B8C5D0] border-t border-[rgba(184,197,208,0.12)] bg-[#061322]">
                {sector.summary}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function IndustryDetailTemplate({ sector }: { sector: IndustrySector }) {
  const siblingSectors = INDUSTRIES.filter((item) => item.routeSlug !== sector.routeSlug).slice(0, 4);

  return (
    <main className="bg-[#061322] text-[#E8F0F4]">
      <BreadcrumbStructuredData
        pageName={sector.seoTitle}
        pagePath={sector.href}
        description={sector.seoDescription}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: sector.name, path: sector.href },
        ]}
      />

      {/* A. Industry Hero */}
      <IndustryHero sector={sector} />

      {/* B. Industry Challenges — Light Architectural Paper Contrast Band */}
      <section className="bg-[#F4F7FA] text-[#061322] border-b border-[#DCE4EC] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <CinematicReveal className="max-w-[780px] mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#C6A76A]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                Operational Challenges
              </span>
            </div>
            <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] font-display font-light text-[#061322] leading-[1.08] mb-3">
              What Slows Down Day-to-Day {sector.shortName} Teams
            </h2>
            <p className="text-[15.5px] text-[#455A6C] leading-relaxed">
              Practical bottlenecks our team addresses when structuring digital storefronts, operational dashboards, and connected automation for {sector.name.toLowerCase()}.
            </p>
          </CinematicReveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.07}>
            {sector.detailedChallenges.map((challenge) => (
              <StaggerItem key={challenge.title}>
                <div className="nq-paper-card nq-lift rounded-xl p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC] flex items-center justify-center text-[#0E849A] mb-5">
                      <AlertCircle className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-[20px] font-display font-normal text-[#061322] mb-2.5">
                      {challenge.title}
                    </h3>
                    <p className="text-[14px] text-[#455A6C] leading-relaxed mb-5">
                      {challenge.detail}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#DCE4EC] text-[12.5px] text-[#061322]/90">
                    <span className="font-semibold text-[#0E849A]">Practical impact: </span>
                    {challenge.operationalImpact}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* C. NEURALQORE Solutions & E. Example Workflows */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <IndustrySolutionsInteractive
          sectorShortName={sector.shortName}
          solutions={sector.solutionCards}
          workflows={sector.workflows}
        />
      </section>

      {/* D. Relevant Services */}
      <section className="bg-[#0B2239]/42 border-y border-[rgba(184,197,208,0.14)] py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
          <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[720px]">
              <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#C6A76A] uppercase mb-3">
                <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
                <span>Aligned Services</span>
              </span>
              <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#E8F0F4]">
                NEURALQORE Service Lines Recommended for {sector.shortName}
              </h2>
            </div>
            <Link
              href="/services"
              className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
            >
              View All Services →
            </Link>
          </CinematicReveal>

          <div data-reveal-stagger="60" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sector.serviceLinks.map((serviceLink, i) => (
              <Link
                key={serviceLink.href}
                href={serviceLink.href}
                className="group nq-luxury-card nq-lift rounded-2xl p-7 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
              >
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C6A76A] mb-3">
                    Service 0{i + 1}
                  </div>
                  <h3 className="text-[22px] font-display font-light text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors mb-2.5">
                    {serviceLink.label}
                  </h3>
                  <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed mb-6">
                    Explore packages, delivery timelines, and capabilities structured for {sector.name.toLowerCase()}.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#22C7D6]">
                  <span>Inspect Service Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. Realistic Benefits & Potential Outcomes */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <CinematicReveal className="max-w-[760px] mb-12">
          <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#C6A76A] uppercase mb-3">
            <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
            <span>Operational Value</span>
          </span>
          <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#E8F0F4] mb-3">
            Practical Benefits &amp; Expected Outcomes
          </h2>
          <p className="text-[15px] text-[#B8C5D0] leading-relaxed">
            Improvements built around everyday clarity, customer accessibility, and unified workflows — delivered with transparent scope and local Varanasi accountability.
          </p>
        </CinematicReveal>

        <div data-reveal-stagger="60" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {sector.benefits.map((benefit) => (
            <div key={benefit.title} className="nq-luxury-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <CheckCircle2 className="w-5 h-5 text-[#22C7D6] mb-4" />
                <h3 className="text-[18.5px] font-display font-light text-[#E8F0F4] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Standard NEURALQORE Engagement Commitments */}
        <div className="rounded-xl bg-[#0B2239]/55 border border-[rgba(34,199,214,0.18)] p-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[12px] font-mono uppercase tracking-[0.16em] text-[#C6A76A]">
            Included Commitments
          </span>
          <div className="flex flex-wrap gap-2.5">
            {COMPANY.commitments.map((commitment) => (
              <span
                key={commitment}
                className="text-[12px] text-[#E8F0F4] bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] px-3.5 py-1.5 rounded-full"
              >
                {commitment}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* G. Related Products (Rendered ONLY when genuinely relevant to this industry) */}
      {sector.relatedProducts && sector.relatedProducts.length > 0 && (
        <section className="bg-[#F4F7FA] text-[#061322] border-y border-[#DCE4EC] py-20 md:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-10">
            <CinematicReveal className="max-w-[740px]">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-px bg-[#C6A76A]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                  Relevant NEURALQORE Products
                </span>
              </div>
              <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#061322] mb-2">
                Connected Product Concepts
              </h2>
              <p className="text-[15px] text-[#455A6C] leading-relaxed">
                Dedicated products developed by NEURALQORE relevant to {sector.name.toLowerCase()}.
              </p>
            </CinematicReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sector.relatedProducts.map((product) => {
                const Icon = product.slug === "lily-ai" ? Sparkles : Activity;
                return (
                  <div
                    key={product.slug}
                    className="nq-paper-card nq-lift rounded-xl p-7 md:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E849A]">
                          <Icon className="w-4 h-4" />
                          <span>A NEURALQORE Product</span>
                        </span>
                        <span className="text-[11px] text-[#455A6C] bg-[#F4F7FA] px-3 py-1 rounded-sm border border-[#DCE4EC]">
                          {product.tag}
                        </span>
                      </div>
                      <h3 className="text-[26px] font-display font-light text-[#061322] mb-2.5">
                        {product.name}
                      </h3>
                      <p className="text-[14.5px] text-[#455A6C] leading-relaxed mb-4">
                        {product.relevance}
                      </p>
                      <p className="text-[12.5px] text-[#0E849A] mb-6">
                        {product.statusNote}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#DCE4EC] flex items-center justify-between">
                      <Link
                        href={product.href}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#0E849A] hover:text-[#061322] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E849A] rounded"
                      >
                        <span>Explore {product.name}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/contact?product=${product.slug}`}
                        className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#455A6C] hover:text-[#0E849A] transition-colors"
                      >
                        Request Brief →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* H. Final CTA & Sibling Sector Discovery */}
      <section className="bg-[#061322] py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-12">
          <div
            data-reveal=""
            className="nq-luxury-card rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-55 pointer-events-none" />
            <div className="max-w-[660px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-3">
                Free Sector Consultation
              </span>
              <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] font-display font-light text-[#E8F0F4] leading-tight mb-3">
                {sector.ctaHeadline}
              </h2>
              <p className="text-[15px] text-[#B8C5D0] leading-relaxed">
                {sector.ctaDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                href={`/contact?service=${sector.primaryContactService}`}
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-8 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_10px_28px_rgba(14,132,154,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#E8F0F4] bg-[#0B2239]/80 border border-[rgba(184,197,208,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
              >
                <Compass className="w-4 h-4 text-[#22C7D6]" />
                <span>All Industries</span>
              </Link>
            </div>
          </div>

          {/* Quick Sibling Industry Navigation */}
          <div className="pt-4 border-t border-[rgba(184,197,208,0.12)]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C6A76A]">
                Explore More Industries
              </span>
              <Link
                href="/industries"
                className="text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
              >
                View Full Explorer →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {siblingSectors.map((sibling) => (
                <Link
                  key={sibling.routeSlug}
                  href={sibling.href}
                  className="group rounded-xl bg-[#0B2239]/55 border border-[rgba(184,197,208,0.14)] hover:border-[rgba(34,199,214,0.4)] p-4 transition-colors flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#22C7D6] mb-1">
                      {sibling.categoryGroup}
                    </div>
                    <div className="text-[14.5px] font-medium text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors">
                      {sibling.name}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B8C5D0] group-hover:text-[#22C7D6] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
