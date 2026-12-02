"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useHydrationSafeReducedMotion } from "@/components/motion/useHydrationSafeReducedMotion";

interface NetworkInfoLike {
  saveData?: boolean;
}

/**
 * Full-bleed muted neural-network hero video background with immediate static poster
 * fallback, IntersectionObserver pause-on-scroll, Data-Saver awareness, and hydration-safe
 * prefers-reduced-motion compliance. Zero state churn during playback.
 */
export default function HeroVideoBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useHydrationSafeReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
    const saveData = Boolean(conn?.saveData);

    if (prefersReduced || saveData) {
      video.pause();
      video.style.opacity = "0";
      return;
    }

    const attemptPlay = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Graceful fallback: poster image behind the transparent/paused video remains visible
        });
      }
    };

    attemptPlay();

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          attemptPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#061322]"
    >
      {/* Scaled wrapper trims baked-in 16:9 top/bottom letterbox bars while keeping cover center crop */}
      <div className="nq-intro-settle relative w-full h-full scale-[1.24] md:scale-[1.22] transform-gpu">
        {/* Always-present optimized poster fallback prevents LCP blocking or dark flash */}
        <Image
          src="/videos/neuralqore-home-hero-poster.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[64%_center] md:object-center"
          priority
        />

        {!prefersReduced && (
          <video
            ref={videoRef}
            className="relative z-[1] w-full h-full object-cover object-[64%_center] md:object-center"
            src="/videos/neuralqore-home-hero-muted.mp4"
            poster="/videos/neuralqore-home-hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            aria-hidden="true"
          />
        )}
      </div>

      {/* A. Left-side deep navy gradient for crisp headline and CTA readability */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,19,34,0.96) 0%, rgba(6,19,34,0.84) 36%, rgba(6,19,34,0.36) 66%, rgba(6,19,34,0.14) 100%)",
        }}
      />

      {/* B. Smooth bottom transition gradient + subtle top navbar contrast veil */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,19,34,0.72) 0%, rgba(6,19,34,0.08) 26%, rgba(6,19,34,0.12) 68%, rgba(6,19,34,0.92) 92%, #061322 100%)",
        }}
      />

      {/* C. Restrained cyan-teal depth highlight preserving neural network luminescence */}
      <div
        className="absolute inset-0 z-[4]"
        style={{
          background:
            "radial-gradient(ellipse 50% 52% at 72% 48%, rgba(14,132,154,0.12) 0%, transparent 65%)",
        }}
      />
    </div>
  );
}
