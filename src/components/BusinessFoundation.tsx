import Image from "next/image";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

const FOUNDATION_PRINCIPLES = [
  {
    num: "01",
    label: "Data Clarity",
    desc: "Structured information architecture ensuring leads, records, and reports stay reliable and unified.",
  },
  {
    num: "02",
    label: "Business Strategy",
    desc: "Technology mapped directly to how customers discover, contact, book, and pay your team.",
  },
  {
    num: "03",
    label: "Disciplined Execution",
    desc: "Design sign-off prior to engineering, clean milestone demos, and zero hidden scope surprises.",
  },
  {
    num: "04",
    label: "Sustainable Growth",
    desc: "Maintainable systems backed by launch training and local Varanasi post-launch care.",
  },
];

/**
 * Light editorial architectural band for /about replacing the animated fake foundation dashboard.
 */
export default function BusinessFoundation() {
  return (
    <section
      id="business-foundation"
      className="relative bg-[#F4F7FA] text-[#061322] border-y border-[#DCE4EC] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <CinematicReveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] uppercase text-[#0E849A] mb-5">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Philosophy &amp; Foundation</span>
            </span>

            <h2 className="text-[clamp(2.4rem,4.8vw,4.1rem)] font-display font-light leading-[0.98] tracking-[-0.032em] text-[#061322] mb-6">
              Built Around{" "}
              <span className="italic text-[#0E849A]">Your Business.</span>
            </h2>

            <p className="text-[16.5px] leading-[1.75] text-[#354B60] max-w-[490px] mb-10">
              We do not start with technology trends. We begin with what needs to move cleanly inside your business — engineering every website, mobile application, CRM, and AI assistant around your real daily workflow.
            </p>

            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2" stagger={0.07}>
              {FOUNDATION_PRINCIPLES.map((p) => (
                <StaggerItem key={p.num}>
                  <div className="border-t border-[#061322]/15 pt-4">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-[#0E849A] block mb-1.5">
                      {p.num} · {p.label}
                    </span>
                    <p className="text-[13.5px] text-[#354B60] leading-relaxed">{p.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </CinematicReveal>

          <CinematicReveal delay={0.12} className="lg:col-span-7">
            <figure className="relative rounded-2xl overflow-hidden border border-[#DCE4EC] bg-white shadow-[0_24px_60px_-28px_rgba(6,19,34,0.2)]">
              <div className="relative aspect-[16/10.5] w-full overflow-hidden">
                <Image
                  src="/images/nq-outcomes-editorial.jpg"
                  alt="NEURALQORE strategic planning and executive engineering environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061322]/65 via-transparent to-transparent"
                />
              </div>
              <figcaption className="px-6 py-4 bg-white flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#354B60]">
                <span className="font-medium text-[#061322]">Workflow-First System Planning</span>
                <span className="uppercase tracking-[0.16em] text-[11px] text-[#0E849A]">
                  Data · Strategy · Execution · Growth
                </span>
              </figcaption>
            </figure>
          </CinematicReveal>
        </div>
      </div>
    </section>
  );
}
