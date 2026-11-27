"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { ServiceFAQ } from "@/data/services";
import { CinematicReveal } from "@/components/motion/CinematicPrimitives";
import { NQ_EASE, NQ_EASE_EXPO } from "@/components/motion/tokens";

export default function ServiceFAQAccordion({
  faqs,
  title = "Frequently Asked Questions",
  eyebrow = "FAQs",
}: {
  faqs: ServiceFAQ[];
  title?: string;
  eyebrow?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <CinematicReveal className="lg:col-span-4">
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span>{eyebrow}</span>
          </span>
          <h2 className="text-[clamp(1.85rem,3.6vw,2.9rem)] font-display font-light text-[#E8F0F4] leading-[1.04]">
            {title}
          </h2>
          <p className="mt-3 text-[14.5px] text-[#B8C5D0] leading-relaxed">
            Clear, practical answers based on how NEURALQORE scopes, builds, launches, and supports every project.
          </p>
        </CinematicReveal>

        <div data-reveal-stagger="60" className="lg:col-span-8 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "nq-luxury-card border-[rgba(34,199,214,0.36)]"
                    : "bg-[#061322]/65 border-[rgba(184,197,208,0.14)] hover:border-[rgba(34,199,214,0.3)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                >
                  <span className="text-[15.5px] md:text-[17px] font-medium text-[#E8F0F4]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-[rotate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180 text-[#C6A76A]" : "text-[#22C7D6]"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.45, ease: NQ_EASE_EXPO },
                          opacity: { duration: 0.3, delay: 0.06, ease: NQ_EASE },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.32, ease: [0.65, 0, 0.35, 1] },
                          opacity: { duration: 0.16 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -6 }}
                        animate={{ y: 0, transition: { duration: 0.45, ease: NQ_EASE_EXPO } }}
                        className="px-6 pb-5 text-[14px] text-[#B8C5D0] leading-relaxed border-t border-[rgba(184,197,208,0.12)] pt-4"
                      >
                        {faq.answer}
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
