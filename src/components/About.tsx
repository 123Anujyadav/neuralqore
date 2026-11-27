import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";
import AboutTechVisual from "./AboutTechVisual";

const capabilityPillars = [
  {
    num: "01",
    title: "Full-Stack Engineering",
    description: "Web, mobile, backend, CRM/ERP, and AI/ML — all under one roof with unified architecture.",
  },
  {
    num: "02",
    title: "Cross-Industry Fluency",
    description: "Healthcare, hospitality, food & delivery, retail, education, e-commerce, gaming, and enterprise systems.",
  },
  {
    num: "03",
    title: "Modern Technology & Local Support",
    description: "Python, Node.js, Java, React, cloud infrastructure, and AI frameworks — backed by a Varanasi team you can meet in person.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[#061322] border-b border-[rgba(184,197,208,0.12)] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <CinematicReveal className="lg:col-span-5 flex flex-col justify-start">
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A76A] uppercase mb-5">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>About NEURALQORE</span>
            </span>

            <h2 className="text-[clamp(2.25rem,4vw,3.7rem)] font-display font-light leading-[1.03] tracking-[-0.03em] text-[#E8F0F4] mb-6">
              Software That Solves{" "}
              <span className="italic text-[#B8C5D0]">Real Business</span>{" "}
              Problems.
            </h2>

            <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#B8C5D0] max-w-[520px] mb-9">
              NEURALQORE is a Varanasi-based IT development company delivering end-to-end websites, mobile apps, CRM/ERP software, and AI/ML solutions. From your first website to enterprise-grade platforms for leads, billing, bookings, and support, everything is handled under one roof — design, development, hosting, launch, and maintenance.
            </p>

            <div className="flex flex-wrap items-center gap-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] uppercase text-[#E8F0F4] hover:text-[#22C7D6] transition-colors border-b border-[rgba(198,167,106,0.5)] hover:border-[#22C7D6] pb-1.5"
              >
                <span>Our Story &amp; Mission</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.14em] uppercase text-[#B8C5D0] hover:text-[#C6A76A] transition-colors"
              >
                <span>Free Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </CinematicReveal>

          {/* Right Photography + Editorial Index */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <CinematicReveal delay={0.1}>
              <AboutTechVisual />
            </CinematicReveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2" stagger={0.07}>
              {capabilityPillars.map((item) => (
                <StaggerItem key={item.num}>
                  <div className="border-t border-[rgba(184,197,208,0.2)] pt-5">
                    <span className="block text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] mb-2">
                      {item.num}
                    </span>
                    <h3 className="text-[17px] font-display font-normal text-[#E8F0F4] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
