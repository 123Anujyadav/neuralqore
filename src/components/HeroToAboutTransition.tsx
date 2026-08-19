"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroToAboutTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const lines = ref.current?.querySelectorAll(".transition-line");
      const dots = ref.current?.querySelectorAll(".transition-dot");

      if (lines) {
        gsap.fromTo(
          lines,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 90%",
              end: "bottom 10%",
              scrub: 0.8,
            },
          }
        );
      }
      if (dots) {
        gsap.fromTo(
          dots,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 0.6,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 30%",
              scrub: 1,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full h-16 md:h-24 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute top-1/2 left-0 right-0 flex items-center gap-4 md:gap-6 opacity-30">
        <div className="transition-line flex-1 h-px bg-gradient-to-r from-transparent via-[#5CF2B0]/30 to-[#1E8C68]/20 origin-left" />
        <span className="transition-dot w-1.5 h-1.5 rounded-full bg-[#1E8C68]/40 shrink-0" />
        <div className="transition-line flex-1 h-px bg-gradient-to-r from-[#1E8C68]/20 via-[#5CF2B0]/30 to-transparent origin-left" />
      </div>
    </div>
  );
}
