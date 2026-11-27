import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  badge?: string;
}

export default function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  badge,
}: PageHeroProps) {
  return (
    <section className="relative pt-[136px] md:pt-[162px] pb-20 md:pb-26 bg-[#061322] border-b border-[rgba(232,240,244,0.08)] overflow-hidden">
      {/* Soft architectural navy and teal wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 68% 60% at 86% 10%, rgba(14,132,154,0.16) 0%, transparent 64%),
            radial-gradient(ellipse 52% 48% at 12% 88%, rgba(18,49,79,0.45) 0%, transparent 62%)
          `,
        }}
      />

      {/* Quiet bottom champagne rule */}
      <div className="absolute bottom-0 left-0 right-0 nq-champagne-rule opacity-45 pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-8 flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]/80">
            <Link href="/" className="hover:text-[#E8F0F4] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                <span className="text-[#C6A76A]/65">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#E8F0F4] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#E8F0F4]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div style={motionDelay(0.08)} className="nq-intro flex flex-wrap items-center gap-4 mb-6">
          <div className="inline-flex items-center gap-3">
            <span className="w-7 h-px bg-[#C6A76A]" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] uppercase">
              {eyebrow}
            </span>
          </div>
          {badge && (
            <span className="text-[11px] tracking-[0.12em] uppercase px-3.5 py-1 rounded-sm bg-[#0B2239]/80 border border-[rgba(232,240,244,0.12)] text-[#E8F0F4]/90">
              {badge}
            </span>
          )}
        </div>

        <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.4rem,5.2vw,4.5rem)] font-display font-light leading-[1.03] tracking-[-0.028em] text-[#E8F0F4] max-w-[940px] mb-6">
          {title}{" "}
          {accentWord && (
            <span className="italic font-normal text-[#C6A76A]">
              {accentWord}
            </span>
          )}
        </h1>

        <p style={motionDelay(0.34)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.72] text-[#B8C5D0] max-w-[740px]">
          {description}
        </p>

        {(primaryCta || secondaryCta) && (
          <div style={motionDelay(0.46)} className="nq-intro mt-9 flex flex-wrap items-center gap-4">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.16em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-7 py-3.5 rounded-md hover:bg-[#14A3BA] hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(14,132,154,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono tracking-[0.14em] uppercase text-[#E8F0F4] border border-[rgba(184,197,208,0.26)] bg-[#0B2239]/75 backdrop-blur-md px-6 py-3.5 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
