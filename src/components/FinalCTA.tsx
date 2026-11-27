import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";

/**
 * Consultation CTA. Entrance is handled by the shared motion system
 * (background fades in, content cascades) — replaces a per-component GSAP
 * ScrollTrigger timeline so this renders as a server component.
 */
export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative bg-[#061322] border-t border-[rgba(34,199,214,0.14)] overflow-hidden min-h-[560px] md:min-h-[620px] flex items-center"
    >
      <div className="absolute top-0 left-0 right-0 nq-champagne-rule opacity-60 pointer-events-none z-20" />

      <div data-reveal="fade" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Image
          src="/images/cta-developer-workspace.jpg"
          alt="NEURALQORE Engineering Workspace"
          fill
          sizes="100vw"
          className="object-cover object-center select-none opacity-48"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061322] via-[#061322]/85 to-[#0B2239]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061322]/90 via-transparent to-[#061322]/95" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 68% 58% at 18% 50%, rgba(14,132,154,0.15) 0%, transparent 65%),
              radial-gradient(ellipse 46% 40% at 84% 38%, rgba(198,167,106,0.06) 0%, transparent 62%)
            `,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32 w-full z-10">
        <div data-reveal-stagger="90" className="w-full max-w-[680px] flex flex-col items-start">
          <div className="inline-flex items-center gap-3 mb-7">
            <span className="w-7 h-px bg-[#C6A76A]" />
            <span className="text-[11px] tracking-[0.2em] text-[#C6A76A] uppercase font-medium">
              Free Consultation &amp; Site Visit
            </span>
          </div>

          <h2 className="text-[clamp(2.5rem,6vw,4.9rem)] font-display font-light leading-[0.96] tracking-[-0.032em] text-[#E8F0F4] mb-5">
            Let&apos;s take your business{" "}
            <span className="italic font-normal text-[#C6A76A]">
              online.
            </span>
          </h2>

          <p className="text-[15.5px] md:text-[17.5px] text-[#B8C5D0] leading-[1.7] max-w-[560px] mb-8">
            Tell us what you sell or run — a shop, hotel, clinic, school, or growing team — and we will recommend the right website, app, software, or AI solution.
          </p>

          <div className="flex flex-wrap gap-2.5 mb-9">
            {COMPANY.commitments.map((item) => (
              <span
                key={item}
                className="text-[11px] font-mono text-[#E8F0F4]/90 bg-[#0B2239]/80 border border-[rgba(34,199,214,0.2)] px-3.5 py-1.5 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>

          <Link
            href="/contact"
            className="nq-btn-luxury group/btn inline-flex items-center gap-3 text-[11.5px] md:text-[12px] font-semibold tracking-[0.16em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-8 py-4 rounded-md hover:bg-[#14A3BA] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_14px_34px_rgba(14,132,154,0.36)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
