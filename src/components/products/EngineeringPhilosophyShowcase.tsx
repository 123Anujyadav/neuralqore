"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PANEL_ENTER, PANEL_EXIT } from "@/components/motion/tokens";
import { Sparkles, Server, Network, Users, RefreshCw } from "lucide-react";
import { PRODUCT_PHILOSOPHY } from "@/data/products";

const icons = [Sparkles, Server, Network, Users, RefreshCw];

export default function EngineeringPhilosophyShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PRODUCT_PHILOSOPHY[activeIdx];
  const ActiveIcon = icons[activeIdx] || Sparkles;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Interactive Selector List */}
      <div className="lg:col-span-6 space-y-2.5">
        {PRODUCT_PHILOSOPHY.map((item, idx) => {
          const Icon = icons[idx] || Sparkles;
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`w-full text-left rounded-xl p-4 md:p-5 border transition-all duration-200 flex items-center gap-4 ${
                isSelected
                  ? "nq-luxury-card border-[#22C7D6]"
                  : "bg-[#061322]/65 border-[rgba(184,197,208,0.14)] hover:border-[rgba(34,199,214,0.34)]"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  isSelected
                    ? "bg-[#0E849A]/25 border-[#22C7D6] text-[#22C7D6]"
                    : "bg-[#061322]/85 border-[rgba(34,199,214,0.2)] text-[#B8C5D0]"
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[16px] font-medium text-[#E8F0F4]">{item.title}</span>
                  <span className="font-mono text-[10px] text-[#C6A76A]">{item.num}</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8C5D0]/85 mt-0.5">
                  {item.tag}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Interactive Principle Visual Card */}
      <div className="lg:col-span-6 nq-luxury-card rounded-2xl p-7 md:p-9 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-60 pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 85% 20%, rgba(34,199,214,0.14) 0%, transparent 65%)",
          }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
            exit={{ opacity: 0, y: -6, transition: PANEL_EXIT }}
            className="relative z-10 flex flex-col justify-between h-full gap-8"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] px-3 py-1 rounded-full bg-[#061322]/85 border border-[rgba(198,167,106,0.28)]">
                  PRINCIPLE {current.num} · {current.tag}
                </span>
                <div className="nq-icon-tile w-11 h-11 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.3)] flex items-center justify-center text-[#22C7D6]">
                  <ActiveIcon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-[28px] md:text-[34px] font-display font-light text-[#E8F0F4] mb-4">
                {current.title}
              </h3>
              <p className="text-[15.5px] text-[#B8C5D0] leading-relaxed">{current.summary}</p>
            </div>

            <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.16)] p-5">
              <div className="flex items-center justify-between text-[10.5px] font-mono text-[#B8C5D0] mb-3">
                <span className="text-[#22C7D6]">NEURALQORE PRODUCT STANDARD</span>
                <span className="text-[#C6A76A]">0{activeIdx + 1} / 05</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {PRODUCT_PHILOSOPHY.map((step, i) => (
                  <div
                    key={step.id}
                    className={`h-1.5 rounded-full transition-colors ${
                      i <= activeIdx
                        ? "bg-gradient-to-r from-[#22C7D6] to-[#C6A76A]"
                        : "bg-[#12314F]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
