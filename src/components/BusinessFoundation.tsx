"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

interface BusinessNode {
  id: string;
  label: string;
  desc: string;
  accent: string;
  accentRgb: string;
  xPercent: number;
  yPercent: number;
}

const BUSINESS_NODES: BusinessNode[] = [
  { id: "data", label: "DATA", desc: "Intelligence", accent: "#E8C15A", accentRgb: "232,193,90", xPercent: 50, yPercent: 14 },
  { id: "strategy", label: "STRATEGY", desc: "Business goals", accent: "#5CF2B0", accentRgb: "92,242,176", xPercent: 15, yPercent: 50 },
  { id: "execution", label: "EXECUTION", desc: "Delivery", accent: "#5CF2B0", accentRgb: "92,242,176", xPercent: 85, yPercent: 50 },
  { id: "growth", label: "GROWTH", desc: "Scale", accent: "#1E8C68", accentRgb: "30,140,104", xPercent: 50, yPercent: 86 },
];

export default function BusinessFoundation() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isInView, setIsInView] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [time, setTime] = useState(0);
  const animFrameRef = useRef<number | null>(null);

  // Viewport intersection observer to avoid running RAF loops offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "100px 0px 100px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // RAF loop for traveling particles and gentle ambient pulse (active only when in viewport)
  useEffect(() => {
    if (prefersReduced || !isInView) {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      return;
    }

    let start = performance.now() - time * 1000;
    const loop = (now: number) => {
      setTime((now - start) / 1000);
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [prefersReduced, isInView]);

  // Mouse parallax tracker with RAF throttling
  useEffect(() => {
    if (prefersReduced || !isInView || typeof window === "undefined") return;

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
  }, [prefersReduced, isInView]);

  // GSAP scroll entrance reveal
  useEffect(() => {
    const heading = headingRef.current;
    const para = paraRef.current;
    const visual = visualRef.current;
    if (!heading || !para || !visual) return;

    if (prefersReduced) {
      gsap.set([heading, para, visual], { opacity: 1, y: 0 });
      return;
    }

    gsap.set(heading.querySelectorAll(".bf-line-reveal"), { opacity: 0, y: 25 });
    gsap.set(para, { opacity: 0, y: 18 });
    gsap.set(visual, { opacity: 0, y: 30, scale: 0.98 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heading,
        start: "top 80%",
        once: true,
      },
    });

    tl.to(heading.querySelectorAll(".bf-line-reveal"), {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.09,
      ease: "power3.out",
    })
      .to(para, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.2)
      .to(visual, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }, 0.25);

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === heading) st.kill();
      });
    };
  }, [prefersReduced]);

  // Particle positions along 4 cardinal pathways (center = 50%, 50%)
  const particles = useMemo(() => {
    if (prefersReduced) return [];
    return [
      { id: "top", progress: (time * 0.45) % 1, fromX: 50, fromY: 14, toX: 50, toY: 50, color: "#E8C15A" },
      { id: "left", progress: ((time * 0.45) + 0.25) % 1, fromX: 15, fromY: 50, toX: 50, toY: 50, color: "#5CF2B0" },
      { id: "right", progress: ((time * 0.45) + 0.5) % 1, fromX: 85, fromY: 50, toX: 50, toY: 50, color: "#5CF2B0" },
      { id: "bottom", progress: ((time * 0.45) + 0.75) % 1, fromX: 50, fromY: 86, toX: 50, toY: 50, color: "#1E8C68" },
    ];
  }, [time, prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="business-foundation"
      className="relative overflow-hidden bg-[#07110F] border-y border-[rgba(92,242,176,0.08)]"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 55% at 65% 50%, rgba(30,140,104,0.05) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 25% 40%, rgba(232,193,90,0.02) 0%, transparent 60%),
            linear-gradient(180deg, rgba(6,6,10,0.4) 0%, transparent 50%, rgba(6,6,10,0.4) 100%)
          `,
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 lg:px-12 py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[46%_54%] gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* LEFT: Eyebrow + Editorial serif headline + Supporting copy */}
          <div className="flex flex-col justify-center">
            {/* Eyebrow */}
            <span
              className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] uppercase block mb-6 md:mb-7 text-[#5CF2B0]/80"
            >
              Foundation
            </span>

            {/* Large editorial headline */}
            <div ref={headingRef} aria-label="Built Around Your Business." className="space-y-0.5">
              {["BUILT", "AROUND", "YOUR", "BUSINESS."].map((word) => (
                <div key={word} className="bf-line-reveal overflow-hidden">
                  <h2
                    className="font-display font-light tracking-[-0.035em] leading-[0.9] text-[#DCE9E2]"
                    style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.5rem)" }}
                  >
                    {word}
                  </h2>
                </div>
              ))}
            </div>

            {/* Supporting paragraph */}
            <p
              ref={paraRef}
              className="mt-6 md:mt-8 leading-relaxed max-w-[460px] text-[#7A9A91]"
              style={{
                fontSize: "clamp(15px, 1.1vw, 17px)",
                lineHeight: 1.7,
              }}
            >
              We don&apos;t start with technology.
              <br />
              We start with what needs to move.
            </p>

            {/* Metadata Pill */}
            <div className="mt-8 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5CF2B0] animate-pulse" />
              <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#7A9A91]/80 uppercase">
                COGNITIVE ARCHITECTURE // ACTIVE
              </span>
            </div>
          </div>

          {/* RIGHT: AI Intelligence Head + Integrated Business Architecture System */}
          <div
            ref={visualRef}
            className="relative flex items-center justify-center w-full"
          >
            <div
              className="relative w-full max-w-[580px] aspect-[4/3.3] sm:aspect-[4/3.1] rounded-xl overflow-hidden border border-[rgba(92,242,176,0.12)] bg-[#071311]/80 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7),0_0_40px_-15px_rgba(30,140,104,0.15)]"
              style={{
                transform: !prefersReduced
                  ? `perspective(1000px) rotateX(${-mousePos.y * 0.02}deg) rotateY(${mousePos.x * 0.02}deg)`
                  : "none",
                transition: "transform 0.3s ease-out",
              }}
            >
              {/* Top Hairline Light Reflection */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.35)] to-transparent pointer-events-none z-30" />

              {/* Header Telemetry Bar */}
              <div className="relative z-20 flex items-center justify-between px-4 py-2 border-b border-[rgba(92,242,176,0.08)] bg-[rgba(6,16,14,0.7)] backdrop-blur-sm select-none">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5CF2B0] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5CF2B0]" />
                  </span>
                  <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#5CF2B0]/85 uppercase">
                    COGNITIVE FOUNDATION // v3.2
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[9px] text-[#7A9A91]/80 tracking-wider">
                  <span className="hidden sm:inline-block">DATA • STRATEGY • EXECUTION • GROWTH</span>
                  <span className="text-[#5CF2B0] bg-[rgba(92,242,176,0.08)] px-1.5 py-0.5 rounded text-[8.5px]">
                    ONLINE
                  </span>
                </div>
              </div>

              {/* AI Head Image Focal Layer with Soft Edge Mask and Dark luxury grading */}
              <div
                className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
                style={{
                  transform: !prefersReduced
                    ? `translate3d(${(mousePos.x / 100) * 4}px, ${(mousePos.y / 100) * 3}px, 0) scale(1.03)`
                    : "none",
                  transition: "transform 0.25s ease-out",
                }}
              >
                {/* Embedded Futuristic AI Head Image */}
                <Image
                  src="/foundation-ai-intelligence.png"
                  alt="Futuristic AI Cognitive Intelligence Architecture"
                  fill
                  sizes="(max-width: 768px) 100vw, 580px"
                  className="object-contain object-center select-none"
                  priority={false}
                  style={{
                    filter: "drop-shadow(0 0 25px rgba(30,140,104,0.3))",
                    maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 45%, transparent 92%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 45%, transparent 92%)",
                  }}
                />

                {/* Dark atmospheric overlay + subtle emerald/teal grading */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071311] via-[#071311]/40 to-[#071311]/60 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071311]/70 via-transparent to-[#071311]/70 pointer-events-none" />
                <div className="absolute inset-0 bg-[rgba(10,24,23,0.25)] mix-blend-color-burn pointer-events-none" />
              </div>

              {/* SVG Overlay: Architectural Bus Lines, Radar Circles, and Traveling Pulses */}
              <div className="absolute inset-0 z-10 pointer-events-none">
                <svg
                  viewBox="0 0 580 435"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="fd-core-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#1E8C68" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#1E8C68" stopOpacity="0" />
                    </radialGradient>
                    <filter id="fd-glow-sm" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="3" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="fd-glow-md" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="6" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Concentric Radar Rings */}
                  <circle cx="290" cy="217" r="80" fill="none" stroke="#1E8C68" strokeOpacity="0.15" strokeWidth="0.8" strokeDasharray="3 6" />
                  <circle cx="290" cy="217" r="140" fill="none" stroke="#5CF2B0" strokeOpacity="0.08" strokeWidth="0.6" strokeDasharray="2 8" />

                  {/* Architecture Bus Lines connecting nodes to center */}
                  <g stroke="rgba(92,242,176,0.22)" strokeWidth="1" strokeDasharray="3 4">
                    {/* Top bus to DATA */}
                    <line x1="290" y1="217" x2="290" y2="85" />
                    {/* Left bus to STRATEGY */}
                    <line x1="290" y1="217" x2="110" y2="217" />
                    {/* Right bus to EXECUTION */}
                    <line x1="290" y1="217" x2="470" y2="217" />
                    {/* Bottom bus to GROWTH */}
                    <line x1="290" y1="217" x2="290" y2="350" />
                  </g>

                  {/* Traveling Signal Particles */}
                  {!prefersReduced && particles.map((p) => {
                    const currentX = (p.fromX + (p.toX - p.fromX) * p.progress) * 5.8;
                    const currentY = (p.fromY + (p.toY - p.fromY) * p.progress) * 4.35;
                    return (
                      <circle
                        key={p.id}
                        cx={currentX}
                        cy={currentY}
                        r="2.5"
                        fill={p.color}
                        opacity="0.85"
                        filter="url(#fd-glow-sm)"
                      />
                    );
                  })}

                  {/* Center Core Node Halo */}
                  <circle cx="290" cy="217" r="42" fill="url(#fd-core-glow)" />
                  <circle cx="290" cy="217" r="32" fill="#071513" fillOpacity="0.8" stroke="#1E8C68" strokeOpacity="0.5" strokeWidth="1" />
                  <circle cx="290" cy="217" r="22" fill="none" stroke="#5CF2B0" strokeOpacity="0.25" strokeWidth="0.7" strokeDasharray="2 4" />
                </svg>
              </div>

              {/* Central Business Core Hologram Badge */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center justify-center text-center"
              >
                <span className="font-mono text-[9px] tracking-[0.2em] font-semibold text-[#5CF2B0] drop-shadow-[0_0_8px_rgba(92,242,176,0.5)]">
                  BUSINESS
                </span>
                <span className="font-mono text-[6.5px] tracking-[0.18em] text-[#7A9A91]/90 uppercase">
                  CORE
                </span>
              </div>

              {/* 4 Interactive Architecture Glass Badges (DATA, STRATEGY, EXECUTION, GROWTH) */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                {BUSINESS_NODES.map((node) => {
                  const isHovered = hoveredNode === node.id;
                  return (
                    <div
                      key={node.id}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
                      style={{
                        left: `${node.xPercent}%`,
                        top: `${node.yPercent}%`,
                      }}
                    >
                      <div
                        className="relative flex flex-col items-center px-3 py-1.5 rounded-md backdrop-blur-md transition-all duration-300 border"
                        style={{
                          backgroundColor: isHovered ? "rgba(10, 26, 24, 0.9)" : "rgba(7, 19, 17, 0.75)",
                          borderColor: isHovered ? node.accent : "rgba(92, 242, 176, 0.15)",
                          boxShadow: isHovered
                            ? `0 0 20px -3px rgba(${node.accentRgb}, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.1)`
                            : "inset 0 1px 0 rgba(255, 255, 255, 0.03)",
                          transform: isHovered ? "scale(1.08)" : "scale(1)",
                        }}
                      >
                        {/* Node Label */}
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                            style={{
                              backgroundColor: node.accent,
                              boxShadow: isHovered ? `0 0 8px ${node.accent}` : "none",
                            }}
                          />
                          <span
                            className="font-mono text-[9px] md:text-[10px] tracking-[0.15em] font-medium transition-colors duration-300"
                            style={{ color: isHovered ? "#FFFFFF" : node.accent }}
                          >
                            {node.label}
                          </span>
                        </div>

                        {/* Node Subtitle */}
                        <span className="font-mono text-[7px] md:text-[7.5px] tracking-wider text-[#7A9A91] mt-0.5 opacity-80">
                          {node.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Footer Telemetry Strip */}
              <div className="absolute bottom-1.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-20">
                <span className="font-mono text-[8px] text-[#7A9A91]/65 tracking-wider">
                  {hoveredNode
                    ? `NODE ACTIVE // ${BUSINESS_NODES.find((n) => n.id === hoveredNode)?.desc.toUpperCase()}`
                    : "ARCHITECTURE // PURPOSE-BUILT FOR ENTERPRISES"}
                </span>
                <span className="font-mono text-[8px] text-[#5CF2B0]/70 tracking-wider">
                  SYS: OPERATIONAL
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Subtle Transition Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none w-full h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.1)] to-transparent"
      />
    </section>
  );
}