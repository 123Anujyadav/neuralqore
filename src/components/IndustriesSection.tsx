import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { CinematicReveal } from "@/components/motion/CinematicPrimitives";

/**
 * Editorial asymmetric directory layout replacing 8 uniform rounded glass cards on Homepage.
 */
export default function IndustriesSection() {
  const featuredSector = INDUSTRIES[2]; // Clinics & Hospitals spotlight with clean architectural photography
  const remainingSectors = INDUSTRIES;

  return (
    <section id="industries" className="relative bg-[#061322] border-b border-[rgba(184,197,208,0.12)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-18">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A76A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Industries We Serve</span>
            </span>
            <h2 className="text-[clamp(2.2rem,5vw,3.9rem)] font-display font-light leading-[0.98] tracking-[-0.03em] text-[#E8F0F4]">
              Tailored Across{" "}
              <span className="italic text-[#B8C5D0]">Eight Key Sectors</span>
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 max-w-[440px] md:text-right">
            <p className="text-[15px] md:text-[16px] text-[#B8C5D0] leading-relaxed">
              From Varanasi&apos;s shops, Banarasi saree sellers, clinics, hotels, and coaching centres to multi-system enterprise platforms.
            </p>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
            >
              <span>Explore Interactive Sector Guide</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </CinematicReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Photographic Spotlight */}
          <CinematicReveal className="lg:col-span-5">
            <div className="group relative rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#0B2239]">
              <div data-reveal="image" className="relative aspect-[4/4.3] w-full overflow-hidden">
                <Image
                  src={featuredSector.image}
                  alt={featuredSector.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/35 to-transparent" />
              </div>
              <div className="p-7 -mt-20 relative z-10">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-2">
                  Sector Architecture · {featuredSector.categoryGroup}
                </span>
                <h3 className="text-[26px] font-display font-light text-[#E8F0F4] mb-2">
                  Practical Systems Around Everyday Workflows
                </h3>
                <p className="text-[14px] text-[#B8C5D0] leading-relaxed mb-5">
                  Every business has distinct rhythms — whether managing clinical queues, room availability, saree catalogues, or coaching admissions.
                </p>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#E8F0F4] border-b border-[#C6A76A] pb-1 hover:text-[#22C7D6] transition-colors"
                >
                  <span>View All Sectors</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </CinematicReveal>

          {/* Right Editorial Index Ledger (clean typographic rows, no 8 identical boxes) */}
          <div data-reveal-stagger="55" className="lg:col-span-7 divide-y divide-[rgba(184,197,208,0.14)] border-y border-[rgba(184,197,208,0.14)]">
            {remainingSectors.map((sector, idx) => (
              <Link
                key={sector.slug}
                href="/industries"
                className="group py-5 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#0B2239]/40 px-3 -mx-3 rounded-lg transition-colors"
              >
                <div className="flex items-start gap-5">
                  <span className="text-[12px] font-medium tracking-[0.16em] text-[#C6A76A] pt-1 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-display font-light text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors">
                      {sector.name}
                    </h3>
                    <p className="text-[13.5px] text-[#B8C5D0] mt-1 max-w-[540px] leading-relaxed">
                      {sector.summary}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B8C5D0] group-hover:text-[#22C7D6] shrink-0 hidden sm:block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
