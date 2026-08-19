"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(content.children, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(content.children, { opacity: 0, y: 25 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 78%",
        end: "bottom 20%",
        once: true,
      },
    });

    tl.to(
      content.children,
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      },
      0
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#06060a] border-t border-[rgba(92,242,176,0.12)] border-b border-[rgba(92,242,176,0.08)] overflow-hidden min-h-[580px] md:min-h-[640px] lg:min-h-[700px] flex items-center"
    >
      {/* ── FULL-BLEED BACKGROUND IMAGE ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Image
          src="/images/cta-developer-workspace.jpg"
          alt="Developer & AI Engineering Multi-Monitor Workspace"
          fill
          sizes="100vw"
          className="object-cover object-[center_right] lg:object-center select-none opacity-95"
          style={{
            filter: "contrast(1.06) brightness(1.02)",
          }}
          priority={false}
        />

        {/* Layer 1: Left-to-Right Directional Gradient for Text Readability & Right Image Reveal */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060a]/92 via-[#06060a]/60 to-transparent sm:from-[#06060a]/90 sm:via-[#06060a]/55 sm:to-transparent lg:from-[#06060a]/88 lg:via-[#06060a]/45 lg:to-transparent" />

        {/* Layer 2: Top and Bottom Seamless Void Blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060a]/85 via-transparent to-[#06060a]/85" />

        {/* Layer 3: Ambient Emerald / Teal Radial Atmos Light */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 65% 55% at 20% 50%, rgba(10,24,23,0.55) 0%, transparent 65%),
              radial-gradient(ellipse 50% 40% at 75% 35%, rgba(92,242,176,0.14) 0%, transparent 60%),
              radial-gradient(ellipse 40% 35% at 85% 75%, rgba(30,140,104,0.12) 0%, transparent 60%)
            `,
          }}
        />

        {/* Top Hairline Light Accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.35)] to-transparent" />
      </div>

      {/* ── FOREGROUND CONTENT ── */}
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-24 lg:py-32 w-full z-10">
        <div ref={contentRef} className="w-full max-w-[580px] lg:max-w-[640px] flex flex-col items-start">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(6,16,14,0.75)] backdrop-blur-[12px] border border-[rgba(92,242,176,0.2)] shadow-sm mb-5 md:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5CF2B0] animate-pulse" />
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0] uppercase font-medium">
              Initiation
            </span>
          </div>

          {/* Dominant Headline */}
          <h2 className="text-[clamp(2.6rem,6.5vw,5.2rem)] font-display font-light leading-[0.9] tracking-[-0.035em] text-[#DCE9E2] mb-2 md:mb-3 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            HAVE AN IDEA?
          </h2>

          {/* Secondary Headline */}
          <h3 className="text-[clamp(2rem,4.8vw,3.6rem)] font-display font-light tracking-[-0.03em] leading-[0.94] text-[#5CF2B0] mb-6 md:mb-7 drop-shadow-[0_2px_16px_rgba(30,140,104,0.35)]">
            LET&apos;S BUILD IT.
          </h3>

          {/* Paragraph */}
          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-[#DCE9E2]/90 leading-relaxed max-w-[480px] mb-8 md:mb-10 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
            Tell us what you are building. We will help turn the idea into a
            production-ready digital product.
          </p>

          {/* Subtle Glass CTA Button */}
          <a
            href="#contact"
            className="group/btn inline-flex items-center gap-3 text-[11px] md:text-[12px] font-mono font-medium tracking-[0.18em] uppercase bg-[rgba(10,24,23,0.75)] text-[#DCE9E2] border border-[rgba(92,242,176,0.28)] hover:border-[rgba(92,242,176,0.55)] hover:text-[#5CF2B0] hover:bg-[rgba(10,24,23,0.92)] px-8 md:px-10 py-4 md:py-4.5 rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-[1.03] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(92,242,176,0.22)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.95),0_0_32px_-4px_rgba(92,242,176,0.4)] select-none"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 text-[#5CF2B0] transition-transform duration-300 group-hover/btn:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
