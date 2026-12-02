"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useHydrationSafeReducedMotion } from "@/components/motion/useHydrationSafeReducedMotion";

interface CinematicMediaBackdropProps {
  posterSrc: string;
  posterAlt: string;
  videoSrc?: string;
  hasLocalVideo?: boolean;
  variant?: "neural" | "voice" | "clinical";
}

/**
 * Renders optimized local hero imagery layered with subtle GPU-friendly
 * SVG/CSS motion-graphics, and automatically upgrades to a lazy-loaded
 * local Veo .mp4 video when present in `public/videos/`.
 */
export default function CinematicMediaBackdrop({
  posterSrc,
  posterAlt,
  videoSrc,
  hasLocalVideo = false,
  variant = "neural",
}: CinematicMediaBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useHydrationSafeReducedMotion();
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (prefersReduced || !isInView) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [prefersReduced, isInView]);

  return (
    <div ref={containerRef} className="nq-intro-settle absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Base Optimized Local Image */}
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        sizes="100vw"
        priority
        className={`object-cover transition-transform duration-1000 ${
          variant === "voice" ? "opacity-35" : "opacity-30"
        }`}
      />

      {/* Optional Local Video Asset (renders only when verified local file exists) */}
      {hasLocalVideo && videoSrc && !prefersReduced && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      )}

      {/* Architectural Navy & Subtle Teal Atmospheric Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "voice"
              ? `radial-gradient(ellipse 65% 55% at 72% 38%, rgba(34,199,214,0.14) 0%, transparent 65%),
                 radial-gradient(ellipse 50% 45% at 18% 78%, rgba(14,132,154,0.12) 0%, transparent 60%)`
              : variant === "clinical"
              ? `radial-gradient(ellipse 65% 55% at 75% 30%, rgba(14,132,154,0.16) 0%, transparent 65%),
                 radial-gradient(ellipse 55% 45% at 20% 80%, rgba(34,199,214,0.08) 0%, transparent 60%)`
              : `radial-gradient(ellipse 70% 55% at 75% 25%, rgba(34,199,214,0.12) 0%, transparent 65%),
                 radial-gradient(ellipse 55% 45% at 20% 75%, rgba(14,132,154,0.14) 0%, transparent 60%)`,
        }}
      />

      {/* Scrim for crisp typographic legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061322] via-[#061322]/78 to-[#061322]/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#061322]/65 via-transparent to-[#061322]" />
    </div>
  );
}
