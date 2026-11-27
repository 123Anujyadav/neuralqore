import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { COMPANY } from "@/data/company";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About NEURALQORE", href: "/about" },
  { label: "Work & Case Studies", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Process & Tech Stack", href: "/process" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Services Overview", href: "/services" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "CRM & Business Software", href: "/services/crm-erp-business-software" },
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "Digital Marketing & Support", href: "/services/digital-marketing-support" },
];

const productLinks = [
  { label: "Products Ecosystem", href: "/products" },
  { label: "Lily AI", href: "/products/lily-ai" },
  { label: "MedBridge", href: "/products/medbridge" },
];

export default function SiteFooter() {
  return (
    <footer className="relative bg-[#061322] border-t border-[rgba(34,199,214,0.16)] overflow-hidden">
      {/* Top champagne-to-cyan luxury rule */}
      <div className="absolute top-0 left-0 right-0 nq-champagne-rule opacity-75 pointer-events-none" />

      {/* Deep Atmospheric Navy/Teal Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 58% 44% at 12% 22%, rgba(14,132,154,0.12) 0%, transparent 62%),
            radial-gradient(ellipse 46% 36% at 88% 76%, rgba(18,49,79,0.5) 0%, transparent 60%),
            radial-gradient(ellipse 30% 25% at 75% 15%, rgba(198,167,106,0.05) 0%, transparent 65%)
          `,
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 pt-16 md:pt-24 pb-12 z-10">
        {/* Editorial Masthead Band */}
        <div data-reveal="" className="pb-12 mb-12 border-b border-[rgba(184,197,208,0.1)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-[#C6A76A] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
              <span>NEURALQORE — Engineering Architecture</span>
            </span>
            <p className="text-[clamp(1.45rem,2.7vw,2.2rem)] font-display font-light leading-[1.16] tracking-[-0.02em] text-[#E8F0F4] max-w-[680px]">
              Intelligence, software, and digital ecosystems built with clarity from first sketch to production launch.
            </p>
          </div>
          <Link
            href="/contact"
            className="nq-btn-luxury self-start lg:self-auto inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E8F0F4] bg-[#0B2239]/80 border border-[rgba(34,199,214,0.3)] px-6 py-3.5 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-all"
          >
            <span>Book Free Consultation</span>
            <span className="text-[#C6A76A]">→</span>
          </Link>
        </div>

        <div data-reveal-stagger="80" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <BrandLogo variant="footer" href="/" className="mb-5" />
              <p className="text-[14px] text-[#B8C5D0] leading-[1.7] max-w-[360px] mb-4">
                {COMPANY.summary}
              </p>
              <p className="text-[12px] font-mono text-[#22C7D6]/90 tracking-wide">
                {COMPANY.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {COMPANY.socials.map((social) =>
                social.pending ? (
                  <span
                    key={social.name}
                    aria-label={`${social.name} profile URL pending`}
                    title="Official profile link pending"
                    className="inline-flex items-center gap-2 text-[11px] font-mono text-[#B8C5D0]/80 bg-[#0B2239]/60 border border-[rgba(184,197,208,0.14)] px-3.5 py-1.5 rounded-full select-none"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]/55" aria-hidden="true" />
                    <span>{social.name}</span>
                  </span>
                ) : (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="inline-flex items-center gap-2 text-[11px] font-mono text-[#E8F0F4]/85 bg-[#0B2239]/80 border border-[rgba(34,199,214,0.18)] px-3.5 py-1.5 rounded-full hover:border-[#22C7D6] hover:text-[#22C7D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] transition-colors duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C7D6]/80" aria-hidden="true" />
                    <span>{social.name}</span>
                  </a>
                )
              )}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h2 className="text-[10.5px] font-mono tracking-[0.22em] uppercase text-[#C6A76A] mb-5 font-medium">
              Company
            </h2>
            <ul className="flex flex-col gap-2.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-[#B8C5D0] hover:text-[#E8F0F4] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h2 className="text-[10.5px] font-mono tracking-[0.22em] uppercase text-[#C6A76A] mb-5 font-medium">
              Services
            </h2>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-[#B8C5D0] hover:text-[#E8F0F4] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Child Products Column */}
          <div className="lg:col-span-2">
            <h2 className="text-[10.5px] font-mono tracking-[0.22em] uppercase text-[#C6A76A] mb-5 font-medium">
              Products
            </h2>
            <ul className="flex flex-col gap-2.5 mb-6">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-[#B8C5D0] hover:text-[#22C7D6] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center text-[11px] font-mono uppercase tracking-[0.14em] text-[#22C7D6] border-b border-[rgba(34,199,214,0.35)] pb-0.5 hover:text-[#E8F0F4] transition-colors"
            >
              Free Consultation →
            </Link>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div data-reveal="fade" className="mt-14 pt-7 border-t border-[rgba(184,197,208,0.12)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[12px] text-[#B8C5D0]/85 font-mono">
            © 2026 NEURALQORE. All rights reserved. • Intelligence • Reimagined •
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-[12px] text-[#B8C5D0]/85 hover:text-[#22C7D6] transition-colors font-mono"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[12px] text-[#B8C5D0]/85 hover:text-[#22C7D6] transition-colors font-mono"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
