"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

const features = [
  {
    title: "AI-Powered Applications",
    desc: "Custom ML models, predictive analytics, recommendation engines, and intelligent automation built for production.",
    visual: "ai",
    image: "/images/feature-01-ai.jpg",
    tag: "AI & ML",
    accent: "#5CF2B0",
    accentDim: "rgba(92,242,176,0.12)",
  },
  {
    title: "Scalable Architecture",
    desc: "Cloud-native systems, microservices, load balancing, and performance tuning that grow with your business.",
    visual: "architecture",
    image: "/images/feature-02-architecture.jpg",
    tag: "ARCHITECTURE",
    accent: "#1E8C68",
    accentDim: "rgba(30,140,104,0.12)",
  },
  {
    title: "Custom Business Systems",
    desc: "Enterprise-grade CRM, billing, hospital, hotel, restaurant, and industry-specific software platforms.",
    visual: "business",
    image: "/images/feature-03-business.jpg",
    tag: "ENTERPRISE",
    accent: "#E8C15A",
    accentDim: "rgba(232,193,90,0.10)",
  },
  {
    title: "Cross-Platform Development",
    desc: "Native Android, native iOS, responsive web, and unified design systems delivered together.",
    visual: "mobile",
    image: "/images/feature-04-mobile.jpg",
    tag: "MOBILE & WEB",
    accent: "#5CF2B0",
    accentDim: "rgba(92,242,176,0.12)",
  },
  {
    title: "Cloud & DevOps",
    desc: "Scalable cloud infrastructure, automated CI/CD, containerization, and reliable deployment pipelines.",
    visual: "cloud",
    image: "/images/feature-05-cloud.jpg",
    tag: "INFRASTRUCTURE",
    accent: "#1E8C68",
    accentDim: "rgba(30,140,104,0.12)",
  },
  {
    title: "Data-Driven Solutions",
    desc: "Data engineering, SQL/NoSQL databases, real-time analytics, dashboards, and reporting systems.",
    visual: "data",
    image: "/images/feature-06-data.jpg",
    tag: "DATA & ANALYTICS",
    accent: "#E8C15A",
    accentDim: "rgba(232,193,90,0.10)",
  },
  {
    title: "Secure Engineering",
    desc: "Encryption, authentication, authorization, audit trails, and compliance-aligned development practices.",
    visual: "security",
    image: "/images/feature-07-security.jpg",
    tag: "SECURITY",
    accent: "#5CF2B0",
    accentDim: "rgba(92,242,176,0.12)",
  },
  {
    title: "End-to-End Product Development",
    desc: "Discovery, architecture, design, development, testing, deployment, and ongoing support — complete lifecycle.",
    visual: "product",
    image: "/images/feature-08-lifecycle.jpg",
    tag: "LIFECYCLE",
    accent: "#1E8C68",
    accentDim: "rgba(30,140,104,0.12)",
  },
];

function getIcon(type: string) {
  const icons: Record<string, React.ReactNode> = {
    ai: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
      />
    ),
    architecture: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3"
      />
    ),
    business: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z"
      />
    ),
    mobile: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
      />
    ),
    cloud: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z"
      />
    ),
    data: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
      />
    ),
    security: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
      />
    ),
    product: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0H3"
      />
    ),
  };
  return icons[type] || icons.ai;
}

export default function Features() {
  const prefersReduced = useReducedMotion();

  // Dual set for seamless infinite marquee loop (0% to -50%)
  const marqueeFeatures = [...features, ...features];

  return (
    <section
      id="capabilities"
      className="relative border-y border-[rgba(92,242,176,0.07)] overflow-hidden py-16 md:py-24"
      style={{ background: "#07110F" }}
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(30,140,104,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Marquee Wrapper with Clean Edge Fade Vignettes */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Edge Fade Vignettes */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-[#07110F] to-transparent pointer-events-none z-20" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-[#07110F] to-transparent pointer-events-none z-20" />

        {/* Marquee Track */}
        <div
          className="flex gap-6 md:gap-7 w-max px-6 py-4"
          style={{
            animation: prefersReduced ? "none" : "featuresMarquee 48s linear infinite",
          }}
        >
          {marqueeFeatures.map((feature, idx) => (
            <div
              key={`${feature.title}-${idx}`}
              className="group/card relative w-[310px] sm:w-[350px] md:w-[380px] lg:w-[400px] h-[395px] md:h-[425px] shrink-0 bg-[rgba(10,24,23,0.55)] backdrop-blur-[12px] rounded-2xl overflow-hidden border border-[rgba(92,242,176,0.12)] hover:border-[rgba(92,242,176,0.32)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7),0_0_25px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85),0_0_35px_-5px_rgba(92,242,176,0.22)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Top Hairline Light Reflection */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.4)] to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none z-30" />

              {/* Upper Technology Visual Area (~50% of card) */}
              <div className="relative h-[190px] md:h-[210px] w-full overflow-hidden bg-gradient-to-br from-[#0A1817] to-[#07110F]">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(max-width: 768px) 330px, 410px"
                  className="object-cover select-none opacity-80 group-hover/card:opacity-95 transition-all duration-700 ease-out group-hover/card:scale-105"
                  style={{
                    filter: "contrast(1.06) brightness(0.94)",
                  }}
                  priority={false}
                />

                {/* Dark gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07110F] via-[#07110F]/45 to-transparent pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#07110F]/65 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-[rgba(10,24,23,0.15)] mix-blend-multiply pointer-events-none" />

                {/* Floating Header: Icon Badge + Telemetry Pill */}
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
                  <div
                    className="w-8 h-8 rounded-xl border border-[rgba(92,242,176,0.2)] bg-[rgba(6,16,14,0.85)] backdrop-blur-md flex items-center justify-center text-[#5CF2B0] shadow-sm group-hover/card:border-[rgba(92,242,176,0.45)] group-hover/card:bg-[rgba(30,140,104,0.15)] transition-all duration-300"
                  >
                    <svg
                      className="w-4 h-4"
                      style={{ color: feature.accent }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      {getIcon(feature.visual)}
                    </svg>
                  </div>
                  <span className="font-mono text-[8.5px] md:text-[9.5px] tracking-[0.18em] text-[#5CF2B0] bg-[rgba(6,16,14,0.8)] backdrop-blur-md px-2.5 py-1 rounded-full border border-[rgba(92,242,176,0.15)] uppercase font-medium">
                    {feature.tag}
                  </span>
                </div>
              </div>

              {/* Lower Content Area (~50% of card) */}
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[17px] md:text-[19px] font-display font-light text-[#DCE9E2] mb-1.5 tracking-tight group-hover/card:text-[#5CF2B0] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-[12.5px] md:text-[13.5px] text-[#7A9A91] leading-relaxed">
                    {feature.desc}
                  </p>
                </div>

                {/* Bottom Interactive Accent Line */}
                <div
                  className="mt-3.5 h-[1.5px] w-8 rounded-full opacity-40 group-hover/card:opacity-100 group-hover/card:w-14 transition-all duration-500"
                  style={{ background: feature.accent }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded CSS for smooth 60fps marquee and hover-pause */}
      <style jsx>{`
        @keyframes featuresMarquee {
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