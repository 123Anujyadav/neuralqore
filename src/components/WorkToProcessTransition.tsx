"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WorkToProcessTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const nodes = ref.current?.querySelectorAll(".pipeline-node");
      if (nodes) {
        gsap.fromTo(
          nodes,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 0.7,
            duration: 0.5,
            ease: "back.out(1.5)",
            stagger: 0.1,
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-3 md:gap-4">
        {[...Array(7)].map((_, i) => (
          <span key={i} className="pipeline-node w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#1E8C68]/40 border border-[rgba(92,242,176,0.15)]" />
        ))}
      </div>
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.12)] to-transparent" />
      <span className="absolute top-[60%] left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.3em] uppercase text-[#5CF2B0]/20">
        ENGINEERING
      </span>
    </div>
  );
}
