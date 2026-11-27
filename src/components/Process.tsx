import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLIENT_SIX_STEPS, TYPICAL_TIMELINES } from "@/data/process";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

/**
 * Light editorial architectural rhythm chapter for the 6-step client workflow before FinalCTA.
 */
export default function Process() {
  return (
    <section
      id="process"
      className="relative bg-[#F4F7FA] text-[#061322] border-y border-[#DCE4EC] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-[700px]">
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#0E849A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>How We Work</span>
            </span>
            <h2 className="text-[clamp(2.15rem,4.8vw,3.8rem)] font-display font-light leading-[0.98] tracking-[-0.03em] text-[#061322] mb-4">
              Six Clear <span className="italic text-[#0E849A]">Steps</span>
            </h2>
            <p className="text-[16px] text-[#354B60] leading-relaxed">
              We keep the process transparent: a free consultation, a fixed quote, design approval before we build, regular demos, and local support after launch.
            </p>
          </div>
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#061322] hover:text-[#0E849A] transition-colors shrink-0 border-b border-[#061322]/30 pb-1"
          >
            <span>Full Engineering Lifecycle</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </CinematicReveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5" stagger={0.06}>
          {CLIENT_SIX_STEPS.map((step) => (
            <StaggerItem key={step.num}>
              <div className="nq-paper-card nq-lift rounded-xl p-6 border-t-2 border-t-[#0E849A] h-full flex flex-col justify-between">
                <div>
                  <div className="text-[12px] font-semibold tracking-[0.18em] text-[#0E849A] mb-3">
                    {step.num}
                  </div>
                  <h3 className="text-[18px] font-display font-normal text-[#061322] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] text-[#354B60] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <CinematicReveal delay={0.1} className="mt-10 rounded-2xl bg-white border border-[#DCE4EC] p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-[14.5px] text-[#354B60]">
            <span className="font-semibold text-[#061322] mr-2">Typical Timelines:</span>
            Every project includes 3 months of free maintenance after launch.
          </div>
          <div className="flex flex-wrap gap-3">
            {TYPICAL_TIMELINES.map((t) => (
              <div
                key={t.category}
                className="px-4 py-2 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC] text-[13px]"
              >
                <span className="text-[#354B60]">{t.category}: </span>
                <span className="font-semibold text-[#0E849A]">{t.duration}</span>
              </div>
            ))}
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
