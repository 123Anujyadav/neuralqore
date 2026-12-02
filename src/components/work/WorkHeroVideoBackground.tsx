"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useHydrationSafeReducedMotion } from "@/components/motion/useHydrationSafeReducedMotion";

interface NetworkInfoLike {
  saveData?: boolean;
}

/**
 * Full-bleed muted digital-product showcase background strictly for the /work hero.
 *
 * Lifecycle states:
 * - Loading / Fallback (prefers-reduced-motion, Save-Data, autoplay rejection, or error):
 *   renders the representative static poster fallback cleanly.
 * - Playing: fades the opaque <video> to opacity-100 and completely removes the
 *   poster <Image> from the DOM so zero image layer renders behind or alongside it.
 */
export default function WorkHeroVideoBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const removeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReduced = useHydrationSafeReducedMotion();

  const [videoVisible, setVideoVisible] = useState(false);
  const [posterActive, setPosterActive] = useState(true);
  const [playbackUnavailable, setPlaybackUnavailable] = useState(false);

  useEffect(() => {
    return () => {
      if (removeTimerRef.current) clearTimeout(removeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
    const saveData = Boolean(conn?.saveData);

    if (prefersReduced || saveData) {
      video.pause();
      if (removeTimerRef.current) clearTimeout(removeTimerRef.current);
      return;
    }

    const attemptPlay = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setVideoVisible(false);
          setPosterActive(true);
          setPlaybackUnavailable(true);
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

  const showFallbackPoster = prefersReduced || playbackUnavailable || posterActive;
  const allowVideoElement = !prefersReduced && !playbackUnavailable;

  function handleVideoPlaying() {
    setVideoVisible(true);
    if (removeTimerRef.current) clearTimeout(removeTimerRef.current);
    // Remove fallback poster from DOM once the 300ms video fade-in finishes
    removeTimerRef.current = setTimeout(() => {
      setPosterActive(false);
    }, 360);
  }

  function handleVideoError() {
    if (removeTimerRef.current) clearTimeout(removeTimerRef.current);
    setVideoVisible(false);
    setPosterActive(true);
    setPlaybackUnavailable(true);
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="nq-intro-settle absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#061322]"
    >
      {/* Temporary loading / reduced-motion / playback-error fallback ONLY */}
      {showFallbackPoster && (
        <Image
          src="/images/work-hero-poster.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-[66%_center] md:object-center opacity-100"
          aria-hidden="true"
        />
      )}

      {/* Sole active background media when playing */}
      {allowVideoElement && (
        <video
          ref={videoRef}
          className={`relative z-[1] w-full h-full object-cover object-[66%_center] md:object-center transition-opacity duration-300 ease-out ${
            videoVisible ? "opacity-100" : "opacity-0"
          }`}
          src="/videos/work-hero.mp4"
          poster="/images/work-hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
          onPlaying={handleVideoPlaying}
          onError={handleVideoError}
        />
      )}

      {/* Left-weighted deep navy CSS overlay preserving headline & CTA legibility */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, #061322 0%, rgba(6,19,34,0.92) 40%, rgba(6,19,34,0.56) 70%, rgba(6,19,34,0.3) 100%)",
        }}
      />

      {/* Top/bottom CSS atmospheric transition into next band */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,19,34,0.62) 0%, rgba(6,19,34,0.12) 28%, rgba(6,19,34,0.18) 72%, #061322 100%)",
        }}
      />

      {/* Restrained teal-blue CSS depth accent */}
      <div
        className="absolute inset-0 z-[4]"
        style={{
          background:
            "radial-gradient(ellipse 52% 50% at 74% 46%, rgba(14,132,154,0.12) 0%, transparent 66%)",
        }}
      />
    </div>
  );
}
