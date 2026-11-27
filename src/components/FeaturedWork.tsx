import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/projects";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

export default function FeaturedWork() {
  return (
    <section id="work" className="relative bg-[#0B2239]/30 border-b border-[rgba(184,197,208,0.12)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A76A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Selected Solutions</span>
            </span>
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-display font-light leading-[0.96] tracking-[-0.03em] text-[#E8F0F4]">
              Featured <span className="italic text-[#B8C5D0]">Work</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
          >
            <span>Explore Portfolio &amp; Architecture</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </CinematicReveal>

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8" stagger={0.08}>
          {CASE_STUDIES.map((p) => (
            <StaggerItem key={p.slug}>
              <Link href="/work" className="group block h-full">
                <article className="nq-luxury-card nq-lift rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                  <div className="relative aspect-[16/9.5] overflow-hidden bg-[#061322]">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/90 via-[#061322]/25 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between z-10">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C6A76A]">
                        {p.industry}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#E8F0F4]/80 group-hover:text-[#22C7D6] transition-colors" />
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[22px] md:text-[26px] font-display font-light tracking-tight text-[#E8F0F4] mb-3 group-hover:text-[#22C7D6] transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-[#B8C5D0] leading-relaxed mb-6">
                        {p.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[rgba(184,197,208,0.12)] flex flex-wrap gap-2 text-[12px] text-[#B8C5D0]">
                      {p.services.map((s) => (
                        <span key={s} className="bg-[#061322]/75 px-3 py-1 rounded-full border border-[rgba(184,197,208,0.14)]">
                          {s}
                        </span>
                      ))}
                      {p.tech.slice(0, 2).map((t) => (
                        <span key={t} className="text-[#22C7D6] bg-[rgba(14,132,154,0.14)] px-3 py-1 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
