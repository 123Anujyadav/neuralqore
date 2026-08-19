"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ServiceVisual from "./ServiceVisual";

const services = [
  {
    num: "01",
    title: "AI & ML",
    subtitle: "Intelligent systems that learn, predict, and automate.",
    details: ["Predictive analytics", "Automation pipelines", "Recommendation engines", "Computer vision", "Natural language processing", "AI/ML applications"],
  },
  {
    num: "02",
    title: "Web Development",
    subtitle: "Corporate websites, web apps, and complex platforms.",
    details: ["Custom web applications", "Corporate websites", "E-commerce platforms", "Responsive design systems", "API integrations", "Performance optimization"],
  },
  {
    num: "03",
    title: "Mobile Development",
    subtitle: "Native Android & iOS applications built for scale.",
    details: ["Native Android (Kotlin/Java)", "Native iOS (Swift)", "Cross-platform frameworks", "App Store & Play Store launch", "Performance & usability testing"],
  },
  {
    num: "04",
    title: "Custom Software",
    subtitle: "Enterprise-grade platforms tailored to your process.",
    details: ["Enterprise systems", "CRM development", "Billing & invoicing", "E-commerce solutions", "Custom dashboards", "Data-driven platforms"],
  },
  {
    num: "05",
    title: "Business Systems",
    subtitle: "Operational software for industry-specific needs.",
    details: ["Hospital management systems", "Hotel management systems", "Restaurant management", "Food delivery platforms", "On-demand service platforms", "Fantasy sports platforms"],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative bg-[#07110F] border-y border-[rgba(92,242,176,0.08)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-24 md:py-32 lg:py-40">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/70 uppercase mb-4 md:mb-6 block">Services</span>
            <h2 className="text-[clamp(2.2rem,6vw,4.5rem)] font-display font-light leading-[0.92] tracking-[-0.03em] text-[#DCE9E2]">
              END-TO-END<br />
              <span className="text-[#7A9A91]">DIGITAL SERVICES</span>
            </h2>
          </div>
          <p className="text-[15px] md:text-[17px] text-[#7A9A91] leading-relaxed max-w-[360px] md:text-right">
            We turn ambiguous ideas into production features your users trust — combining strategy, design, engineering, and rigorous evaluation.
          </p>
        </div>

        {/* Service List */}
        <div className="flex flex-col gap-0">
          {services.map((s, i) => (
            <motion.button
              key={s.num}
              onClick={() => setActive(i)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.995 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`group text-left border-t border-[rgba(92,242,176,0.08)] py-8 md:py-10 w-full transition-all duration-300 rounded-[4px] mx-0 px-5 md:px-7 -mx-5 md:-mx-7 hover:bg-[rgba(10,24,23,0.3)] hover:backdrop-blur-[4px] ${
                i === active ? "bg-[rgba(10,24,23,0.45)] backdrop-blur-[12px] border border-[rgba(92,242,176,0.15)] shadow-[0_0_20px_rgba(92,242,176,0.06)]" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 lg:gap-20">
                {/* Number */}
                <div className="w-16 md:w-20 shrink-0">
                  <span className="text-[36px] md:text-[48px] font-display font-light text-[#5CF2B0]/30 leading-none tracking-tighter">{s.num}</span>
                </div>

                {/* Title & Subtitle */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[22px] md:text-[30px] lg:text-[36px] font-display font-light tracking-tight text-[#DCE9E2] mb-2 md:mb-3 group-hover:text-[#5CF2B0] transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-[14px] md:text-[16px] text-[#7A9A91]">{s.subtitle}</p>
                </div>

                {/* Arrow indicator */}
                <div className="hidden md:block shrink-0">
                  <motion.span
                    animate={{ rotate: i === active ? 45 : 0, scale: i === active ? 1.1 : 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUpRight className={`w-6 h-6 transition-all duration-300 ${i === active ? "text-[#E8C15A] rotate-45 scale-110" : "text-[#7A9A91] group-hover:text-[#5CF2B0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"}`} />
                  </motion.span>
                </div>
              </div>

              {/* Details reveal */}
              <AnimatePresence initial={false}>
                {i === active && (
                  <motion.div
                    key={`content-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="overflow-hidden mt-6 md:mt-8"
                  >
                    <div className="pl-16 md:pl-36 lg:pl-52">
                      <div className="mb-6 md:mb-8 h-[220px] md:h-[300px] lg:h-[320px] rounded-2xl overflow-hidden">
                        <ServiceVisual serviceName={s.title} />
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 md:gap-4">
                        {s.details.map((d) => (
                          <span key={d} className="text-[12px] md:text-[13px] font-mono text-[#7A9A91] bg-[rgba(10,24,23,0.5)] border border-[rgba(92,242,176,0.1)] px-3 py-1 rounded-full">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
