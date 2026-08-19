"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

interface ServiceVisualInfo {
  title: string;
  desc: string;
  color: string;
  image: string;
  objectPosition: string;
  tag: string;
  status: string;
}

const servicesVisuals: Record<string, ServiceVisualInfo> = {
  "AI & ML": {
    title: "Intelligent Systems",
    desc: "Machine learning pipelines, neural networks, predictive modeling, and automated decision systems.",
    color: "#5CF2B0",
    image: "/images/service-ai-ml.jpg",
    objectPosition: "center center",
    tag: "NEURAL INFRASTRUCTURE // AI & ML",
    status: "ACTIVE PIPELINE",
  },
  "Web Development": {
    title: "Digital Interfaces",
    desc: "Modern web applications, responsive platforms, API architectures, and scalable frontend systems.",
    color: "#5CF2B0",
    image: "/images/service-web-dev.jpg",
    objectPosition: "center 40%",
    tag: "FRONTEND ARCHITECTURE // WEB & APIS",
    status: "SCALABLE RUNTIME",
  },
  "Mobile Development": {
    title: "Connected Devices",
    desc: "Native mobile experiences, cross-platform frameworks, performance optimization, and store deployment.",
    color: "#1E8C68",
    image: "/images/service-mobile-dev.jpg",
    objectPosition: "center 38%",
    tag: "MOBILE PLATFORMS // IOS & ANDROID",
    status: "CROSS-PLATFORM",
  },
  "Custom Software": {
    title: "Enterprise Architecture",
    desc: "Business-critical systems, CRM platforms, billing engines, custom dashboards, and data platforms.",
    color: "#5CF2B0",
    image: "/images/service-custom-software.jpg",
    objectPosition: "center 32%",
    tag: "ENTERPRISE SYSTEMS // MODULAR CORE",
    status: "MISSION-CRITICAL",
  },
  "Business Systems": {
    title: "Operational Intelligence",
    desc: "Healthcare, hospitality, food delivery, gaming, and retail systems built for real-world scale.",
    color: "#E8C15A",
    image: "/images/service-business-systems.jpg",
    objectPosition: "center center",
    tag: "OPERATIONAL DATA // RESILIENT CLUSTER",
    status: "HIGH AVAILABILITY",
  },
};

export default function ServiceVisual({ serviceName }: { serviceName: string }) {
  const info = servicesVisuals[serviceName] || servicesVisuals["Custom Software"];
  const prefersReduced = useReducedMotion();

  return (
    <div className="group/visual relative w-full h-full rounded-2xl overflow-hidden border border-[rgba(92,242,176,0.14)] hover:border-[rgba(92,242,176,0.32)] bg-[#071311]/70 backdrop-blur-md shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_30px_-10px_rgba(30,140,104,0.18)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.22)] transition-all duration-500 ease-out flex flex-col justify-between p-6 md:p-8">
      {/* Top Hairline Light Accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.45)] to-transparent pointer-events-none z-30" />

      {/* Prominently Visible Service Image Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={info.image}
          alt={`${serviceName} - ${info.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px"
          className="object-cover select-none transition-all duration-700 ease-out group-hover/visual:scale-[1.03] opacity-75 md:opacity-80 group-hover/visual:opacity-90"
          style={{
            objectPosition: info.objectPosition,
            filter: "contrast(1.08) brightness(0.94)",
            transform: prefersReduced ? "none" : undefined,
          }}
          priority={false}
        />

        {/* Ambient emerald/teal atmospheric glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 65% 50% at 85% 25%, rgba(92,242,176,0.14) 0%, transparent 60%),
              radial-gradient(ellipse 55% 45% at 20% 75%, rgba(30,140,104,0.12) 0%, transparent 60%)
            `,
          }}
        />

        {/* Text Protection & Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07110F]/95 via-[#07110F]/45 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#07110F]/65 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07110F]/50 via-transparent to-[#07110F]/50 pointer-events-none" />
      </div>

      {/* Abstract Circuit & Radar Accents */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 w-20 h-20 md:w-28 md:h-28 rounded-full border border-[rgba(92,242,176,0.12)] pointer-events-none z-10" />
      <div className="absolute bottom-8 right-12 w-12 h-12 md:w-16 md:h-16 rounded-full border border-[rgba(92,242,176,0.08)] pointer-events-none z-10" />

      {/* Top Telemetry Header Strip */}
      <div className="relative z-20 flex items-center justify-between select-none">
        <div className="flex items-center gap-2 bg-[rgba(6,16,14,0.7)] backdrop-blur-md px-3 py-1.5 rounded-full border border-[rgba(92,242,176,0.15)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5CF2B0] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5CF2B0]" />
          </span>
          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#5CF2B0] uppercase font-medium">
            {info.tag}
          </span>
        </div>
        <div className="font-mono text-[8.5px] md:text-[9.5px] text-[#DCE9E2] bg-[rgba(6,16,14,0.75)] backdrop-blur-md border border-[rgba(92,242,176,0.15)] px-2.5 py-1.5 rounded-full tracking-wider">
          {info.status}
        </div>
      </div>

      {/* Bottom Content Area with enhanced contrast and readability */}
      <div className="relative z-20 mt-auto pt-8">
        <div className="inline-block">
          <h4 className="text-xl md:text-2xl lg:text-[28px] font-display font-light text-[#DCE9E2] tracking-tight mb-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {info.title}
          </h4>
          <p className="text-[13.5px] md:text-[15px] text-[#A3C2B9] leading-relaxed max-w-[640px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {info.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
