"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutToServicesTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const streamDots = ref.current?.querySelectorAll(".stream-dot");
      if (streamDots) {
        gsap.fromTo(
          streamDots,
          { y: -10, opacity: 0 },
          {
            y: 0,
            opacity: 0.6,
            duration: 0.8,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 15%",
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
      className="relative w-full h-20 md:h-28 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.08)] to-transparent" />
      <div className="absolute top-[40%] left-0 right-0 flex justify-center gap-16 md:gap-24">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="stream-dot w-1 h-1 rounded-full bg-[#5CF2B0]/30"
          />
        ))}
      </div>
      <span className="absolute top-[60%] left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.3em] uppercase text-[#5CF2B0]/20">
        DATA STREAM
      </span>
    </div>
  );
}
