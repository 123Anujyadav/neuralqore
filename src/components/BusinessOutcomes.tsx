"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    num: "01",
    label: "AUTOMATE",
    body: "Intelligent systems that eliminate repetitive work and operational friction.",
  },
  {
    num: "02",
    label: "CONNECT",
    body: "Products, platforms and workflows that operate as one unified system.",
  },
  {
    num: "03",
    label: "PREDICT",
    body: "AI and data intelligence that helps teams make better decisions, faster.",
  },
  {
    num: "04",
    label: "SCALE",
    body: "Reliable software foundations designed to evolve with the business.",
  },
];

export default function BusinessOutcomes() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const para = paraRef.current;
    const pillarsEl = pillarsRef.current;
    const visual = visualRef.current;
    if (!section || !headline || !para || !pillarsEl || !visual) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set([headline, para, pillarsEl, visual], { opacity: 1, y: 0 });
      return;
    }

    // Initial hidden states
    gsap.set(headline.querySelectorAll(".bo-line-reveal"), { opacity: 0, y: 25 });
    gsap.set(para, { opacity: 0, y: 18 });
    gsap.set(pillarsEl.querySelectorAll(".bo-pillar"), { opacity: 0, y: 16 });
    gsap.set(visual, { opacity: 0, y: 30 });

    // Master timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 78%",
        end: "bottom 20%",
        once: true,
      },
    });

    // Headline reveal
    tl.to(
      headline.querySelectorAll(".bo-line-reveal"),
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      },
      0
    );

    // Paragraph
    tl.to(para, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, 0.3);

    // Pillars
    tl.to(
      pillarsEl.querySelectorAll(".bo-pillar"),
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
      },
      0.45
    );

    // Right visual glass panel reveal
    tl.to(
      visual,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      0.35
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
      id="outcomes"
      className="relative overflow-hidden"
      style={{ background: "#07110F" }}
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 55% at 75% 50%, rgba(30,140,104,0.06) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 20% 70%, rgba(92,242,176,0.03) 0%, transparent 60%)
          `,
        }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32 lg:py-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[46%_54%] gap-12 lg:gap-14 items-center">
          {/* ── LEFT: Editorial headline + description + pillars ── */}
          <div>
            {/* Eyebrow */}
            <span
              className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] uppercase block mb-6 md:mb-8"
              style={{ color: "rgba(92,242,176,0.75)" }}
            >
              Outcomes
            </span>

            {/* Large editorial headline */}
            <div ref={headlineRef} aria-label="Business Outcomes, Engineered.">
              {["BUSINESS", "OUTCOMES,", "ENGINEERED."].map((word, i) => (
                <div key={word} className="bo-line-reveal overflow-hidden">
                  <h2
                    className="font-display font-light tracking-[-0.04em] leading-[0.88] text-[#DCE9E2]"
                    style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)" }}
                  >
                    {i === 1 ? (
                      <>
                        {word.slice(0, -1)}
                        <span style={{ color: "#5CF2B0" }}>{word.slice(-1)}</span>
                      </>
                    ) : (
                      word
                    )}
                  </h2>
                </div>
              ))}
            </div>

            {/* Supporting paragraph */}
            <p
              ref={paraRef}
              className="mt-6 md:mt-8 leading-relaxed max-w-[480px]"
              style={{
                fontSize: "clamp(14px, 1.1vw, 16.5px)",
                color: "#7A9A91",
                lineHeight: 1.75,
              }}
            >
              Technology should do more than work.
              <br />
              It should move your business forward — reducing friction,
              connecting systems, and building foundations that scale with
              your ambition.
            </p>

            {/* Four pillars */}
            <div
              ref={pillarsRef}
              className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {pillars.map((p) => (
                <div
                  key={p.num}
                  className="bo-pillar group transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    padding: "1.1rem 1.25rem",
                    background: "rgba(10,24,23,0.55)",
                    border: "1px solid rgba(92,242,176,0.1)",
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div
                    className="font-mono mb-1.5 flex items-center justify-between"
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.2em",
                      color: "rgba(92,242,176,0.8)",
                    }}
                  >
                    <span>
                      {p.num} / {p.label}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12.5px",
                      color: "#7A9A91",
                      lineHeight: 1.55,
                    }}
                  >
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: User's Attached Reference Image in Dark Luxury Glass Panel ── */}
          <div
            ref={visualRef}
            className="group/visual relative w-full aspect-[16/11] lg:aspect-[16/11.5] rounded-2xl overflow-hidden border border-[rgba(92,242,176,0.14)] hover:border-[rgba(92,242,176,0.32)] bg-[rgba(10,24,23,0.6)] backdrop-blur-[12px] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_30px_-10px_rgba(30,140,104,0.15)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.22)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between p-5 md:p-7"
          >
            {/* Top Hairline Light Reflection */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.45)] to-transparent pointer-events-none z-30" />

            {/* Attached Photograph Layer */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/images/business-outcomes-collaboration.jpg"
                alt="Business Outcomes and Technology Collaboration"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 720px"
                className="object-cover object-center select-none transition-all duration-700 ease-out group-hover/visual:scale-105 opacity-80 group-hover/visual:opacity-95"
                style={{
                  filter: "contrast(1.06) brightness(0.95)",
                }}
                priority={false}
              />

              {/* Ambient atmospheric teal glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `
                    radial-gradient(ellipse 65% 50% at 80% 20%, rgba(92,242,176,0.14) 0%, transparent 60%),
                    radial-gradient(ellipse 55% 45% at 20% 80%, rgba(30,140,104,0.12) 0%, transparent 60%)
                  `,
                }}
              />

              {/* Dark luxury gradient overlays for integration & legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07110F]/95 via-[#07110F]/40 to-transparent pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#07110F]/65 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-[rgba(10,24,23,0.15)] mix-blend-multiply pointer-events-none" />
            </div>

            {/* Top Telemetry Header Strip */}
            <div className="relative z-20 flex items-center justify-between select-none">
              <div className="flex items-center gap-2 bg-[rgba(6,16,14,0.8)] backdrop-blur-md px-3 py-1.5 rounded-full border border-[rgba(92,242,176,0.18)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5CF2B0] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5CF2B0]" />
                </span>
                <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#5CF2B0] uppercase font-medium">
                  STRATEGY // COLLABORATION
                </span>
              </div>
              <div className="font-mono text-[8.5px] md:text-[9.5px] text-[#DCE9E2] bg-[rgba(6,16,14,0.8)] backdrop-blur-md border border-[rgba(92,242,176,0.15)] px-2.5 py-1.5 rounded-full tracking-wider">
                PRODUCTION OUTCOMES
              </div>
            </div>

            {/* Bottom Content Area with Drop Shadow */}
            <div className="relative z-20 mt-auto pt-6 select-none">
              <div className="inline-block bg-[rgba(6,16,14,0.7)] backdrop-blur-md p-3.5 md:p-4 rounded-xl border border-[rgba(92,242,176,0.12)]">
                <div className="font-mono text-[9px] tracking-[0.2em] text-[#5CF2B0] uppercase mb-1">
                  ENTERPRISE VELOCITY
                </div>
                <p className="text-[12.5px] md:text-[13.5px] text-[#DCE9E2] leading-snug">
                  Aligning strategic business targets with high-velocity engineering execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom subtle divider line */}
      <div
        aria-hidden="true"
        className="pointer-events-none"
        style={{
          height: "1px",
          background: "rgba(92,242,176,0.07)",
          marginTop: 0,
        }}
      />
    </section>
  );
}
