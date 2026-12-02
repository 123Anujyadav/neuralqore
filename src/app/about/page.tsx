import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, CheckCircle2, Code2, ShieldCheck, Users, Layers, ArrowRight } from "lucide-react";
import AboutHeroVideoBackground from "@/components/about/AboutHeroVideoBackground";
import BusinessFoundation from "@/components/BusinessFoundation";
import ProductEcosystemSection from "@/components/ProductEcosystemSection";
import FinalCTA from "@/components/FinalCTA";
import { COMPANY, WHY_CHOOSE_NEURALQORE } from "@/data/company";
import { CLIENT_VALUE_LAYERS } from "@/data/services";
import { CLIENT_SIX_STEPS, TYPICAL_TIMELINES } from "@/data/process";
import { buildRouteMetadata } from "@/lib/seo";
import { CinematicReveal, SpotlightSurface, motionDelay } from "@/components/motion/CinematicPrimitives";
import { keepCompounds } from "@/lib/typography";

export const metadata: Metadata = buildRouteMetadata({
  title: "About NEURALQORE",
  description:
    "NEURALQORE is a Varanasi-based IT development company building websites, mobile apps, CRMs, custom software, and AI systems — handled end-to-end under one roof.",
  path: "/about",
  ogTitle: "About NEURALQORE",
  ogDescription:
    "Varanasi-based IT and AI engineering team building affordable, custom digital solutions from design to launch and ongoing support.",
});

const whoWeHelpSectors = [
  "Shops and retailers",
  "Hotels",
  "Clinics and hospitals",
  "Schools and coaching centres",
  "Real estate and sales teams",
  "Banarasi saree and handicraft sellers",
  "Wholesalers",
  "Freelancers, startups and small offices",
];

const whatWeDoOutcomes = [
  "Be found online",
  "Sell and take bookings",
  "Run daily operations",
  "Answer customers faster",
  "Grow, with support",
];

