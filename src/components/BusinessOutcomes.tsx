import Image from "next/image";
import { BUSINESS_OUTCOMES } from "@/data/company";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

export default function BusinessOutcomes() {
  return (
    <section id="outcomes" className="relative bg-[#0B2239]/35 border-b border-[rgba(184,197,208,0.12)] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <CinematicReveal>
              <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] uppercase mb-5 text-[#C6A76A]">
                <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
                <span>Business Outcomes</span>
              </span>

              <h2 className="text-[clamp(2.35rem,5vw,4rem)] font-display font-light tracking-[-0.03em] leading-[0.98] text-[#E8F0F4] mb-6">
                Business Outcomes,{" "}
                <span className="italic text-[#22C7D6]">Engineered.</span>
              </h2>

              <p className="leading-[1.75] max-w-[490px] text-[16px] md:text-[17px] text-[#B8C5D0] mb-10">
                Technology should do more than run. It should move your business forward — reducing friction, connecting daily tools, and building software foundations that scale cleanly.
              </p>
            </CinematicReveal>

            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6" stagger={0.07}>
              {BUSINESS_OUTCOMES.map((p) => (
                <StaggerItem key={p.num}>
                  <div className="border-t border-[rgba(184,197,208,0.18)] pt-4">
                    <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C6A76A] mb-2">
                      {p.num} · {p.label}
                    </div>
                    <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">{p.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <CinematicReveal delay={0.1} className="lg:col-span-7">
            <figure className="group relative rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#061322] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
              <div data-reveal="image" className="relative aspect-[16/10.5] w-full overflow-hidden">
                <Image
                  src="/images/nq-outcomes-editorial.jpg"
                  alt="NEURALQORE strategic planning and architectural review room"
                  fill
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/90 via-transparent to-transparent pointer-events-none" />
              </div>
              <figcaption className="px-6 py-4 bg-[#061322] border-t border-[rgba(184,197,208,0.12)] flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#B8C5D0]">
                <span className="text-[#E8F0F4] font-medium">
                  Aligning business goals with disciplined engineering execution
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A76A]">
                  Strategy · Craft · Longevity
                </span>
              </figcaption>
            </figure>
          </CinematicReveal>
        </div>
      </div>
    </section>
  );
}
