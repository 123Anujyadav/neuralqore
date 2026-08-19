"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TechnologyToCTATransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const nodes = ref.current?.querySelectorAll(".system-node");
      if (nodes) {
        gsap.fromTo(
          nodes,
          { scale: 1.5, opacity: 0, x: (i: number) => (i % 2 === 0 ? 20 : -20) },
          {
            scale: 1,
            opacity: 0.7,
            x: 0,
            duration: 0.7,
            ease: "back.out(1.2)",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 0.8,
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
      className="relative w-full h-24 md:h-36 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-4 md:gap-6">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="system-node w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#1E8C68]/30 border border-[rgba(92,242,176,0.15)] shadow-[0_0_8px_rgba(30,140,104,0.3)]"
          />
        ))}
      </div>
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.08)] to-transparent" />
      <span className="absolute top-[65%] left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.3em] uppercase text-[#5CF2B0]/20">
        SYSTEM COMPLETE
      </span>
    </div>
  );
}
