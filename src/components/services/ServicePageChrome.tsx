import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { SERVICES, type ServiceDetail } from "@/data/services";
import { CinematicReveal, StaggerGroup, StaggerItem, motionDelay } from "@/components/motion/CinematicPrimitives";

export type ServiceHeroVariant =
  | "split-right"
  | "cinema-banner"
  | "editorial-left"
  | "studio-duo"
  | "monograph";

export function ServiceHeroSection({
  service,
  heroTag,
  accentBadge,
  variant = "split-right",
}: {
  service: ServiceDetail;
  heroTag: string;
  accentBadge?: string;
  variant?: ServiceHeroVariant;
}) {
  const breadcrumbNav = (
    <nav aria-label="Breadcrumb" className="nq-intro-fade mb-7 flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]">
      <Link href="/" className="hover:text-[#22C7D6] transition-colors">
        Home
      </Link>
      <span className="text-[#C6A76A]/65">/</span>
      <Link href="/services" className="hover:text-[#22C7D6] transition-colors">
        Services
      </Link>
      <span className="text-[#C6A76A]/65">/</span>
      <span className="text-[#E8F0F4]">{service.title}</span>
    </nav>
  );

  const ctas = (
    <div style={motionDelay(0.46)} className="nq-intro flex flex-wrap items-center gap-4">
      <Link
        href={`/contact?service=${service.contactKey}`}
        className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_12px_28px_rgba(14,132,154,0.3)]"
      >
        <span>Enquire About {service.shortTitle}</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
      <a
        href="#service-capabilities"
        className="nq-btn-luxury inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] uppercase text-[#E8F0F4] bg-[#0B2239]/80 border border-[rgba(184,197,208,0.28)] px-6 py-4 rounded-md hover:border-[#C6A76A] hover:text-[#C6A76A] transition-colors"
      >
        Explore Capabilities
      </a>
    </div>
  );

  const metaLine = (
    <div style={motionDelay(0.08)} className="nq-intro flex flex-wrap items-center gap-4 mb-5">
      <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#C6A76A] uppercase">
        <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
        <span>{heroTag}</span>
      </span>
      <span className="inline-flex items-center gap-1.5 text-[12px] text-[#B8C5D0]">
        <Clock className="w-3.5 h-3.5 text-[#22C7D6]" />
        <span>Timeline: {service.timeline}</span>
      </span>
      {accentBadge && (
        <span className="text-[11.5px] px-3 py-1 rounded-full bg-[#0B2239] border border-[rgba(184,197,208,0.2)] text-[#E8F0F4]">
          {accentBadge}
        </span>
      )}
    </div>
  );

  // Full-bleed widescreen hero composition (distinct editorial variation)
  if (variant === "cinema-banner") {
    return (
      <section className="relative pt-[132px] md:pt-[156px] pb-20 md:pb-28 bg-[#061322] border-b border-[rgba(184,197,208,0.14)] overflow-hidden">
        <div className="nq-intro-settle absolute inset-0 pointer-events-none">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061322] via-[#061322]/85 to-[#061322]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-transparent to-[#061322]/80" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 z-10">
          {breadcrumbNav}
          <div className="max-w-[780px]">
            {metaLine}
            <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.5rem,5.4vw,4.6rem)] font-display font-light leading-[1.0] tracking-[-0.03em] text-[#E8F0F4] mb-6">
              {service.title}
            </h1>
            <p style={motionDelay(0.32)} className="nq-intro text-[17px] md:text-[19px] leading-[1.72] text-[#B8C5D0] max-w-[660px] mb-9">
              {service.valueProposition}
            </p>
            {ctas}
          </div>
        </div>
      </section>
    );
  }

  // Centered editorial monograph with wide cinematic studio frame below
  if (variant === "monograph") {
    return (
      <section className="relative pt-[132px] md:pt-[152px] pb-18 md:pb-24 bg-[#061322] border-b border-[rgba(184,197,208,0.14)]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          {breadcrumbNav}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              {metaLine}
              <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.4rem,5vw,4.3rem)] font-display font-light leading-[1.02] tracking-[-0.03em] text-[#E8F0F4]">
                {service.title}
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <p style={motionDelay(0.32)} className="nq-intro text-[16px] leading-[1.72] text-[#B8C5D0]">
                {service.valueProposition}
              </p>
              {ctas}
            </div>
          </div>

          <div style={motionDelay(0.3)} className="nq-intro-image relative h-[300px] md:h-[420px] rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#0B2239]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 1320px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/75 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[15px] text-[#E8F0F4] max-w-[620px]">
              {service.tagline}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const imageFirst = variant === "editorial-left";

  return (
    <section className="relative pt-[128px] md:pt-[148px] pb-20 md:pb-24 bg-[#061322] border-b border-[rgba(184,197,208,0.14)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {breadcrumbNav}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className={`lg:col-span-7 ${imageFirst ? "lg:order-2" : ""}`}>
            {metaLine}
            <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.3rem,5vw,4.2rem)] font-display font-light leading-[1.02] tracking-[-0.03em] text-[#E8F0F4] mb-5">
              {service.title}
            </h1>
            <p style={motionDelay(0.32)} className="nq-intro text-[16px] md:text-[18px] leading-[1.72] text-[#B8C5D0] max-w-[650px] mb-8">
              {service.valueProposition}
            </p>
            {ctas}
          </div>

          <div className={`lg:col-span-5 ${imageFirst ? "lg:order-1" : ""}`}>
            <figure className="relative rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#0B2239]">
              <div style={motionDelay(0.24)} className="nq-intro-image relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/75 via-transparent to-transparent" />
              </div>
              <figcaption className="px-5 py-4 text-[13px] text-[#B8C5D0] border-t border-[rgba(184,197,208,0.12)] bg-[#061322]">
                {service.tagline}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceProblemsAndUseCases({ service }: { service: ServiceDetail }) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
      <CinematicReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 nq-luxury-card rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
              Business Challenges Addressed
            </span>
            <h2 className="text-[26px] md:text-[30px] font-display font-light text-[#E8F0F4] mb-4">
              What We Solve
            </h2>
            <p className="text-[14.5px] text-[#B8C5D0] leading-relaxed mb-6">
              {service.problemStatement}
            </p>
            <ul className="space-y-3">
              {service.problemsAddressed.map((problem) => (
                <li key={problem} className="flex items-start gap-2.5 text-[14px] text-[#E8F0F4]/90">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#22C7D6] shrink-0" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 nq-luxury-card rounded-2xl p-8">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
            Practical Use Cases
          </span>
          <h2 className="text-[26px] md:text-[30px] font-display font-light text-[#E8F0F4] mb-6">
            How Local &amp; Growing Businesses Use This
          </h2>
          <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.useCases.map((uc) => (
              <div
                key={uc.sector}
                className="rounded-xl bg-[#061322]/75 border border-[rgba(184,197,208,0.14)] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#22C7D6] mb-2">
                    {uc.sector}
                  </div>
                  <p className="text-[13px] text-[#B8C5D0] leading-relaxed mb-3">
                    {uc.scenario}
                  </p>
                </div>
                <p className="text-[13.5px] text-[#E8F0F4] leading-relaxed pt-3 border-t border-[rgba(184,197,208,0.12)]">
                  {uc.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CinematicReveal>
    </section>
  );
}

/**
 * Light paper architectural section creating crisp contrast across every service page.
 */
export function ServiceDeliveryAndWhy({ service }: { service: ServiceDetail }) {
  return (
    <section className="bg-[#F4F7FA] text-[#061322] border-y border-[#DCE4EC] py-20 md:py-26">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-12">
        <CinematicReveal>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#0E849A] font-medium block mb-3">
            Delivery Approach
          </span>
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-display font-light text-[#061322] mb-8">
            End-to-End Execution — From Design to Support
          </h2>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.07}>
            {service.serviceLifecycle.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="nq-paper-card rounded-xl p-6 border-t-2 border-t-[#0E849A] h-full">
                  <div className="text-[12px] font-semibold text-[#0E849A] mb-2">0{i + 1}</div>
                  <h3 className="text-[18px] font-display font-normal text-[#061322] mb-2">{step.title}</h3>
                  <p className="text-[13.5px] text-[#354B60] leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </CinematicReveal>

        <CinematicReveal delay={0.08}>
          <div className="rounded-2xl bg-white border border-[#DCE4EC] p-7 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-[380px]">
              <ShieldCheck className="w-6 h-6 text-[#0E849A] shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#0E849A] font-medium mb-1">
                  Why NEURALQORE
                </div>
                <h3 className="text-[21px] font-display font-normal text-[#061322]">
                  Built &amp; Supported by One Local Team
                </h3>
              </div>
            </div>

            <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {service.whyNeuralqore.map((reason) => (
                <div key={reason} className="flex items-start gap-2.5 text-[14px] text-[#354B60]">
                  <CheckCircle2 className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}

export function ServiceRelatedAndCTA({ service }: { service: ServiceDetail }) {
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20">
        <div data-reveal="" className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-2">
              Connected Ecosystem
            </span>
            <h2 className="text-[26px] md:text-[32px] font-display font-light text-[#E8F0F4]">
              Related NEURALQORE Services
            </h2>
          </div>
          <Link
            href="/services"
            className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
          >
            View All Services →
          </Link>
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`} className="group block">
              <div className="nq-luxury-card nq-lift rounded-2xl p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 text-[12px] text-[#B8C5D0]">
                    <span className="text-[#C6A76A]">{item.num}</span>
                    <span>{item.timeline}</span>
                  </div>
                  <h3 className="text-[22px] font-display font-light text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed mb-5">{item.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-[#22C7D6]">
                  <span>Explore {item.shortTitle}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#0B2239]/45 border-t border-[rgba(184,197,208,0.14)] py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div data-reveal="" className="nq-luxury-card rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[660px]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
                Ready to Get Started?
              </span>
              <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] font-display font-light text-[#E8F0F4] leading-tight mb-3">
                Discuss Your {service.title} Project
              </h2>
              <p className="text-[15.5px] text-[#B8C5D0] leading-relaxed">
                Book a free consultation (and optional Varanasi site visit) to receive a clear scope, a realistic timeline, and a fixed quote — with 3 months of free maintenance included.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                href={`/contact?service=${service.contactKey}`}
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase bg-[#0E849A] text-white px-7 py-4 rounded-md hover:bg-[#14A3BA] transition-colors shadow-[0_12px_28px_rgba(14,132,154,0.3)]"
              >
                <span>Request Fixed Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="nq-btn-luxury inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-[#E8F0F4] border border-[rgba(184,197,208,0.28)] px-6 py-4 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
