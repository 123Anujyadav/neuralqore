import Image from "next/image";
import { CORE_CAPABILITIES } from "@/data/company";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

/**
 * Curated architectural capabilities showcase replacing continuous marquee motion.
 */
export default function Features() {
  return (
    <section
      id="capabilities"
      className="relative bg-[#0B2239]/35 border-y border-[rgba(184,197,208,0.12)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A76A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Engineering Disciplines</span>
            </span>
            <h2 className="text-[clamp(2.1rem,4.5vw,3.6rem)] font-display font-light leading-[1.0] tracking-[-0.03em] text-[#E8F0F4]">
              Core Technical{" "}
              <span className="italic text-[#B8C5D0]">Capabilities</span>
            </h2>
          </div>
          <p className="text-[15.5px] text-[#B8C5D0] max-w-[420px] leading-relaxed">
            Every system pairs refined user interfaces with resilient backend engineering, clean data models, and security hygiene.
          </p>
        </CinematicReveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.05}>
          {CORE_CAPABILITIES.map((feature, idx) => (
            <StaggerItem key={feature.title}>
              <article className="group nq-luxury-card nq-lift rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                <div className="relative h-[190px] w-full overflow-hidden bg-[#061322]">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/75 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3.5 left-4 text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#C6A76A]">
                    {String(idx + 1).padStart(2, "0")} · {feature.tag}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[19px] font-display font-normal text-[#E8F0F4] mb-2 tracking-tight group-hover:text-[#22C7D6] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
