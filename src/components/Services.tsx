"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "@/data/services";
import { CinematicReveal } from "@/components/motion/CinematicPrimitives";
import ServiceVisual from "./ServiceVisual";
import { NQ_EASE_EXPO as PANEL_EASE } from "@/components/motion/tokens";

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative bg-[#0B2239]/35 border-y border-[rgba(34,199,214,0.12)] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 65% 45% at 85% 20%, rgba(14,132,154,0.12) 0%, transparent 62%),
            radial-gradient(ellipse 50% 40% at 12% 85%, rgba(198,167,106,0.04) 0%, transparent 60%)
          `,
        }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32 relative z-10">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-18">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#C6A76A] uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
              <span>Core Services</span>
            </span>
            <h2 className="text-[clamp(2.25rem,5.4vw,4.3rem)] font-display font-light leading-[0.94] tracking-[-0.03em] text-[#E8F0F4]">
              <span className="whitespace-nowrap">END-TO-END</span> <span className="text-[#B8C5D0]">DIGITAL SERVICES</span>
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 max-w-[420px] md:text-right">
            <p className="text-[15px] md:text-[16px] text-[#B8C5D0] leading-relaxed">
              Five integrated practice areas — designed, built, launched, and maintained by one local team under one roof.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
            >
              <span>View All Service Packages</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CinematicReveal>

        <div data-reveal-stagger="60" className="flex flex-col gap-3">
          {SERVICES.map((s, i) => {
            const isActive = i === active;
            return (
              <div
                key={s.slug}
                className={`relative rounded-2xl border transition-all duration-400 overflow-hidden ${
                  isActive
                    ? "nq-luxury-card border-[rgba(34,199,214,0.34)]"
                    : "bg-[#061322]/55 border-[rgba(184,197,208,0.12)] hover:border-[rgba(34,199,214,0.28)]"
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-75 pointer-events-none" />
                )}

                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={isActive}
                  className="group text-left py-6 md:py-8 px-5 md:px-9 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-10 lg:gap-16">
                    <div className="w-16 shrink-0">
                      <span
                        className={`text-[32px] md:text-[44px] font-display font-light leading-none tracking-tighter transition-colors ${
                          isActive ? "text-[#C6A76A]" : "text-[#22C7D6]/45 group-hover:text-[#22C7D6]/75"
                        }`}
                      >
                        {s.num}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1.5">
                        <h3 className="text-[22px] md:text-[28px] lg:text-[32px] font-display font-light tracking-tight text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors">
                          {s.title}
                        </h3>
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#061322]/85 border border-[rgba(198,167,106,0.26)] text-[#C6A76A]">
                          {s.timeline}
                        </span>
                      </div>
                      <p className="text-[14px] md:text-[15.5px] text-[#B8C5D0]">{s.tagline}</p>
                    </div>

                    <div className="hidden md:flex w-10 h-10 rounded-full border border-[rgba(34,199,214,0.22)] bg-[#061322]/70 items-center justify-center shrink-0">
                      <ArrowUpRight
                        className={`w-5 h-5 transition-transform duration-300 ${
                          isActive ? "text-[#22C7D6] rotate-45" : "text-[#B8C5D0] group-hover:text-[#22C7D6]"
                        }`}
                      />
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key={`content-${s.slug}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.55, ease: PANEL_EASE },
                          opacity: { duration: 0.35, delay: 0.08, ease: "easeOut" },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.4, ease: [0.65, 0, 0.35, 1] },
                          opacity: { duration: 0.18, ease: "easeIn" },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: 12 }}
                        animate={{ y: 0, transition: { duration: 0.6, ease: PANEL_EASE } }}
                        className="px-5 md:px-9 pb-8 pt-1 md:pl-28 lg:pl-34">
                        <div className="mb-6 h-[220px] md:h-[290px] rounded-2xl overflow-hidden border border-[rgba(34,199,214,0.16)]">
                          <ServiceVisual serviceName={s.title} />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {s.capabilities.map((cap) => (
                              <span
                                key={cap}
                                className="text-[11.5px] font-mono text-[#B8C5D0] bg-[#061322]/80 border border-[rgba(34,199,214,0.18)] px-3 py-1 rounded-full"
                              >
                                {cap}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/services/${s.slug}`}
                            className="nq-btn-luxury inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.15em] bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-5 py-2.5 rounded-md hover:bg-[#14A3BA] transition-colors shrink-0"
                          >
                            <span>Explore {s.shortTitle}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
