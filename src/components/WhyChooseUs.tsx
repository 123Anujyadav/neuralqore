import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WHY_CHOOSE_NEURALQORE } from "@/data/company";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

/**
 * Light editorial contrast section on Homepage creating magazine visual rhythm.
 */
export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[#F4F7FA] text-[#061322] border-y border-[#DCE4EC]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <CinematicReveal className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#0E849A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Why NEURALQORE</span>
            </span>

            <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-display font-light leading-[0.98] tracking-[-0.03em] text-[#061322] mb-6">
              Built for{" "}
              <span className="italic text-[#0E849A]">Real</span>{" "}
              Results.
            </h2>

            <p className="text-[16px] leading-[1.75] text-[#354B60] mb-8 max-w-[420px]">
              Face-to-face meetings and local Varanasi accountability combined with enterprise engineering discipline — fixed quotes, milestone-based delivery, and zero hidden charges.
            </p>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#061322] hover:text-[#0E849A] transition-colors border-b border-[#061322]/35 hover:border-[#0E849A] pb-1.5"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </CinematicReveal>

          <StaggerGroup className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6" stagger={0.08}>
            {WHY_CHOOSE_NEURALQORE.map((b) => (
              <StaggerItem key={b.title}>
                <article className="group nq-paper-card nq-lift rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                  <div className="relative h-[200px] w-full overflow-hidden bg-[#061322]">
                    <Image
                      src={b.image}
                      alt={b.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 440px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/45 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-4 left-4 text-[11px] font-medium tracking-[0.16em] uppercase text-[#E8F0F4] bg-[#061322]/85 px-3 py-1 rounded-full">
                      {b.num} · {b.tag}
                    </span>
                  </div>

                  <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[20px] font-display font-normal text-[#061322] mb-2.5 tracking-tight group-hover:text-[#0E849A] transition-colors">
                        {b.title}
                      </h3>
                      <p className="text-[14px] text-[#354B60] leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
