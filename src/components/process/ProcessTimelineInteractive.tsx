"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { PANEL_ENTER, PANEL_EXIT } from "@/components/motion/tokens";
import { CheckCircle2, FileCheck2, Users, Target } from "lucide-react";
import { DETAILED_PROCESS_STAGES } from "@/data/process";

export default function ProcessTimelineInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DETAILED_PROCESS_STAGES[activeIndex];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((idx + 1) % DETAILED_PROCESS_STAGES.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((idx - 1 + DETAILED_PROCESS_STAGES.length) % DETAILED_PROCESS_STAGES.length);
    }
  }

  return (
    <div className="space-y-8">
      {/* Keyboard-Accessible Stage Timeline Selector */}
      <div
        role="tablist"
        aria-label="NEURALQORE Seven Development Stages"
        data-reveal-stagger="45"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
      >
        {DETAILED_PROCESS_STAGES.map((stage, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              id={`tab-${stage.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${stage.id}`}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`text-left rounded-xl p-3.5 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                isSelected
                  ? "nq-luxury-card border-[#22C7D6]"
                  : "bg-[#061322]/65 border-[rgba(184,197,208,0.14)] hover:border-[rgba(34,199,214,0.35)]"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-medium text-[#C6A76A]">
                  {stage.num}
                </span>
              </div>
              <div className="text-[13px] font-medium text-[#E8F0F4] leading-snug">
                {stage.shortTitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
        {DETAILED_PROCESS_STAGES.map((stage, idx) => (
          <div key={stage.id} className="h-1 rounded-full bg-[#12314F] overflow-hidden">
            {/* Fill sweeps in/out along the track instead of hard-swapping colour */}
            <div
              className={`h-full w-full rounded-full bg-gradient-to-r from-[#22C7D6] to-[#C6A76A] origin-left transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx <= activeIndex ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Stage Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
          exit={{ opacity: 0, y: -6, transition: PANEL_EXIT }}
          className="nq-luxury-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px] bg-[#061322]">
            <Image
              src={current.image}
              alt={`${current.title} engineering stage`}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/45 to-transparent" />
            <div className="relative z-10 p-6 md:p-8 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A76A] bg-[#061322]/85 px-3 py-1 rounded-full border border-[rgba(198,167,106,0.28)]">
                  {current.tag}
                </span>
              </div>
              <div className="mt-auto pt-8">
                <div className="font-display font-light text-[44px] leading-none text-[#C6A76A]/55 mb-2">
                  {current.num}
                </div>
                <h3 className="text-[24px] md:text-[28px] font-display font-light text-[#E8F0F4]">
                  {current.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Right Structured Details Column */}
          <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 space-y-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C6A76A] mb-2">
                <Target className="w-3.5 h-3.5 text-[#22C7D6]" />
                <span>Stage Purpose</span>
              </div>
              <p className="text-[15px] text-[#E8F0F4]/92 leading-relaxed">{current.purpose}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[rgba(184,197,208,0.12)]">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C6A76A] mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22C7D6]" />
                  <span>Key Activities</span>
                </div>
                <ul className="space-y-2 text-[13.5px] text-[#B8C5D0]">
                  {current.activities.map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22C7D6] shrink-0" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C6A76A] mb-3">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#22C7D6]" />
                  <span>Stage Deliverables</span>
                </div>
                <ul className="space-y-2 text-[13.5px] text-[#B8C5D0]">
                  {current.deliverables.map((deliv) => (
                    <li key={deliv} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0E849A] shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] p-4 flex items-start gap-3">
              <Users className="w-4 h-4 text-[#C6A76A] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6A76A] mb-1">
                  Expected Client Involvement
                </div>
                <p className="text-[13.5px] text-[#E8F0F4]/92 leading-relaxed">
                  {current.clientInvolvement}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