const engineeringCulturePillars = [
  {
    icon: Code2,
    tag: "Craft · Architecture",
    title: "Workflow-First Engineering",
    desc: "We study how your team actually operates before writing a line of code — designing clean, maintainable systems around real operational bottlenecks.",
  },
  {
    icon: Users,
    tag: "Accountability · Varanasi",
    title: "Direct In-Person Collaboration",
    desc: "No layers of account managers or distant hand-offs. You meet the same local team that designs, builds, launches, trains, and supports your software.",
  },
  {
    icon: Layers,
    tag: "Clarity · Milestones",
    title: "Design Approval & Regular Demos",
    desc: "You review and approve designs before development starts, follow milestone-based progress through regular demos, and launch with hands-on team training.",
  },
  {
    icon: ShieldCheck,
    tag: "Reliability · Lifecycle",
    title: "Security & Long-Term Ownership",
    desc: "Every solution is engineered for mobile usability, speed, and security — backed by domain/hosting setup, store publishing, and 3 months of free maintenance.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#061322] text-[#E8F0F4]">
      <section className="relative pt-[136px] md:pt-[162px] pb-20 md:pb-26 bg-[#061322] border-b border-[rgba(232,240,244,0.08)] overflow-hidden">
        <AboutHeroVideoBackground />

        {/* Quiet bottom champagne rule */}
        <div className="absolute bottom-0 left-0 right-0 nq-champagne-rule opacity-45 pointer-events-none z-10" />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 z-10">
          <nav aria-label="Breadcrumb" className="nq-intro-fade mb-8 flex flex-wrap items-center gap-2 text-[12px] text-[#B8C5D0]/80">
            <Link href="/" className="hover:text-[#E8F0F4] transition-colors">
              Home
            </Link>
            <span className="inline-flex items-center gap-2">
              <span className="text-[#C6A76A]/65">/</span>
              <span className="text-[#E8F0F4]">About</span>
            </span>
          </nav>

          <div style={motionDelay(0.08)} className="nq-intro flex flex-wrap items-center gap-4 mb-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-px bg-[#C6A76A]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] uppercase">
                About NEURALQORE
              </span>
            </div>
          </div>

          <h1 style={motionDelay(0.16)} className="nq-intro-mask text-[clamp(2.4rem,5.2vw,4.5rem)] font-display font-light leading-[1.03] tracking-[-0.028em] text-[#E8F0F4] max-w-[940px] mb-6">
            A Varanasi Team That Takes Your Business{" "}
            <span className="italic font-normal text-[#C6A76A]">
              Digital.
            </span>
          </h1>

          <p style={motionDelay(0.34)} className="nq-intro text-[16px] md:text-[18.5px] leading-[1.72] text-[#B8C5D0] max-w-[740px]">
            NEURALQORE is a Varanasi-based IT development company helping local businesses and growing enterprises go digital with websites, mobile apps, CRMs, custom software, and AI solutions handled under one roof.
          </p>

          <div style={motionDelay(0.46)} className="nq-intro mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="nq-btn-luxury inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.16em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-7 py-3.5 rounded-md hover:bg-[#14A3BA] hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(14,132,154,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono tracking-[0.14em] uppercase text-[#E8F0F4] border border-[rgba(184,197,208,0.26)] bg-[#0B2239]/75 backdrop-blur-md px-6 py-3.5 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Company Introduction + Our Mission */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <CinematicReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <SpotlightSurface className="lg:col-span-7 nq-luxury-card rounded-2xl p-8 md:p-10 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
                Company Introduction &amp; Philosophy
              </span>
              <h2 className="text-[clamp(1.75rem,3vw,2.7rem)] font-display font-light text-[#E8F0F4] leading-tight mb-5">
                Message from the Team
              </h2>
              <div className="space-y-4 text-[15px] text-[#B8C5D0] leading-relaxed">
                {COMPANY.managerMessage.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-5 border-t border-[rgba(184,197,208,0.14)] font-mono text-[11px] tracking-[0.14em] uppercase text-[#22C7D6]">
              Websites • Mobile Apps • CRM &amp; Software • AI &amp; Automation • Digital Marketing
            </div>
          </SpotlightSurface>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <SpotlightSurface className="rounded-2xl p-8 md:p-9 bg-gradient-to-br from-[#0E849A]/25 via-[#0B2239] to-[#061322] border border-[rgba(198,167,106,0.28)]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
                Our Mission
              </span>
              <p className="text-[17px] md:text-[18.5px] font-display font-light text-[#E8F0F4] leading-relaxed">
                {COMPANY.mission}
              </p>
            </SpotlightSurface>

            <SpotlightSurface className="nq-luxury-card rounded-2xl p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <MapPin className="w-4 h-4 text-[#C6A76A]" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A]">
                    Local Varanasi Presence
                  </span>
                </div>
                <h3 className="text-[20px] font-display font-light text-[#E8F0F4] mb-3">
                  One Local Team You Can Meet in Person
                </h3>
                <p className="text-[14px] text-[#B8C5D0] leading-relaxed">
                  Unlike distant agencies, we visit your shop, clinic, hotel, school, or office in Varanasi to understand how your team works, propose a clear fixed-quote scope, and provide face-to-face support after launch.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {COMPANY.commitments.map((c) => (
                  <span
                    key={c}
                    className="text-[11px] font-mono text-[#E8F0F4]/90 bg-[#061322]/80 border border-[rgba(34,199,214,0.18)] px-3 py-1 rounded-full"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </SpotlightSurface>
          </div>
        </CinematicReveal>
      </section>

      {/* Our Approach to Technology */}
      <BusinessFoundation />

      {/* Who We Help & What We Do */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <CinematicReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <SpotlightSurface className="lg:col-span-7 nq-luxury-card rounded-2xl p-8">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
              Who We Help
            </span>
            <h2 className="text-[24px] md:text-[28px] font-display font-light text-[#E8F0F4] mb-5">
              Built for Local Businesses &amp; Growing Organisations
            </h2>
            <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {whoWeHelpSectors.map((sector) => (
                <div
                  key={sector}
                  className="flex items-center gap-2.5 rounded-xl bg-[#061322]/75 border border-[rgba(34,199,214,0.14)] px-4 py-3 text-[13.5px] text-[#E8F0F4]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#22C7D6] shrink-0" />
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </SpotlightSurface>

          <SpotlightSurface className="lg:col-span-5 rounded-2xl p-8 bg-gradient-to-br from-[#0E849A]/20 via-[#0B2239]/80 to-[#061322] border border-[rgba(34,199,214,0.28)] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-3">
                What We Do
              </span>
              <h2 className="text-[24px] md:text-[28px] font-display font-light text-[#E8F0F4] mb-4">
                Practical Digital Capabilities
              </h2>
              <p className="text-[14px] text-[#B8C5D0] leading-relaxed mb-6">
                We provide digital solutions that improve how customers find you, buy from you, and stay connected with your business:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {whatWeDoOutcomes.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-[#061322]/85 border border-[rgba(34,199,214,0.25)] text-[13px] font-medium text-[#E8F0F4]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/industries"
              className="mt-8 inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
            >
              <span>See Sector Solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </SpotlightSurface>
        </CinematicReveal>

        {/* Client Value Add Architecture */}
        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_VALUE_LAYERS.map((layer) => (
            <SpotlightSurface key={layer.layer} className="nq-luxury-card nq-lift rounded-2xl p-6 md:p-7 border-t-2 border-t-[#0E849A]">
              <h3 className="text-[20px] font-display font-light text-[#E8F0F4] mb-1">
                {keepCompounds(layer.layer)}
              </h3>
              <p className="text-[13px] text-[#B8C5D0] mb-5">{layer.subtitle}</p>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11.5px] font-mono text-[#22C7D6] bg-[#061322]/80 border border-[rgba(34,199,214,0.18)] px-3 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightSurface>
          ))}
        </div>
      </section>

      {/* Delivery Approach & Why Choose NEURALQORE */}
      <section className="bg-[#0B2239]/38 border-y border-[rgba(34,199,214,0.12)] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-14">
          <CinematicReveal>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-3">
              Our Delivery Approach
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#E8F0F4] mb-4">
              End-to-End Under One Roof
            </h2>
            <p className="text-[15px] text-[#B8C5D0] max-w-[680px] mb-8">
              Design, development, hosting, app store publishing, launch training, and ongoing maintenance — delivered in six transparent steps with fixed quotes.
            </p>

            <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
              {CLIENT_SIX_STEPS.map((step) => (
                <SpotlightSurface key={step.num} className="nq-luxury-card nq-lift rounded-xl p-5 border-t-2 border-t-[#22C7D6]">
                  <div className="font-mono text-[11px] text-[#C6A76A] mb-1.5">{step.num}</div>
                  <h3 className="text-[15.5px] font-medium text-[#E8F0F4] mb-1">{step.title}</h3>
                  <p className="text-[12.5px] text-[#B8C5D0] leading-relaxed">{step.desc}</p>
                </SpotlightSurface>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {TYPICAL_TIMELINES.map((t) => (
                <span
                  key={t.category}
                  className="px-4 py-2 rounded-lg bg-[#061322]/85 border border-[rgba(34,199,214,0.2)] text-[12.5px]"
                >
                  <span className="text-[#B8C5D0]">{t.category}: </span>
                  <span className="font-mono text-[#22C7D6]">{t.duration}</span>
                </span>
              ))}
            </div>
          </CinematicReveal>

          <CinematicReveal delay={0.08}>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-3">
              Why Choose NEURALQORE
            </span>
            <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_NEURALQORE.map((item) => (
                <SpotlightSurface key={item.num} className="nq-luxury-card nq-lift rounded-2xl p-6">
                  <div className="font-mono text-[11px] text-[#C6A76A] mb-2">{item.num}</div>
                  <h3 className="text-[18px] font-display font-light text-[#E8F0F4] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">{item.desc}</p>
                </SpotlightSurface>
              ))}
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* Company Culture & Engineering Approach */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-20 md:py-26">
        <CinematicReveal className="max-w-[740px] mb-12">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C6A76A] block mb-3">
            Engineering Culture &amp; Standards
          </span>
          <h2 className="text-[clamp(1.9rem,4vw,3.1rem)] font-display font-light text-[#E8F0F4] mb-4">
            How Our Team <span className="text-[#B8C5D0]">Builds &amp; Collaborates</span>
          </h2>
          <p className="text-[15px] text-[#B8C5D0] leading-relaxed">
            Every NEURALQORE project is delivered by an integrated engineering, design, and deployment team focused on clarity, direct accountability, and long-term reliability.
          </p>
        </CinematicReveal>

        <div data-reveal-stagger="" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {engineeringCulturePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <SpotlightSurface key={pillar.title} className="nq-luxury-card nq-lift rounded-2xl p-7 flex items-start gap-5">
                <div className="nq-icon-tile w-11 h-11 rounded-xl bg-[#061322]/85 border border-[rgba(34,199,214,0.28)] flex items-center justify-center text-[#22C7D6] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#C6A76A] uppercase mb-1.5">
                    {pillar.tag}
                  </div>
                  <h3 className="text-[20px] font-display font-light text-[#E8F0F4] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] text-[#B8C5D0] leading-relaxed">{pillar.desc}</p>
                </div>
              </SpotlightSurface>
            );
          })}
        </div>
      </section>

      {/* Product Ecosystem Introduction */}
      <ProductEcosystemSection />

      {/* Consultation CTA */}
      <FinalCTA />
    </main>
  );
}
