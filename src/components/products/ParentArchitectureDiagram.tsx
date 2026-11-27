"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers, Sparkles, Activity, ArrowUpRight, Shield, Cpu, Cloud } from "lucide-react";

type FocusTarget = "parent" | "lily-ai" | "medbridge";

const NODE_DETAILS: Record<
  FocusTarget,
  {
    eyebrow: string;
    title: string;
    desc: string;
    pillars: string[];
    href: string;
    ctaLabel: string;
  }
> = {
  parent: {
    eyebrow: "Parent Technology Company",
    title: "NEURALQORE Engineering Core",
    desc: "NEURALQORE designs, builds, and operates custom enterprise systems while incubating dedicated software products that inherit unified architecture, UI craft, and ongoing support.",
    pillars: ["Full-Stack AI & Software Engineering", "Modular Cloud & API Foundations", "End-to-End Lifecycle & Support"],
    href: "/about",
    ctaLabel: "About NEURALQORE",
  },
  "lily-ai": {
    eyebrow: "Child Product 01 · A NEURALQORE Product",
    title: "Lily AI — Voice Assistant Experience",
    desc: "An AI-powered voice assistant experience designed to make conversations, interactions, and everyday workflows more intuitive.",
    pillars: ["Voice Interaction Concept", "Conversational AI Flow", "Workflow Integration Architecture"],
    href: "/products/lily-ai",
    ctaLabel: "Explore Lily AI",
  },
  medbridge: {
    eyebrow: "Child Product 02 · Built by NEURALQORE",
    title: "MedBridge — Connected Healthcare Platform",
    desc: "A healthcare management platform designed to bring digital healthcare workflows into a more connected experience.",
    pillars: ["Patient & Appointment Concepts", "Clinical Workflow Interface", "Administrative & Reporting Views"],
    href: "/products/medbridge",
    ctaLabel: "Explore MedBridge",
  },
};

export default function ParentArchitectureDiagram({
  defaultFocus = "parent",
}: {
  defaultFocus?: FocusTarget;
}) {
  const [focused, setFocused] = useState<FocusTarget>(defaultFocus);
  const active = NODE_DETAILS[focused];

  return (
    <div className="nq-luxury-card rounded-2xl p-6 md:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Clean Static Architectural Hierarchy Tree */}
        <div className="lg:col-span-7 rounded-2xl bg-[#061322]/90 border border-[rgba(184,197,208,0.16)] p-6 md:p-8">
          <div className="flex items-center justify-between mb-6 text-[11px] uppercase tracking-[0.18em] text-[#B8C5D0]">
            <span className="text-[#C6A76A] font-medium">Parent to Product Structure</span>
            <span>Select to inspect</span>
          </div>

          <div className="flex flex-col items-center gap-6">
            <button
              type="button"
              onClick={() => setFocused("parent")}
              className={`w-full max-w-[340px] rounded-xl p-5 text-left border transition-colors ${
                focused === "parent"
                  ? "bg-[#0B2239] border-[#22C7D6]"
                  : "bg-[#0B2239]/65 border-[rgba(184,197,208,0.2)] hover:border-[#22C7D6]/60"
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C6A76A] mb-1.5">
                <Layers className="w-3.5 h-3.5 text-[#22C7D6]" />
                <span>Parent Company</span>
              </div>
              <div className="text-[22px] font-display font-light text-[#E8F0F4]">
                NEURALQORE
              </div>
              <div className="text-[12.5px] text-[#B8C5D0] mt-1">
                Intelligence • Reimagined
              </div>
            </button>

            <div className="w-full max-w-[460px] h-[44px]" aria-hidden="true">
              <svg viewBox="0 0 460 44" className="w-full h-full">
                <path
                  d="M 230 0 L 230 18 L 110 18 L 110 44"
                  fill="none"
                  stroke={focused === "lily-ai" || focused === "parent" ? "#22C7D6" : "rgba(184,197,208,0.28)"}
                  strokeWidth={focused === "lily-ai" ? "2" : "1.2"}
                />
                <path
                  d="M 230 0 L 230 18 L 350 18 L 350 44"
                  fill="none"
                  stroke={focused === "medbridge" || focused === "parent" ? "#22C7D6" : "rgba(184,197,208,0.28)"}
                  strokeWidth={focused === "medbridge" ? "2" : "1.2"}
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <button
                type="button"
                onClick={() => setFocused("lily-ai")}
                className={`rounded-xl p-5 text-left border transition-colors ${
                  focused === "lily-ai"
                    ? "bg-[#0B2239] border-[#22C7D6]"
                    : "bg-[#0B2239]/60 border-[rgba(184,197,208,0.18)] hover:border-[#22C7D6]/60"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#22C7D6]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Child Product
                  </span>
                  <span className="text-[10.5px] text-[#C6A76A]">Voice AI</span>
                </div>
                <div className="text-[20px] font-display font-light text-[#E8F0F4]">Lily AI</div>
                <p className="text-[12.5px] text-[#B8C5D0] mt-1">
                  Conversational voice assistant experience
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFocused("medbridge")}
                className={`rounded-xl p-5 text-left border transition-colors ${
                  focused === "medbridge"
                    ? "bg-[#0B2239] border-[#22C7D6]"
                    : "bg-[#0B2239]/60 border-[rgba(184,197,208,0.18)] hover:border-[#22C7D6]/60"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#22C7D6]">
                    <Activity className="w-3.5 h-3.5" />
                    Child Product
                  </span>
                  <span className="text-[10.5px] text-[#C6A76A]">Healthcare</span>
                </div>
                <div className="text-[20px] font-display font-light text-[#E8F0F4]">MedBridge</div>
                <p className="text-[12.5px] text-[#B8C5D0] mt-1">
                  Connected digital healthcare platform
                </p>
              </button>
            </div>

            <div className="w-full pt-4 border-t border-[rgba(184,197,208,0.12)] grid grid-cols-3 gap-2 text-center text-[11.5px] text-[#B8C5D0]">
              <div className="rounded-lg bg-[#0B2239]/50 py-2 px-2 flex items-center justify-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#22C7D6]" />
                <span>AI Core</span>
              </div>
              <div className="rounded-lg bg-[#0B2239]/50 py-2 px-2 flex items-center justify-center gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-[#22C7D6]" />
                <span>Cloud Infra</span>
              </div>
              <div className="rounded-lg bg-[#0B2239]/50 py-2 px-2 flex items-center justify-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#22C7D6]" />
                <span>Architecture</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Detail Inspector */}
        <div className="lg:col-span-5 space-y-5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] font-medium">
            {active.eyebrow}
          </div>
          <h3 className="text-[clamp(1.6rem,3vw,2.3rem)] font-display font-light text-[#E8F0F4] leading-tight">
            {active.title}
          </h3>
          <p className="text-[15px] text-[#B8C5D0] leading-relaxed">{active.desc}</p>

          <div className="space-y-2.5 pt-2">
            {active.pillars.map((p) => (
              <div
                key={p}
                className="flex items-center gap-2.5 rounded-lg bg-[#061322]/75 border border-[rgba(184,197,208,0.16)] px-4 py-3 text-[13.5px] text-[#E8F0F4]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C7D6] shrink-0" />
                <span>{p}</span>
              </div>
            ))}
          </div>

          <div className="pt-3">
            <Link
              href={active.href}
              className="nq-btn-luxury inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] bg-[#0E849A] text-white px-6 py-3.5 rounded-md hover:bg-[#14A3BA] transition-colors"
            >
              <span>{active.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
