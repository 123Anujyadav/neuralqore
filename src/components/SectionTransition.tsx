"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionTransition({
  id,
  children,
  direction = "down",
}: {
  id: string;
  children: React.ReactNode;
  direction?: "down" | "up";
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle scale/opacity transition on scroll
      gsap.fromTo(
        containerRef.current,
        { opacity: 0.15 },
        {
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            end: "bottom 70%",
            scrub: 0.8,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div ref={containerRef} id={id} className="relative transition-opacity duration-300">
      {children}
    </div>
  );
}
