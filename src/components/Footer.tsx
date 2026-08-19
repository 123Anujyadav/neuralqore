"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/utils/animations";
import BrandLogo from "@/components/BrandLogo";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

const serviceLinks = [
  { label: "AI & ML", href: "#services" },
  { label: "Web Development", href: "#services" },
  { label: "Mobile Development", href: "#services" },
  { label: "Custom Software", href: "#services" },
];

const socials = [
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    href: "#",
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(footerRef, { y: 10, duration: 0.6, start: "top 95%" });

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#07110F] border-t border-[rgba(92,242,176,0.08)] overflow-hidden"
    >
      {/* Top Hairline Light Reflection */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.3)] to-transparent pointer-events-none" />

      {/* Atmospheric ambient lighting behind brand area */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 40% at 20% 30%, rgba(30,140,104,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 45% 35% at 85% 70%, rgba(92,242,176,0.02) 0%, transparent 60%)
          `,
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 pt-16 md:pt-20 lg:pt-24 pb-12 md:pb-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* ── Brand Area ── */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <BrandLogo variant="footer" className="mb-5" />

              <p className="text-[14px] text-[#7A9A91] leading-relaxed max-w-[360px] mb-6">
                Full-stack IT solutions company delivering software, AI, web, and
                mobile products from idea to production.
              </p>
            </div>

            {/* Social Glass Pills */}
            <div className="flex flex-wrap gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="inline-flex items-center gap-2 text-[11px] font-mono text-[#DCE9E2]/85 bg-[rgba(10,24,23,0.5)] backdrop-blur-md border border-[rgba(92,242,176,0.1)] px-3.5 py-1.5 rounded-full hover:border-[rgba(92,242,176,0.35)] hover:text-[#5CF2B0] hover:bg-[rgba(10,24,23,0.8)] transition-all duration-300 hover:-translate-y-0.5 shadow-sm select-none"
                  aria-label={social.name}
                >
                  <span className="text-[#5CF2B0]/80">{social.icon}</span>
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* ── Navigation Column ── */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase text-[#5CF2B0]/80 mb-5 block font-medium">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group/nav inline-flex items-center gap-1.5 text-[14px] text-[#7A9A91] hover:text-[#DCE9E2] hover:translate-x-1 transition-all duration-200"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#5CF2B0] opacity-0 group-hover/nav:opacity-100 transition-opacity duration-200" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services Column ── */}
          <div className="lg:col-span-3 lg:col-start-10">
            <h4 className="text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase text-[#5CF2B0]/80 mb-5 block font-medium">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group/serv inline-flex items-center gap-1.5 text-[14px] text-[#7A9A91] hover:text-[#DCE9E2] hover:translate-x-1 transition-all duration-200"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#5CF2B0] opacity-0 group-hover/serv:opacity-100 transition-opacity duration-200" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom Legal Row ── */}
        <div className="mt-14 md:mt-18 pt-7 border-t border-[rgba(92,242,176,0.08)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 select-none">
          <p className="text-[12px] text-[#7A9A91]/70 font-mono">
            © 2026 AI Softech Solutions. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[12px] text-[#7A9A91]/70 hover:text-[#5CF2B0] transition-colors duration-200 font-mono"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[12px] text-[#7A9A91]/70 hover:text-[#5CF2B0] transition-colors duration-200 font-mono"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
