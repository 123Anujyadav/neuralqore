"use client";

import { useRef, useState, useEffect } from "react";
import { useScrollReveal, useStaggerReveal } from "@/utils/animations";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import AboutTechVisual from "./AboutTechVisual";

const capabilityCards = [
  {
    title: "Full-Stack Engineering",
    description: "Web, mobile, backend, AI/ML — all under one roof with unified architecture.",
    accent: "#5CF2B0",
    accentRgb: "92,242,176",
  },
  {
    title: "Industry Experience",
    description: "Healthcare, hospitality, food & delivery, e-commerce, gaming, retail, and enterprise systems.",
    accent: "#1E8C68",
    accentRgb: "30,140,104",
  },
  {
    title: "Modern Technology",
    description: "Python, Node.js, Java, React, MongoDB, SQL/NoSQL, cloud infrastructure, and AI frameworks.",
    accent: "#E8C15A",
    accentRgb: "232,193,90",
  },
];

export default function About() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useScrollReveal(labelRef, { y: 15, duration: 0.6, start: "top 85%" });
  useScrollReveal(headingRef, { y: 25, duration: 0.8, delay: 0.1, start: "top 85%" });
  useScrollReveal(paragraphRef, { y: 20, duration: 0.7, delay: 0.2, start: "top 85%" });
  useScrollReveal(ctaRef, { y: 15, duration: 0.6, delay: 0.3, start: "top 85%" });
  useScrollReveal(visualRef, { y: 25, duration: 0.8, delay: 0.15, start: "top 85%" });
  useStaggerReveal(cardsRef, "> div", { y: 18, duration: 0.5, stagger: 0.07, start: "top 85%" });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    let ticking = false;
    const handleMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const visual = visualRef.current;
          if (visual) {
            const rect = visual.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const x = ((e.clientX - centerX) / (rect.width / 2)) * 100;
            const y = ((e.clientY - centerY) / (rect.height / 2)) * 100;

            setMousePos({
              x: Math.max(-100, Math.min(100, x)),
              y: Math.max(-100, Math.min(100, y)),
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [prefersReducedMotion]);

  return (
    <section id="about" className="relative bg-[#07110F] border-y border-[rgba(92,242,176,0.08)] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[rgba(92,242,176,0.015)] to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[rgba(30,140,104,0.04)] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[rgba(232,193,90,0.02)] rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-12 py-14 md:py-18 lg:py-20 xl:py-24 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-12 xl:gap-16">
          {/* Left Column: ~48% width - Label, Headline, Paragraph, CTA */}
          <div className="w-full lg:w-[48%] xl:w-[47%] flex flex-col justify-start">
            <span
              ref={labelRef}
              className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/80 uppercase mb-4 md:mb-5 block"
            >
              ABOUT US
            </span>

            <h2
              ref={headingRef}
              className="text-[clamp(2.1rem,3.8vw,3.5rem)] font-display font-light leading-[1.02] tracking-[-0.03em] text-[#DCE9E2] mb-5 md:mb-7"
            >
              SOFTWARE THAT SOLVES REAL BUSINESS PROBLEMS.
            </h2>

            <p
              ref={paragraphRef}
              className="text-[15px] md:text-[16px] leading-[1.65] text-[#7A9A91] max-w-[500px] mb-7 md:mb-9"
            >
              We are a full-stack IT solutions company delivering end-to-end software, web, mobile, and AI/ML development. From startup MVPs to enterprise-grade platforms, our expert engineering team designs, builds, and scales any application your business needs.
            </p>

            <a
              ref={ctaRef}
              href="#contact"
              className="group inline-flex items-center gap-2 text-[11px] font-mono font-semibold tracking-[0.16em] uppercase text-[#5CF2B0] hover:text-[#DCE9E2] transition-all duration-300 border-b border-[rgba(92,242,176,0.3)] hover:border-[#5CF2B0] pb-1 self-start"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right Column: ~52% width - Technology Visual + Capability Cards */}
          <div className="w-full lg:w-[52%] xl:w-[53%] flex flex-col gap-4 md:gap-5">
            {/* Contained Technology Architecture Visual */}
            <div ref={visualRef} className="w-full relative">
              <AboutTechVisual mousePosition={mousePos} />
            </div>

            {/* Capability Cards Stack */}
            <div ref={cardsRef} className="flex flex-col gap-3">
              {capabilityCards.map((card, index) => {
                const isHovered = hoveredCard === index && !prefersReducedMotion;
                return (
                  <div
                    key={card.title}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="group relative rounded-lg p-3.5 md:p-4 transition-all duration-300 ease-out border"
                    style={{
                      backgroundColor: isHovered ? "rgba(10, 26, 24, 0.65)" : "rgba(10, 24, 23, 0.45)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      borderColor: isHovered ? `rgba(${card.accentRgb}, 0.35)` : "rgba(92, 242, 176, 0.08)",
                      transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                      boxShadow: isHovered
                        ? `0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 15px -3px rgba(${card.accentRgb}, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.05)`
                        : "inset 0 1px 0 rgba(255, 255, 255, 0.02)",
                    }}
                  >
                    {/* Subtle top hairline highlight */}
                    <div
                      className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300 pointer-events-none rounded-t-lg"
                      style={{
                        background: `linear-gradient(90deg, transparent, rgba(${card.accentRgb}, 0.5), transparent)`,
                        opacity: isHovered ? 1 : 0,
                      }}
                    />

                    <div className="flex items-start gap-3">
                      {/* Left accent indicator dot */}
                      <div className="pt-1 shrink-0">
                        <div
                          className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                          style={{
                            backgroundColor: card.accent,
                            boxShadow: isHovered ? `0 0 8px ${card.accent}` : "none",
                            transform: isHovered ? "scale(1.25)" : "scale(1)",
                          }}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3
                          className="text-[14px] md:text-[15px] font-medium leading-snug mb-1 transition-colors duration-300"
                          style={{ color: isHovered ? card.accent : "#DCE9E2" }}
                        >
                          {card.title}
                        </h3>
                        <p className="text-[12.5px] md:text-[13.5px] text-[#7A9A91] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}