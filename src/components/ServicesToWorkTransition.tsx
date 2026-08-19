"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesToWorkTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const gridLines = ref.current?.querySelectorAll(".grid-line");
      if (gridLines) {
        gsap.fromTo(
          gridLines,
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 0.5,
            duration: 0.7,
            ease: "power2.out",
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
      className="relative w-full h-20 md:h-28 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex items-center justify-center gap-8 md:gap-16">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-px h-8 md:h-12 bg-gradient-to-b from-transparent via-[rgba(92,242,176,0.15)] to-transparent grid-line origin-top" />
        ))}
      </div>
      <span className="absolute top-[35%] left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.3em] uppercase text-[#5CF2B0]/20">
        ARCHITECTURE
      </span>
    </div>
  );
}
