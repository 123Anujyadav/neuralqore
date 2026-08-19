"use client";

import { useEffect, useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brain, Globe, Smartphone, Database, Code2, Cloud } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { icon: Brain, label: "AI & ML", desc: "Predictive analytics, automation, NLP" },
  { icon: Globe, label: "Web Development", desc: "Corporate sites to complex platforms" },
  { icon: Smartphone, label: "Mobile", desc: "Native Android & iOS applications" },
  { icon: Database, label: "Custom Software", desc: "Enterprise systems, CRM, billing" },
  { icon: Code2, label: "Business Systems", desc: "Hospital, hotel, restaurant platforms" },
  { icon: Cloud, label: "Cloud & DevOps", desc: "Scalable infrastructure & CI/CD" },
];

export default function Trust() {
  const progressRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [spacerHeight, setSpacerHeight] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768 || window.matchMedia("(max-width: 767px)").matches);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const trackW = trackRef.current.scrollWidth;
      const viewW = window.innerWidth;
      const dist = Math.max(0, trackW - viewW);
      setSpacerHeight(dist);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const prefersReduced = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
    if (prefersReduced || isMobile) return;
    if (!trackRef.current || !stickyRef.current || !sectionRef.current) return;
    if (spacerRef.current) spacerRef.current.style.height = `${spacerHeight}px`;

    const progressTl = gsap.fromTo(
      progressRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: stickyRef.current,
          start: "top top",
          end: () => `+=${spacerHeight}`,
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            const total = capabilities.length - 1;
            const activeIndex = Math.round(progress * total);
            const clamped = Math.min(Math.max(activeIndex, 0), total);
            if (indicatorRef.current) indicatorRef.current.textContent = `0${clamped + 1} / 0${capabilities.length}`;
            cardRefs.current.forEach((card, i) => {
              if (!card) return;
              const cardProgress = total ? i / total : 0;
              const distToActive = total ? Math.abs(progress - cardProgress) : 0;
              const activeOpacity = 1;
              const inactiveOpacity = 0.65 + (0.2 * (1 - Math.min(distToActive * 3, 1)));
              gsap.set(card, { opacity: i === clamped ? activeOpacity : inactiveOpacity, scale: i === clamped ? 1.02 : 1 });
            });
          },
        },
      }
    );

    cardRefs.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stickyRef.current,
            start: "top bottom",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      progressTl.scrollTrigger?.kill();
      progressTl.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === stickyRef.current || st.trigger === sectionRef.current) st.kill();
      });
    };
  }, [spacerHeight, isMobile]);

  return (
    <section id="industries" ref={sectionRef} className="relative bg-[#06060a] border-y border-[rgba(92,242,176,0.06)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 pt-28 md:pt-40 lg:pt-52">
        <div className="mb-16 md:mb-24 max-w-[720px]">
          <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] font-display font-light leading-[0.92] tracking-[-0.03em] text-[#DCE9E2] mb-6 md:mb-8">
            End-to-end capabilities.{" "}
            <span className="text-[#7A9A91]">Built for real-world scale.</span>
          </h2>
        </div>
      </div>

      {isMobile ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-6 md:px-10 py-10">
          {capabilities.map((item) => (
            <a
              key={item.label}
              href="#services"
              className="cap-card group relative overflow-hidden bg-[rgba(10,24,23,0.35)] backdrop-blur-[6px] p-8 md:p-10 border border-[rgba(92,242,176,0.06)] hover:border-[rgba(92,242,176,0.2)] hover:bg-[rgba(10,24,23,0.55)] transition-all duration-500 w-full"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.06)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#1E8C68]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative z-10">
                <div className="w-11 h-11 rounded-full border border-[rgba(92,242,176,0.12)] bg-[rgba(10,24,23,0.6)] flex items-center justify-center mb-6 group-hover:border-[rgba(92,242,176,0.3)] group-hover:shadow-[0_0_12px_rgba(30,140,104,0.15)] transition-all duration-300">
                  <item.icon className="w-[18px] h-[18px] text-[#5CF2B0]/70 group-hover:text-[#5CF2B0] transition-colors duration-300" />
                </div>
                <h3 className="text-[16px] md:text-[18px] font-medium text-[#DCE9E2] mb-3 tracking-tight">{item.label}</h3>
                <p className="text-[13px] md:text-[14px] text-[#7A9A91] leading-relaxed">{item.desc}</p>
              </div>
              <div className="absolute bottom-5 right-5 w-1.5 h-1.5 rounded-full bg-[#1E8C68]/20 group-hover:bg-[#1E8C68]/40 group-hover:scale-125 transition-all duration-300" />
            </a>
          ))}
        </div>
      ) : (
        <>
          <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden z-20 bg-[#06060a]/80 backdrop-blur-sm">
            <div className="relative h-full">
              <div className="absolute top-6 left-6 md:left-10 z-30 flex items-center gap-3">
                <span ref={indicatorRef} className="text-[10px] font-mono tracking-[0.2em] text-[#5CF2B0]/40 uppercase shrink-0">01 / 06</span>
                <div className="w-24 md:w-48 h-px bg-[rgba(92,242,176,0.08)] overflow-hidden relative">
                  <div ref={progressRef} className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-[#1E8C68]/40 via-[#5CF2B0]/30 to-[#1E8C68]/10 origin-left" />
                </div>
              </div>
              <div ref={trackRef} className="flex gap-6 px-6 md:px-10 h-full items-center" style={{ width: "max-content" }}>
                {capabilities.map((item, i) => (
                  <a
                    key={item.label}
                    href="#services"
                    ref={(el) => { cardRefs.current[i] = el; }}
                    className="cap-card group relative overflow-hidden bg-[rgba(10,24,23,0.35)] backdrop-blur-[6px] p-8 md:p-10 border border-[rgba(92,242,176,0.06)] hover:border-[rgba(92,242,176,0.2)] hover:bg-[rgba(10,24,23,0.55)] transition-all duration-500 w-[300px] md:w-[380px] lg:w-[400px] shrink-0"
                  >
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.06)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1E8C68]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="w-11 h-11 rounded-full border border-[rgba(92,242,176,0.12)] bg-[rgba(10,24,23,0.6)] flex items-center justify-center mb-6 group-hover:border-[rgba(92,242,176,0.3)] group-hover:shadow-[0_0_12px_rgba(30,140,104,0.15)] transition-all duration-300">
                        <item.icon className="w-[18px] h-[18px] text-[#5CF2B0]/70 group-hover:text-[#5CF2B0] transition-colors duration-300" />
                      </div>
                      <h3 className="text-[16px] md:text-[18px] font-medium text-[#DCE9E2] mb-3 tracking-tight group-hover:text-[#DCE9E2] transition-colors duration-300">{item.label}</h3>
                      <p className="text-[13px] md:text-[14px] text-[#7A9A91] leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="absolute bottom-5 right-5 w-1.5 h-1.5 rounded-full bg-[#1E8C68]/20 group-hover:bg-[#1E8C68]/40 group-hover:scale-125 transition-all duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          {!isMobile && <div ref={spacerRef} />}
        </>
      )}
    </section>
  );
}
