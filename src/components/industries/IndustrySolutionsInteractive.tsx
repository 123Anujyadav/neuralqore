"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, Workflow } from "lucide-react";
import type { IndustrySolutionCard, IndustryWorkflowExample } from "@/data/industries";
import { PANEL_ENTER, PANEL_EXIT } from "@/components/motion/tokens";

export function IndustrySolutionsInteractive({
  sectorShortName,
  solutions,
  workflows,
}: {
  sectorShortName: string;
  solutions: IndustrySolutionCard[];
  workflows: IndustryWorkflowExample[];
}) {
  const [selectedSolutionId, setSelectedSolutionId] = useState(solutions[0]?.id ?? "");
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(workflows[0]?.id ?? "");

  const activeSolution = solutions.find((s) => s.id === selectedSolutionId) ?? solutions[0];
  const activeWorkflow = workflows.find((w) => w.id === selectedWorkflowId) ?? workflows[0];

  return (
    <div className="space-y-20">
      {/* C. Interactive NEURALQORE Solutions Selector + Glass Panel */}
      <div id="solutions" className="scroll-mt-28">
        <div data-reveal="" className="max-w-[780px] mb-10">
          <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#C6A76A] uppercase mb-3">
            <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
            <span>NEURALQORE Solutions</span>
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#E8F0F4] leading-[1.06] mb-3">
            Capabilities Tailored to {sectorShortName}
          </h2>
          <p className="text-[15.5px] text-[#B8C5D0] leading-relaxed">
            Select a solution layer below to examine the exact software, web, mobile, automation, or support capabilities built for this environment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Card Selectors */}
          <div
            role="tablist"
            aria-label={`${sectorShortName} NEURALQORE solution options`}
            className="lg:col-span-5 grid grid-cols-1 gap-3"
          >
            {solutions.map((card, idx) => {
              const isActive = card.id === activeSolution.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSolutionId(card.id)}
                  className={`group text-left rounded-2xl p-6 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                    isActive
                      ? "nq-luxury-card border-[#22C7D6] shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
                      : "bg-[#0B2239]/45 border-[rgba(184,197,208,0.14)] hover:border-[rgba(34,199,214,0.34)] hover:bg-[#0B2239]/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C6A76A]">
                      0{idx + 1} · {card.category}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                        isActive ? "bg-[#22C7D6]" : "bg-[#B8C5D0]/30"
                      }`}
                    />
                  </div>
                  <h3 className="text-[20px] font-display font-light text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed line-clamp-2">
                    {card.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Solution Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSolution.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
                exit={{ opacity: 0, y: -6, transition: PANEL_EXIT }}
                className="nq-luxury-card rounded-2xl p-7 md:p-9 relative overflow-hidden"
              >
                <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-60 pointer-events-none" />

                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C6A76A] mb-3">
                  <Layers className="w-4 h-4 text-[#22C7D6]" />
                  <span>{activeSolution.category}</span>
                </div>

                <h3 className="text-[clamp(1.6rem,3vw,2.35rem)] font-display font-light text-[#E8F0F4] mb-3">
                  {activeSolution.title}
                </h3>

                <p className="text-[15px] text-[#B8C5D0] leading-relaxed mb-7">
                  {activeSolution.summary}
                </p>

                <div className="rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.16)] p-6 mb-7">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#22C7D6] mb-4">
                    Included Scope &amp; Technical Capabilities
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeSolution.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-[13.5px] text-[#E8F0F4]/92 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#22C7D6] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[rgba(184,197,208,0.12)]">
                  <Link
                    href={activeSolution.serviceHref}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] rounded"
                  >
                    <span>{activeSolution.serviceLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/contact"
                    className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] bg-[#0E849A] text-white px-5 py-2.5 rounded-md hover:bg-[#14A3BA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                  >
                    <span>Discuss Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* E. Practical Conceptual Example Workflows */}
      <div className="nq-luxury-card rounded-2xl p-7 md:p-10 relative overflow-hidden">
        <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-55 pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-8 border-b border-[rgba(184,197,208,0.14)]">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C6A76A] mb-2">
              <Workflow className="w-4 h-4 text-[#22C7D6]" />
              <span>Conceptual Operational Workflows</span>
            </div>
            <h3 className="text-[24px] md:text-[30px] font-display font-light text-[#E8F0F4]">
              How Systems Connect in Daily {sectorShortName} Operations
            </h3>
            <p className="text-[13.5px] text-[#B8C5D0] mt-2">
              Illustrative solution workflows demonstrating how enquiries, software dashboards, and automation connect cleanly. Every build is tailored around your exact operations.
            </p>
          </div>

          {workflows.length > 1 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Example workflows">
              {workflows.map((wf) => {
                const isWfActive = wf.id === activeWorkflow.id;
                return (
                  <button
                    key={wf.id}
                    type="button"
                    role="tab"
                    aria-selected={isWfActive}
                    onClick={() => setSelectedWorkflowId(wf.id)}
                    className={`px-3.5 py-2 rounded-lg text-[11.5px] font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                      isWfActive
                        ? "bg-[#0E849A] text-white border border-[#22C7D6]/60"
                        : "bg-[#061322]/85 text-[#B8C5D0] border border-[rgba(184,197,208,0.18)] hover:text-[#E8F0F4]"
                    }`}
                  >
                    {wf.title}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeWorkflow.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
            exit={{ opacity: 0, y: -4, transition: PANEL_EXIT }}
          >
            <div className="text-[12px] text-[#22C7D6] font-mono uppercase tracking-[0.14em] mb-5">
              {activeWorkflow.title} — {activeWorkflow.context}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeWorkflow.steps.map((step) => (
                <div
                  key={step.label}
                  className="rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.16)] border-t-2 border-t-[#C6A76A]/75 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] font-medium text-[#C6A76A]">
                        STEP {step.label}
                      </span>
                      <span className="text-[11px] font-mono text-[#22C7D6]">
                        {step.role}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#E8F0F4]/92 leading-relaxed">
                      {step.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
