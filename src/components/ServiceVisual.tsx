"use client";

import Image from "next/image";

interface ServiceVisualInfo {
  title: string;
  desc: string;
  image: string;
  objectPosition: string;
  eyebrow: string;
  timeline: string;
}

const servicesVisuals: Record<string, ServiceVisualInfo> = {
  "Website Development": {
    title: "Fast, Mobile-First Websites & Portals",
    desc: "Basic sites, 12-page business sites, UPI/card e-commerce stores, and custom portals — with free Google Business Profile setup.",
    image: "/images/nq-service-web.jpg",
    objectPosition: "center center",
    eyebrow: "Website Development",
    timeline: "Typical delivery: 1–3 weeks",
  },
  "Mobile App Development": {
    title: "Native Android & iOS Applications",
    desc: "Basic catalogue apps, business ordering/booking apps, and multi-vendor delivery apps with Play Store & App Store launch support.",
    image: "/images/nq-service-mobile.jpg",
    objectPosition: "center center",
    eyebrow: "Mobile Applications",
    timeline: "Typical delivery: 4–12 weeks",
  },
  "CRM, ERP & Business Software": {
    title: "Unified Software Built Around Your Workflow",
    desc: "Basic CRM, custom CRM/ERP, hospital/hotel/school management systems, and billing & inventory software.",
    image: "/images/nq-service-enterprise.jpg",
    objectPosition: "center center",
    eyebrow: "CRM, ERP & Business Systems",
    timeline: "Typical delivery: 3–6 weeks",
  },
  "AI & Automation": {
    title: "Practical AI Assistants & Workflow Automation",
    desc: "WhatsApp and website chatbots, AI customer-support assistants, workflow automation, and custom ML pipelines.",
    image: "/images/nq-service-ai.jpg",
    objectPosition: "center center",
    eyebrow: "AI & Workflow Automation",
    timeline: "Typical delivery: 2–6 weeks",
  },
  "Digital Marketing & Support": {
    title: "Local Discovery, Branding & Ongoing Maintenance",
    desc: "Google Business Profile optimisation, local Varanasi SEO, managed social media, branding, and 3 months free maintenance.",
    image: "/images/nq-service-marketing.jpg",
    objectPosition: "center center",
    eyebrow: "Digital Marketing & Care",
    timeline: "Ongoing & launch support",
  },
};

export default function ServiceVisual({ serviceName }: { serviceName: string }) {
  const info = servicesVisuals[serviceName] || servicesVisuals["Website Development"];

  return (
    <div className="group/visual relative w-full h-full rounded-xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#061322] flex flex-col justify-end p-6 md:p-8">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={info.image}
          alt={`${serviceName} — ${info.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px"
          className="object-cover select-none transition-transform duration-700 ease-out group-hover/visual:scale-[1.03]"
          style={{ objectPosition: info.objectPosition }}
          priority={false}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/60 to-[#061322]/20 pointer-events-none"
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-[660px]">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-2">
            {info.eyebrow}
          </span>
          <h4 className="text-[22px] md:text-[26px] font-display font-light text-[#E8F0F4] tracking-tight mb-2">
            {info.title}
          </h4>
          <p className="text-[14px] md:text-[15px] text-[#E8F0F4]/85 leading-relaxed">
            {info.desc}
          </p>
        </div>
        <span className="text-[12px] text-[#B8C5D0] shrink-0">
          {info.timeline}
        </span>
      </div>
    </div>
  );
}
