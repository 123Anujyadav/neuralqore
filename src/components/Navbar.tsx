"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import BrandLogo from "@/components/BrandLogo";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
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
                className="text-[13px] font-medium tracking-[0.08em] text-cream/60 hover:text-cream transition-colors duration-300 uppercase relative group"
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
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full border border-border bg-surface-2"
            aria-label="Open menu"
          >
            <div className="flex flex-col gap-[5px] items-end w-4">
              <span className="block h-[1.5px] bg-cream w-3" />
              <span className="block h-[1.5px] bg-cream w-2" />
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
                className="w-10 h-10 flex items-center justify-center rounded-full border border-border bg-surface-2 text-cream"
                aria-label="Close menu"
              >
                <span className="relative w-3 h-3">
                  <span className="absolute top-1/2 left-0 w-full h-px bg-cream rotate-45" />
                  <span className="absolute top-1/2 left-0 w-full h-px bg-cream -rotate-45" />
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
