"use client";

import { useRef } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/utils/animations";

const teamMembers = [
  {
    role: "Engineering Lead",
    image: "/images/team-engineering-lead.jpg",
    tag: "ENGINEERING",
    name: "[NEEDS COMPANY INPUT]",
    note: "Actual team member data required.",
  },
  {
    role: "Design Director",
    image: "/images/team-design-director.jpg",
    tag: "PRODUCT DESIGN",
    name: "[NEEDS COMPANY INPUT]",
    note: "Actual team member data required.",
  },
  {
    role: "AI / ML Engineer",
    image: "/images/team-ai-engineer.jpg",
    tag: "AI & INTELLIGENCE",
    name: "[NEEDS COMPANY INPUT]",
    note: "Actual team member data required.",
  },
  {
    role: "Solutions Architect",
    image: "/images/team-solutions-architect.jpg",
    tag: "INFRASTRUCTURE",
    name: "[NEEDS COMPANY INPUT]",
    note: "Actual team member data required.",
  },
];

export default function Team() {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollReveal(headingRef, { y: 20, duration: 0.7, start: "top 85%" });
  useScrollReveal(gridRef, { y: 15, duration: 0.7, delay: 0.1, start: "top 85%" });

  return (
    <section
      id="team"
      className="relative bg-[#07110F] border-y border-[rgba(92,242,176,0.08)] overflow-hidden"
    >
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 45% at 50% 20%, rgba(30,140,104,0.05) 0%, transparent 65%),
            radial-gradient(ellipse 50% 35% at 20% 80%, rgba(92,242,176,0.03) 0%, transparent 60%)
          `,
        }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 pt-8 md:pt-12 lg:pt-14 pb-20 md:pb-28 lg:pb-32 relative z-10">
        {/* Centered Editorial Heading */}
        <div
          ref={headingRef}
          className="text-center max-w-[760px] mx-auto mb-10 md:mb-14"
        >
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/80 uppercase mb-3 md:mb-4 block">
            Team
          </span>
          <h2 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-display font-light leading-[0.94] tracking-[-0.03em] text-[#DCE9E2] mb-4 md:mb-5">
            THE PEOPLE <span className="text-[#7A9A91]">BEHIND THE PRODUCT</span>
          </h2>
          <p className="text-[15px] md:text-[17px] text-[#7A9A91] leading-relaxed">
            A team of experienced developers, designers, and technology consultants passionate about solving real-world business problems through code.
          </p>
        </div>

        {/* 4-Column Professional Glass Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          {teamMembers.map((person, index) => (
            <div
              key={`${person.role}-${index}`}
              className="group relative flex flex-col bg-[rgba(10,24,23,0.55)] backdrop-blur-[12px] border border-[rgba(92,242,176,0.12)] hover:border-[rgba(92,242,176,0.35)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_25px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.22)] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Top Hairline Light Accent on Hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.4)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-30" />

              {/* Upper Role Visual Area */}
              <div className="relative h-[195px] md:h-[215px] w-full overflow-hidden bg-gradient-to-br from-[#0A1817] to-[#07110F]">
                <Image
                  src={person.image}
                  alt={person.role}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover select-none opacity-80 group-hover:opacity-95 transition-all duration-700 ease-out group-hover:scale-105"
                  style={{
                    filter: "contrast(1.05) brightness(0.95)",
                  }}
                  priority={false}
                />

                {/* Dark luxury gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07110F] via-[#07110F]/45 to-transparent pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#07110F]/65 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-[rgba(10,24,23,0.15)] mix-blend-multiply pointer-events-none" />

                {/* Floating Role Telemetry Badge */}
                <div className="absolute top-3.5 right-4 z-20 pointer-events-none">
                  <span className="font-mono text-[8.5px] md:text-[9px] tracking-[0.2em] text-[#5CF2B0] bg-[rgba(6,16,14,0.85)] backdrop-blur-md px-2.5 py-1 rounded-full border border-[rgba(92,242,176,0.18)] uppercase font-medium">
                    {person.tag}
                  </span>
                </div>
              </div>

              {/* Lower Content Area */}
              <div className="p-5 md:p-6 flex flex-col justify-between flex-1 select-none">
                <div>
                  <h4 className="text-[16px] md:text-[18px] font-display font-medium text-[#DCE9E2] mb-1 tracking-tight group-hover:text-[#5CF2B0] transition-colors duration-300">
                    {person.role}
                  </h4>
                  <p className="text-[12.5px] font-mono text-[#7A9A91] mb-2">
                    {person.name}
                  </p>
                  <p className="text-[11px] text-[#7A9A91]/60 font-mono leading-relaxed">
                    {person.note}
                  </p>
                </div>

                {/* Bottom Interactive Accent Line */}
                <div className="mt-4 h-[1.5px] w-8 rounded-full bg-[#5CF2B0] opacity-40 group-hover:opacity-100 group-hover:w-12 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
