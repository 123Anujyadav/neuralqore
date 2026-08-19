"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessToTechnologyTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const signal = ref.current?.querySelector(".signal-line");
      if (signal) {
        gsap.fromTo(
          signal,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.9,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 0.8,
            },
          }
        );
      }
      const pulse = ref.current?.querySelector(".signal-pulse");
      if (pulse) {
        gsap.fromTo(
          pulse,
          { left: "0%", opacity: 0 },
          {
            left: "100%",
            opacity: 1,
            duration: 1.2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 80%",
              end: "bottom 20%",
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
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.15)] to-transparent" />
      <div className="signal-line absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-[#1E8C68]/40 via-[#5CF2B0]/30 to-[#1E8C68]/40 origin-left" />
      <span className="signal-pulse absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#5CF2B0]/60 shadow-[0_0_10px_rgba(92,242,176,0.4)] z-10" />
      <span className="absolute top-[35%] left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.3em] uppercase text-[#5CF2B0]/20">
        PIPELINE COMPLETE
      </span>
    </div>
  );
}
