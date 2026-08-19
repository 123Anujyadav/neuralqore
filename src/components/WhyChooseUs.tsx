"use client";

import { useRef } from "react";
import Image from "next/image";
import { ShieldCheck, Layers, Zap, Globe2, ArrowRight } from "lucide-react";
import { useScrollReveal, useStaggerReveal } from "@/utils/animations";
import { useReducedMotion } from "motion/react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Expert Team",
    tag: "TALENT // MULTI-STACK",
    image: "/images/why-01-team.jpg",
    desc: "Skilled developers and engineers experienced across multiple industries and technology stacks.",
  },
  {
    icon: Layers,
    title: "End-to-End Development",
    tag: "LIFECYCLE // FULL-STACK",
    image: "/images/why-02-end-to-end.jpg",
    desc: "From idea and design to deployment and support — a complete product lifecycle under one team.",
  },
  {
    icon: Zap,
    title: "Custom-Built Solutions",
    tag: "TAILORED // BESPOKE",
    image: "/images/why-03-custom.jpg",
    desc: "Every product is tailored to your specific business requirements, not templated or off-the-shelf.",
  },
  {
    icon: Globe2,
    title: "Modern Technology",
    tag: "TECH STACK // NEXT-GEN",
    image: "/images/why-04-modern-tech.jpg",
    desc: "We use current, market-relevant tools and frameworks to ensure performance and maintainability.",
  },
];

export default function WhyChooseUs() {
  const leftRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useScrollReveal(leftRef, { y: 20, duration: 0.8, start: "top 85%" });
  useStaggerReveal(gridRef, "> div", { y: 25, duration: 0.7, stagger: 0.1, start: "top 85%" });

  return (
    <section id="why-choose-us" className="relative bg-[#06060a]">
      {/* Subtle background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 45% at 20% 40%, rgba(30,140,104,0.04) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 60%, rgba(92,242,176,0.03) 0%, transparent 60%)
          `,
        }}
      />

      {/* Container with tight top padding connecting seamlessly with the previous section */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 pt-6 md:pt-10 lg:pt-12 pb-24 md:pb-32 lg:pb-36 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 lg:gap-20">
          {/* Left: Title & Copy (Sticky on large screens) */}
          <div ref={leftRef} className="lg:max-w-[420px] xl:max-w-[480px] shrink-0 lg:sticky lg:top-28">
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/80 uppercase mb-3 md:mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-light leading-[0.92] tracking-[-0.03em] text-[#DCE9E2] mb-5 md:mb-6">
              BUILT FOR <br />
              <span className="text-[#7A9A91]">REAL OUTCOMES.</span>
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#7A9A91] leading-relaxed mb-8 md:mb-10 max-w-[440px]">
              We measure what matters — accuracy, delivery timelines, and long-term scalability — so every sprint ships business value, not just features.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.15em] uppercase text-[#5CF2B0] hover:text-[#DCE9E2] transition-colors duration-300 border-b border-[rgba(92,242,176,0.25)] hover:border-[rgba(92,242,176,0.6)] pb-1"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Right: 2x2 Feature Showcase Cards */}
          <div ref={gridRef} className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="group/card relative bg-[rgba(10,24,23,0.55)] backdrop-blur-[12px] rounded-2xl overflow-hidden border border-[rgba(92,242,176,0.12)] hover:border-[rgba(92,242,176,0.3)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_25px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.22)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Top Hairline Light Accent */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.4)] to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none z-30" />

                {/* Top Technology Image Area */}
                <div className="relative h-[145px] sm:h-[155px] md:h-[165px] w-full overflow-hidden bg-gradient-to-br from-[#0A1817] to-[#07110F]">
                  <Image
                    src={b.image}
                    alt={b.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover select-none opacity-75 group-hover/card:opacity-90 transition-all duration-700 ease-out group-hover/card:scale-105"
                    style={{
                      transform: prefersReduced ? "none" : undefined,
                    }}
                    priority={false}
                  />

                  {/* Dark gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07110F] via-[#07110F]/45 to-transparent pointer-events-none" />
                  <div className="absolute top-0 left-0 right-0 h-14 bg-gradient-to-b from-[#07110F]/65 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-[rgba(10,24,23,0.2)] mix-blend-multiply pointer-events-none" />

                  {/* Floating Header: Icon + Telemetry Badge */}
                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
                    <div className="w-8 h-8 rounded-xl border border-[rgba(92,242,176,0.2)] bg-[rgba(6,16,14,0.85)] backdrop-blur-md flex items-center justify-center text-[#5CF2B0] shadow-sm group-hover/card:border-[rgba(92,242,176,0.4)] group-hover/card:bg-[rgba(30,140,104,0.15)] transition-all duration-300">
                      <b.icon className="w-4 h-4 text-[#5CF2B0]" />
                    </div>
                    <span className="font-mono text-[8.5px] md:text-[9.5px] tracking-[0.18em] text-[#5CF2B0] bg-[rgba(6,16,14,0.8)] backdrop-blur-md px-2.5 py-1 rounded-full border border-[rgba(92,242,176,0.15)] uppercase font-medium">
                      {b.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[17px] md:text-[19px] font-display font-light text-[#DCE9E2] mb-2 tracking-tight group-hover/card:text-[#5CF2B0] transition-colors duration-300">
                      {b.title}
                    </h3>
                    <p className="text-[13px] md:text-[14px] text-[#7A9A91] leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
