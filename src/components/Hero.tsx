"use client";

import { useRef, useEffect } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import HeroSplineVisual from "./HeroSplineVisual";
import { motion } from "motion/react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const tl = gsap.timeline({ delay: 0.2 });

    // Label
    tl.fromTo(
      tagRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      0
    );

    // Heading lines
    if (headingRef.current) {
      const lines = headingRef.current.querySelectorAll("span.block");
      tl.fromTo(
        lines,
        { opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" },
        { opacity: 1, y: 0, clipPath: "inset(0 0 0 0)", duration: 0.9, stagger: 0.1, ease: "power3.out" },
        0.3
      );
    }

    // Paragraph
    tl.fromTo(
      paragraphRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      0.9
    );

    // CTA
    tl.fromTo(
      ctaRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      1.0
    );
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen min-h-[100svh] w-full overflow-hidden bg-[#06060a]"
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636500cff5f?w=1200&q=80"
          alt=""
          className="w-full h-full object-cover opacity-[0.06] grayscale"
          aria-hidden="true"
        />
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#1E8C68]/[0.08] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#5CF2B0]/[0.05] blur-[100px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.15)] to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.08)] to-transparent" />
      </div>

      {/* Hero Background Effect - Spline/WebGL */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <HeroSplineVisual />
      </div>

      <div className="relative w-full max-w-full px-6 md:px-10 lg:px-[10vw] pt-[140px] md:pt-[160px] pb-20 md:pb-28 flex flex-col items-start min-h-[100svh]">
        {/* Text Column - Left aligned, full width */}
        <div className="w-full max-w-[680px] z-10">
          <div ref={tagRef} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(10,24,23,0.45)] backdrop-blur-[8px] border border-[rgba(92,242,176,0.1)] mb-8 md:mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E8C68] animate-pulse" />
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.2em] text-[#DCE9E2]/60 uppercase">Full-Stack IT & AI Solutions</span>
          </div>

          <h1 ref={headingRef} className="text-[clamp(3.2rem,10vw,7.5rem)] font-display font-light leading-[0.9] tracking-[-0.035em] text-[#DCE9E2] mb-8 md:mb-10">
            <span className="block">WE BUILD WHAT</span>
            <span className="block text-gold">YOUR BUSINESS</span>
            <span className="block">NEEDS NEXT.</span>
          </h1>

          <p ref={paragraphRef} className="text-[17px] md:text-[20px] leading-[1.6] text-[#7A9A91] max-w-[480px] mb-10 md:mb-12">
            AI systems, software products, web platforms and mobile applications engineered from idea to production.
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-4 md:gap-5">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 text-[11px] md:text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0A1817] text-[#DCE9E2] border border-[#16302C] px-7 md:px-9 py-3.5 md:py-4 rounded-[2px] hover:border-[rgba(92,242,176,0.35)] hover:text-[#5CF2B0] transition-all duration-300"
            >
              Start a Project
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
            <motion.a
              href="#work"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2 text-[11px] md:text-[12px] font-medium tracking-[0.1em] uppercase text-[#7A9A91] hover:text-[#DCE9E2] transition-colors duration-300 border-b border-[rgba(92,242,176,0.15)] hover:border-[rgba(92,242,176,0.4)] pb-0.5"
            >
              Explore Our Work
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#7A9A91]/60">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[rgba(92,242,176,0.2)] to-transparent" />
      </motion.div>
    </section>
  );
}
