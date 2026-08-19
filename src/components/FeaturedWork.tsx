"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal, useStaggerReveal } from "@/utils/animations";
import { useReducedMotion } from "motion/react";

const projects = [
  {
    title: "Healthcare Management Platform",
    industry: "Healthcare",
    image: "/images/project-healthcare.jpg",
    desc: "End-to-end hospital management system with patient records, billing, pharmacy, and staff management. Built with data security and compliance at its core.",
    services: ["Custom Software", "Web Development", "AI & ML"],
    tech: ["Python", "React", "MongoDB", "Cloud"],
  },
  {
    title: "Hospitality Operations Suite",
    industry: "Hospitality",
    image: "/images/project-hospitality.jpg",
    desc: "Complete hotel operations platform covering bookings, room management, billing, housekeeping, and guest experience — built for hotels and resorts of any size.",
    services: ["Custom Software", "Mobile Development", "Business Systems"],
    tech: ["Node.js", "React Native", "SQL", "AWS"],
  },
  {
    title: "Food Delivery Ecosystem",
    industry: "Food & Delivery",
    image: "/images/project-food-delivery.jpg",
    desc: "Customer and delivery partner apps with restaurant dashboards, real-time tracking, and secure payment integration — a complete delivery ecosystem.",
    services: ["Web Development", "Mobile Development", "Custom Software"],
    tech: ["Java", "React", "MongoDB", "Cloud"],
  },
  {
    title: "Fantasy Sports Platform",
    industry: "Gaming & Fantasy Sports",
    image: "/images/project-fantasy-sports.jpg",
    desc: "Real-time fantasy gaming application with secure payments, user management, and scalable backend infrastructure engineered for high concurrency.",
    services: ["Custom Software", "Mobile Development", "AI & ML"],
    tech: ["Python", "Node.js", "SQL/NoSQL", "Cloud"],
  },
];

export default function FeaturedWork() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useScrollReveal(headerRef, { y: 20, duration: 0.7, start: "top 85%" });
  useStaggerReveal(gridRef, "> a", { y: 25, duration: 0.6, stagger: 0.1, start: "top 85%" });

  return (
    <section id="work" className="relative bg-[#06060a]">
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 40% at 75% 30%, rgba(30,140,104,0.04) 0%, transparent 60%),
            radial-gradient(ellipse 50% 35% at 20% 70%, rgba(232,193,90,0.02) 0%, transparent 60%)
          `,
        }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 pt-8 md:pt-12 lg:pt-14 pb-20 md:pb-28 lg:pb-32 relative z-10">
        {/* Header with balanced vertical spacing */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/80 uppercase mb-3 md:mb-4 block">
              Selected Work
            </span>
            <h2 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-display font-light leading-[0.94] tracking-[-0.03em] text-[#DCE9E2]">
              SELECTED <span className="text-[#7A9A91]">WORK</span>
            </h2>
          </div>
        </div>

        {/* Project Grid */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {projects.map((p) => (
            <a
              key={p.title}
              href="#contact"
              className="group relative bg-[rgba(10,24,23,0.5)] backdrop-blur-[12px] rounded-xl overflow-hidden border border-[rgba(92,242,176,0.1)] hover:border-[rgba(92,242,176,0.28)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_25px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.2)] transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Top Hairline Light Reflection */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.35)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-30" />

              {/* Image Area */}
              <div className="relative aspect-[16/9.5] sm:aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#0A1817] to-[#06060a]">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
                  className="object-cover select-none opacity-80 group-hover:opacity-95 transition-all duration-700 ease-out group-hover:scale-[1.03]"
                  style={{
                    transform: prefersReduced ? "none" : undefined,
                  }}
                  priority={false}
                />
                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07110F]/95 via-[#07110F]/35 to-[#07110F]/20 pointer-events-none" />
                <div className="absolute inset-0 bg-[rgba(10,24,23,0.2)] mix-blend-multiply pointer-events-none" />

                {/* Industry Tag & Arrow Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-20 pointer-events-none">
                  <span className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#5CF2B0] bg-[rgba(6,16,14,0.8)] backdrop-blur-md px-3 py-1 rounded-full border border-[rgba(92,242,176,0.15)] shadow-sm">
                    {p.industry}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[rgba(6,16,14,0.8)] backdrop-blur-md border border-[rgba(92,242,176,0.15)] flex items-center justify-center group-hover:border-[rgba(92,242,176,0.4)] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 text-[#DCE9E2]/70 group-hover:text-[#5CF2B0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="text-[20px] md:text-[24px] font-display font-light tracking-tight text-[#DCE9E2] mb-2.5 group-hover:text-[#5CF2B0] transition-colors duration-300">
                  {p.title}
                </h3>
                <p className="text-[13.5px] md:text-[14.5px] text-[#7A9A91] leading-relaxed mb-5">
                  {p.desc}
                </p>

                {/* Services Pills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.services.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-mono text-[#DCE9E2]/85 bg-[rgba(10,24,23,0.6)] border border-[rgba(92,242,176,0.1)] px-2.5 py-0.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono text-[#5CF2B0]/90 bg-[rgba(30,140,104,0.1)] border border-[rgba(92,242,176,0.06)] px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
