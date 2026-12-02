"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { PANEL_ENTER, PANEL_EXIT } from "@/components/motion/tokens";
import { ArrowRight, ArrowUpRight, AlertTriangle, Lightbulb, Layers, Building2 } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";

export default function IndustryExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(INDUSTRIES[0].slug);
  const current = INDUSTRIES.find((i) => i.slug === selectedSlug) || INDUSTRIES[0];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setSelectedSlug(INDUSTRIES[(idx + 1) % INDUSTRIES.length].slug);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setSelectedSlug(INDUSTRIES[(idx - 1 + INDUSTRIES.length) % INDUSTRIES.length].slug);
    }
  }

  return (
    <div className="space-y-12">
      {/* Interactive Industry Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Selector List */}
        <div
          role="tablist"
          aria-label="Industries NEURALQORE can support"
          data-reveal-stagger="40"
          className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
        >
          {INDUSTRIES.map((sector, idx) => {
            const isSelected = sector.slug === selectedSlug;
            return (
              <button
                key={sector.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(sector.slug)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`text-left rounded-xl px-4 py-3.5 border transition-all duration-200 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                  isSelected
                    ? "nq-luxury-card border-[#22C7D6]"
                    : "bg-[#061322]/65 border-[rgba(184,197,208,0.14)] hover:border-[rgba(34,199,214,0.34)]"
                }`}
              >
                <div>
                  <div className="text-[14px] font-medium text-[#E8F0F4]">{sector.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#B8C5D0]/80 mt-0.5">
                    {sector.categoryGroup}
                  </div>
                </div>
                <span
                  className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-300 ${
                    isSelected ? "bg-[#C6A76A]" : "bg-[#B8C5D0]/30"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Explorer Output Panel */}
        <div data-reveal="" className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
              exit={{ opacity: 0, y: -6, transition: PANEL_EXIT }}
              className="nq-luxury-card rounded-2xl overflow-hidden"
            >
              <div className="relative h-[220px] md:h-[260px] bg-[#061322]">
                <Image
                  src={current.image}
                  alt={`${current.name} architectural and operational scene`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="object-cover opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/45 to-transparent" />
                <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#C6A76A] bg-[#061322]/85 px-3 py-1 rounded-sm border border-[rgba(198,167,106,0.28)]">
                      <Building2 className="w-3.5 h-3.5 text-[#22C7D6]" />
                      <span>{current.categoryGroup}</span>
                    </span>
                    <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#E8F0F4]/90 bg-[#061322]/85 px-3 py-1 rounded-sm border border-[rgba(232,240,244,0.14)]">
                      Capability &amp; Solution Scope
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[24px] md:text-[30px] font-display font-light text-[#E8F0F4]">
                      {current.name}
                    </h3>
                    <p className="text-[14px] text-[#B8C5D0] mt-1 max-w-[640px]">{current.summary}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.14)] p-5">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C6A76A] mb-3">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#22C7D6]" />
                      <span>Common Business Challenges</span>
                    </div>
                    <ul className="space-y-2.5 text-[13.5px] text-[#B8C5D0]">
                      {current.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22C7D6] shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.14)] p-5">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C6A76A] mb-3">
                      <Lightbulb className="w-3.5 h-3.5 text-[#22C7D6]" />
                      <span>Potential Software &amp; Digital Solutions</span>
                    </div>
                    <ul className="space-y-2.5 text-[13.5px] text-[#E8F0F4]/92">
                      {current.potentialSolutions.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0E849A] shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Relevant Service Links */}
                <div className="pt-4 border-t border-[rgba(184,197,208,0.14)] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#B8C5D0] mr-1">
                      Relevant Services:
                    </span>
                    {current.serviceLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-[11.5px] font-mono text-[#22C7D6] bg-[#061322]/85 border border-[rgba(34,199,214,0.22)] hover:border-[#22C7D6] px-3 py-1.5 rounded-full transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                      href={current.href}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#E8F0F4] bg-[#0B2239]/85 border border-[rgba(34,199,214,0.28)] px-4 py-2.5 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                    >
                      <span>View Sector Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/contact?service=${current.primaryContactService}`}
                      className="nq-btn-luxury inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-5 py-2.5 rounded-md hover:bg-[#14A3BA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                    >
                      <span>Discuss Your Sector</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Industry Solution Architecture Visual Diagram */}
      <div data-reveal="" className="nq-luxury-card rounded-2xl p-7 md:p-9 relative overflow-hidden">
        <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-60 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] mb-2">
              <Layers className="w-4 h-4 text-[#22C7D6]" />
              <span>Industry Solution Architecture</span>
            </div>
            <h3 className="text-[22px] md:text-[28px] font-display font-light text-[#E8F0F4]">
              Connecting Business Requirements to Software Capabilities
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[#B8C5D0]">
            SELECTED SECTOR: <strong className="text-[#22C7D6]">{current.shortName.toUpperCase()}</strong>
          </span>
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: "01 · Requirements",
              title: `${current.shortName} Workflows`,
              desc: "Daily customer enquiries, bookings, billing, inventory, or institutional coordination.",
            },
            {
              step: "02 · Customer Layer",
              title: "Web, Mobile & Search",
              desc: "Mobile-friendly websites, e-commerce, native apps, and Google Business visibility.",
            },
            {
              step: "03 · Operations Layer",
              title: "CRM, ERP & AI Automation",
              desc: "Centralised leads, automated reminders, WhatsApp chatbots, and sector management tools.",
            },
            {
              step: "04 · Support Layer",
              title: "Training & Maintenance",
              desc: "Team onboarding at launch plus ongoing local technical support and updates.",
            },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-xl bg-[#061322]/85 border border-[rgba(232,240,244,0.1)] p-5 border-t-2 border-t-[#C6A76A]/65"
            >
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A76A] mb-2">{node.step}</div>
              <div className="text-[16.5px] font-medium text-[#E8F0F4] mb-1.5">{node.title}</div>
              <p className="text-[12.5px] text-[#B8C5D0] leading-relaxed">{node.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
