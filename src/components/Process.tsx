"use client";

import { useRef } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/utils/animations";
import { useReducedMotion } from "motion/react";

const steps = [
  {
    num: "01",
    title: "Discovery",
    tag: "STAGE 01 // DISCOVERY",
    image: "/images/process-01-discovery.jpg",
    desc: "Align on problems, data reality, and success metrics. Opportunity brief, KPI model, phased roadmap, effort/cost ranges.",
  },
  {
    num: "02",
    title: "Architecture",
    tag: "STAGE 02 // ARCHITECTURE",
    image: "/images/process-02-architecture.jpg",
    desc: "Design the right technology stack and system architecture. Planning, data modeling, and integration mapping for scalability.",
  },
  {
    num: "03",
    title: "Design",
    tag: "STAGE 03 // DESIGN",
    image: "/images/process-03-design.jpg",
    desc: "Creating intuitive, user-friendly interfaces with modern UI/UX practices tailored to your users and business goals.",
  },
  {
    num: "04",
    title: "Development",
    tag: "STAGE 04 // DEVELOPMENT",
    image: "/images/process-04-development.jpg",
    desc: "Agile, milestone-based development with regular updates. Clean code, version control, and continuous integration.",
  },
  {
    num: "05",
    title: "Testing",
    tag: "STAGE 05 // TESTING",
    image: "/images/process-05-testing.jpg",
    desc: "Rigorous testing for performance, security, and reliability. Automated QA, manual testing, and user acceptance validation.",
  },
  {
    num: "06",
    title: "Deployment",
    tag: "STAGE 06 // DEPLOYMENT",
    image: "/images/process-06-deployment.jpg",
    desc: "Smooth launch to production and app stores. Monitoring, logging, and rollback strategies built in from the start.",
  },
  {
    num: "07",
    title: "Support & Scale",
    tag: "STAGE 07 // SCALE",
    image: "/images/process-07-scale.jpg",
    desc: "Ongoing support, updates, and scaling assistance. Performance tuning, feature expansion, and long-term maintenance.",
  },
];

export default function Process() {
  const headerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useScrollReveal(headerRef, { y: 25, duration: 0.8, start: "top 85%" });

  // Duplicate for seamless infinite loop (0% to -50%)
  const marqueeSteps = [...steps, ...steps];

  return (
    <section id="process" className="relative bg-[#07110F] border-y border-[rgba(92,242,176,0.08)] overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Background ambient gradient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 65% 50% at 25% 30%, rgba(92,242,176,0.04) 0%, transparent 60%),
            radial-gradient(ellipse 55% 45% at 75% 70%, rgba(30,140,104,0.05) 0%, transparent 60%)
          `,
        }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-14 md:mb-20">
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/80 uppercase mb-3 md:mb-4 block">
            Process
          </span>
          <h2 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-display font-light leading-[0.94] tracking-[-0.03em] text-[#DCE9E2] mb-4 md:mb-5">
            FROM IDEA <span className="text-[#7A9A91]">TO PRODUCTION</span>
          </h2>
          <p className="text-[15px] md:text-[17px] text-[#7A9A91] leading-relaxed">
            A structured seven-stage process designed to deliver reliable, scalable, and business-ready digital products.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee Container */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Edge Fade Vignettes */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-40 bg-gradient-to-r from-[#07110F] to-transparent pointer-events-none z-20" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-40 bg-gradient-to-l from-[#07110F] to-transparent pointer-events-none z-20" />

        {/* Marquee Track */}
        <div
          className="flex gap-6 md:gap-8 w-max px-6 py-4"
          style={{
            animation: prefersReduced ? "none" : "processMarquee 45s linear infinite",
          }}
        >
          {marqueeSteps.map((step, idx) => (
            <div
              key={`${step.num}-${idx}`}
              className="group/card relative w-[310px] sm:w-[360px] md:w-[400px] lg:w-[420px] shrink-0 bg-[rgba(10,24,23,0.55)] backdrop-blur-[12px] rounded-2xl overflow-hidden border border-[rgba(92,242,176,0.12)] hover:border-[rgba(92,242,176,0.3)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_25px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.22)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Top Hairline Light Accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.4)] to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none z-30" />

              {/* Card Image Area */}
              <div className="relative h-[190px] md:h-[210px] w-full overflow-hidden bg-gradient-to-br from-[#0A1817] to-[#07110F]">
                <Image
                  src={step.image}
                  alt={`${step.num} - ${step.title}`}
                  fill
                  sizes="(max-width: 768px) 340px, 420px"
                  className="object-cover select-none opacity-80 group-hover/card:opacity-95 transition-all duration-700 ease-out group-hover/card:scale-105"
                  priority={false}
                />
                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07110F] via-[#07110F]/45 to-transparent pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#07110F]/60 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-[rgba(10,24,23,0.2)] mix-blend-multiply pointer-events-none" />

                {/* Telemetry Stage Badge */}
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
                  <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#5CF2B0] bg-[rgba(6,16,14,0.75)] backdrop-blur-md px-2.5 py-1 rounded-full border border-[rgba(92,242,176,0.15)] uppercase font-medium">
                    {step.tag}
                  </span>
                  <span className="font-display font-light text-[26px] md:text-[30px] text-[#5CF2B0]/35 leading-none tracking-tighter">
                    {step.num}
                  </span>
                </div>
              </div>

              {/* Card Text Content */}
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[20px] md:text-[22px] font-display font-light text-[#DCE9E2] mb-2 tracking-tight group-hover/card:text-[#5CF2B0] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] md:text-[14.5px] text-[#7A9A91] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded CSS for smooth 60fps marquee and hover-pause */}
      <style jsx>{`
        @keyframes processMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .flex:hover {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
}
