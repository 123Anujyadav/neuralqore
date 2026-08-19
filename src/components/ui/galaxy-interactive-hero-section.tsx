"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Suspense, lazy } from 'react';
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import BrandLogo from "@/components/BrandLogo";

const Spline = lazy(() => import('@splinetool/react-spline'));

function HeroSplineBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "150px 0px 150px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        pointerEvents: 'auto',
        overflow: 'hidden',
        visibility: isInView ? 'visible' : 'hidden',
      }}
    >
      <Spline
        style={{
          width: '100%',
          height: '100vh',
          pointerEvents: 'auto',
        }}
        scene="https://prod.spline.design/us3ALejTXl6usHZ7/scene.splinecode"
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: `
            linear-gradient(to right, rgba(0, 0, 0, 0.4), transparent 25%, transparent 75%, rgba(0, 0, 0, 0.4)),
            linear-gradient(to bottom, transparent 40%, rgba(0, 0, 0, 0.3))
          `,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled
            ? "bg-[rgba(10,24,23,0.65)] backdrop-blur-[12px] border-b border-[rgba(92,242,176,0.12)] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
            : "bg-transparent border-b border-[rgba(92,242,176,0.06)]"
          }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 h-[72px] md:h-[84px] flex items-center justify-between">
          {/* Logo */}
          <BrandLogo variant="navbar" />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium tracking-[0.08em] text-[#DCE9E2]/60 hover:text-[#DCE9E2] transition-colors duration-300 uppercase relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[rgba(92,242,176,0.5)] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.15em] uppercase bg-[#0A1817] text-[#DCE9E2] border border-[#16302C] px-5 py-2.5 rounded-[2px] hover:border-[rgba(92,242,176,0.35)] hover:text-[#5CF2B0] transition-all duration-300"
          >
            Start a Project
            <span aria-hidden="true" className="text-[10px] rotate-[-45deg] inline-block">↗</span>
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(92,242,176,0.2)] bg-[rgba(10,24,23,0.6)]"
            aria-label="Open menu"
          >
            <div className="flex flex-col gap-[5px] items-end w-4">
              <span className="block h-[1.5px] bg-[#DCE9E2] w-3" />
              <span className="block h-[1.5px] bg-[#DCE9E2] w-2" />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] bg-[rgba(6,6,10,0.92)] backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-[1440px] px-6 h-[72px] flex items-center justify-between">
              <BrandLogo variant="mobile" onClick={() => setMenuOpen(false)} />
              <button
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(92,242,176,0.2)] bg-[rgba(10,24,23,0.6)] text-[#DCE9E2]"
                aria-label="Close menu"
              >
                <span className="relative w-3 h-3">
                  <span className="absolute top-1/2 left-0 w-full h-px bg-[#DCE9E2] rotate-45" />
                  <span className="absolute top-1/2 left-0 w-full h-px bg-[#DCE9E2] -rotate-45" />
                </span>
              </button>
            </div>

            <nav className="flex flex-col items-start px-6 md:px-10 pt-16 gap-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.3, delay: i * 0.04, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-[28px] md:text-[36px] font-light leading-none text-[#DCE9E2]/80 hover:text-[#5CF2B0] tracking-tight transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="absolute bottom-10 left-6 md:left-10 right-6 md:right-10 flex flex-col gap-6">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.15em] uppercase bg-[#0A1817] text-[#DCE9E2] border border-[#16302C] px-6 py-3.5 rounded-[2px] hover:border-[rgba(92,242,176,0.35)] hover:text-[#5CF2B0] transition-all duration-300"
              >
                Start a Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroContent() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || prefersReducedMotion) return;
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full min-h-[100svh] flex flex-col justify-center pointer-events-none z-10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full pt-[110px] md:pt-[120px] pb-16 md:pb-20">
        {/* Left-side Content Column */}
        <div className="w-full max-w-[580px] lg:max-w-[620px] xl:max-w-[660px] pointer-events-auto flex flex-col items-start">
          <div
            ref={tagRef}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(10,24,23,0.55)] backdrop-blur-[10px] border border-[rgba(92,242,176,0.14)] shadow-sm mb-6 md:mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#5CF2B0] animate-pulse" />
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.2em] text-[#DCE9E2]/75 uppercase">
              Full-Stack IT & AI Solutions
            </span>
          </div>

          <h1
            ref={headingRef}
            className="text-[clamp(2.6rem,5.4vw,4.4rem)] font-display font-light leading-[1.04] tracking-[-0.025em] text-[#DCE9E2] mb-6 md:mb-8"
          >
            <span className="block">WE BUILD</span>
            <span className="block">WHAT</span>
            <span className="block text-[#E8C15A]">YOUR</span>
            <span className="block text-[#E8C15A]">BUSINESS</span>
            <span className="block">NEEDS NEXT.</span>
          </h1>

          <p
            ref={paragraphRef}
            className="text-[15px] sm:text-[16px] md:text-[18px] lg:text-[19px] leading-[1.65] text-[#7A9A91] max-w-[490px] mb-8 md:mb-10"
          >
            AI systems, software products, web platforms and mobile applications engineered from idea to production.
          </p>

          <div
            ref={ctaRef}
            className="flex flex-wrap items-center gap-4 md:gap-5"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 text-[11px] md:text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0A1817] text-[#DCE9E2] border border-[#16302C] px-7 md:px-8 py-3.5 md:py-4 rounded-[2px] hover:border-[rgba(92,242,176,0.35)] hover:text-[#5CF2B0] transition-all duration-300 shadow-sm"
            >
              Start a Project
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
            <motion.a
              href="#work"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2 text-[11px] md:text-[12px] font-medium tracking-[0.1em] uppercase text-[#7A9A91] hover:text-[#DCE9E2] transition-colors duration-300 border-b border-[rgba(92,242,176,0.15)] hover:border-[rgba(92,242,176,0.4)] pb-0.5"
            >
              Explore Our Work
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-5 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 pointer-events-auto"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#7A9A91]/60 font-mono">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-[rgba(92,242,176,0.25)] to-transparent" />
      </motion.div>
    </div>
  );
}

export const HeroSection = () => {
  return (
    <div className="relative min-h-screen min-h-[100svh] w-full overflow-hidden bg-[#06060a]">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636500cff5f?w=1200&q=80"
          alt=""
          className="w-full h-full object-cover opacity-[0.06] grayscale"
          aria-hidden="true"
        />
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#1E8C68]/[0.08] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#5CF2B0]/[0.05] blur-[100px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.15)] to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.08)] to-transparent" />
      </div>

      {/* Hero Background Effect - Spline/WebGL */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <HeroSplineBackground />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <HeroContent />
    </div>
  );
};