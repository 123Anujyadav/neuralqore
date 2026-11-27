import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroVideoBackground from "@/components/hero/HeroVideoBackground";
import { motionDelay } from "@/components/motion/CinematicPrimitives";

/**
 * Homepage hero. Entrance choreography is pure CSS (`.nq-intro*` in globals.css):
 * it starts on first paint without waiting for hydration, masks each headline
 * line up from a fixed horizon, and is fully static under reduced motion.
 */
export const HeroSection = () => {
  return (
    <section
      aria-label="NEURALQORE Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#061322] flex items-center"
    >
      {/* Full-bleed muted neural-network background video with layered dark gradients */}
      <HeroVideoBackground />

      {/* Calm Editorial Composition — Neural Network Breathes Openly on the Right */}
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full pt-[132px] md:pt-[154px] pb-24 md:pb-32 z-10">
        <div className="nq-hero-exit max-w-[740px] flex flex-col items-start">
          <div className="nq-intro inline-flex items-center gap-3 mb-7 md:mb-9">
            <span className="h-px w-8 bg-[#C6A76A]" aria-hidden="true" />
            <span className="text-[11px] md:text-[11.5px] font-medium tracking-[0.26em] text-[#C6A76A] uppercase">
              NEURALQORE · Intelligence · Reimagined
            </span>
          </div>

          <h1 className="text-[clamp(2.75rem,6vw,5.4rem)] font-display font-light leading-[0.98] tracking-[-0.032em] text-[#E8F0F4] mb-7">
            <span className="nq-intro-line block" style={motionDelay(0.12)}>
              INTELLIGENCE,
            </span>
            <span className="nq-intro-line block" style={motionDelay(0.22)}>
              <span className="italic text-[#22C7D6] font-light">ENGINEERED</span>{" "}
              FOR
            </span>
            <span className="nq-intro-line block" style={motionDelay(0.32)}>
              WHAT&apos;S NEXT.
            </span>
          </h1>

          <p
            style={motionDelay(0.46)}
            className="nq-intro text-[16.5px] md:text-[19px] leading-[1.72] text-[#E8F0F4]/82 max-w-[590px] mb-10"
          >
            From intelligent AI systems and custom software to high-performance websites and mobile applications, NEURALQORE transforms business ideas into powerful digital solutions.
          </p>

          <div style={motionDelay(0.58)} className="nq-intro flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="nq-btn-luxury inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.14em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-8 py-4 rounded-md hover:bg-[#14A3BA] hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(6,19,34,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="nq-btn-luxury inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] uppercase text-[#E8F0F4] bg-[#061322]/65 backdrop-blur-md border border-[rgba(232,240,244,0.28)] px-8 py-4 rounded-md hover:border-[#C6A76A] hover:text-[#C6A76A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
            >
              Start a Project
            </Link>
          </div>

          {/* Editorial capability ledger */}
          <div
            style={motionDelay(0.74)}
            className="nq-intro-fade mt-12 pt-6 border-t border-[rgba(232,240,244,0.16)] flex flex-wrap gap-x-8 gap-y-2 text-[12.5px] text-[#B8C5D0]"
          >
            <span>Websites · Mobile Apps · CRM &amp; Software · AI · Digital Marketing</span>
            <span className="text-[#C6A76A]">Varanasi Team &amp; Enterprise Engineering</span>
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Horizon Hairline */}
      <div className="absolute bottom-0 left-0 right-0 nq-champagne-rule opacity-55 pointer-events-none z-10" />
    </section>
  );
};
