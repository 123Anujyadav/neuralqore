"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight, Sparkles, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import BrandLogo from "@/components/BrandLogo";
import { NQ_EASE, NQ_EASE_EXPO, NQ_EASE_IN } from "@/components/motion/tokens";

const serviceLinks = [
  { label: "All Services & Offerings", href: "/services", desc: "Software, services, hosting & support" },
  { label: "Website Development", href: "/services/website-development", desc: "Basic, Business, E-commerce & Portals" },
  { label: "Mobile App Development", href: "/services/mobile-app-development", desc: "Android, iOS & multi-vendor apps" },
  { label: "CRM & Business Software", href: "/services/crm-erp-business-software", desc: "CRM, ERP, billing & management suites" },
  { label: "AI & Automation", href: "/services/ai-automation", desc: "WhatsApp chatbots, AI assistants & ML" },
  { label: "Digital Marketing & Support", href: "/services/digital-marketing-support", desc: "Google profile, local SEO & maintenance" },
];

const productLinks = [
  { label: "Products Ecosystem", href: "/products", desc: "NEURALQORE proprietary ventures", badge: "Parent Hub" },
  { label: "Lily AI", href: "/products/lily-ai", desc: "Child product by NEURALQORE", badge: "Product" },
  { label: "MedBridge", href: "/products/medbridge", desc: "Child product by NEURALQORE", badge: "Product" },
];

const primaryLinks = [
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
];

export default function SiteNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "products" | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 36);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isServicesActive = pathname?.startsWith("/services");
  const isProductsActive = pathname?.startsWith("/products");

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "px-3 sm:px-6 pt-3" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? "max-w-[1400px] rounded-2xl bg-[rgba(6,19,34,0.84)] backdrop-blur-2xl border border-[rgba(34,199,214,0.22)] shadow-[0_20px_50px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(232,240,244,0.08)] px-5 md:px-8 h-[68px] md:h-[74px]"
              : "max-w-[1440px] bg-gradient-to-b from-[rgba(6,19,34,0.82)] via-[rgba(6,19,34,0.45)] to-transparent backdrop-blur-md border-b border-[rgba(34,199,214,0.08)] px-6 md:px-10 h-[74px] md:h-[84px]"
          } flex items-center justify-between gap-6 relative`}
        >
          {scrolled && (
            <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-55 pointer-events-none" />
          )}

          <BrandLogo variant="navbar" href="/" />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "services" ? null : "services"))}
                aria-expanded={openDropdown === "services"}
                className={`inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.11em] uppercase transition-colors duration-200 py-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                  isServicesActive ? "text-[#22C7D6]" : "text-[#E8F0F4]/80 hover:text-[#E8F0F4]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180 text-[#22C7D6]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.985, transition: { duration: 0.14, ease: NQ_EASE_IN } }}
                    transition={{ duration: 0.3, ease: NQ_EASE_EXPO }}
                    className="absolute top-full left-0 pt-2.5 w-[356px]"
                  >
                    <div className="rounded-xl bg-[rgba(8,25,44,0.96)] backdrop-blur-2xl border border-[rgba(232,240,244,0.12)] shadow-[0_24px_56px_rgba(0,0,0,0.65)] p-2.5">
                      <div className="px-3 py-1.5 mb-1 flex items-center justify-between border-b border-[rgba(232,240,244,0.08)]">
                        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C6A76A]">
                          Services
                        </span>
                        <span className="text-[10px] text-[#B8C5D0]/65">5 Capabilities</span>
                      </div>
                      {serviceLinks.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`block rounded-xl px-3.5 py-2.5 transition-all duration-150 ${
                              active
                                ? "bg-[rgba(14,132,154,0.22)] text-[#22C7D6] border border-[rgba(34,199,214,0.22)]"
                                : "text-[#E8F0F4] hover:bg-[rgba(34,199,214,0.08)] border border-transparent"
                            }`}
                          >
                            <div className="text-[13px] font-medium">{item.label}</div>
                            <div className="text-[11px] text-[#B8C5D0]/80 mt-0.5">{item.desc}</div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("products")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "products" ? null : "products"))}
                aria-expanded={openDropdown === "products"}
                className={`inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.11em] uppercase transition-colors duration-200 py-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                  isProductsActive ? "text-[#22C7D6]" : "text-[#E8F0F4]/80 hover:text-[#E8F0F4]"
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "products" ? "rotate-180 text-[#22C7D6]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === "products" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.985, transition: { duration: 0.14, ease: NQ_EASE_IN } }}
                    transition={{ duration: 0.3, ease: NQ_EASE_EXPO }}
                    className="absolute top-full left-0 pt-2.5 w-[332px]"
                  >
                    <div className="rounded-xl bg-[rgba(8,25,44,0.96)] backdrop-blur-2xl border border-[rgba(232,240,244,0.12)] shadow-[0_24px_56px_rgba(0,0,0,0.65)] p-2.5">
                      <div className="px-3 py-1.5 mb-1 flex items-center justify-between border-b border-[rgba(232,240,244,0.08)]">
                        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C6A76A]">
                          Products
                        </span>
                        <span className="text-[10px] text-[#B8C5D0]/65">NEURALQORE Ecosystem</span>
                      </div>
                      {productLinks.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-all duration-150 ${
                              active
                                ? "bg-[rgba(14,132,154,0.22)] text-[#22C7D6] border border-[rgba(34,199,214,0.22)]"
                                : "text-[#E8F0F4] hover:bg-[rgba(34,199,214,0.08)] border border-transparent"
                            }`}
                          >
                            <div>
                              <div className="text-[13px] font-medium flex items-center gap-1.5">
                                {item.label === "Lily AI" && <Sparkles className="w-3.5 h-3.5 text-[#22C7D6]" />}
                                {item.label === "MedBridge" && <Activity className="w-3.5 h-3.5 text-[#22C7D6]" />}
                                <span>{item.label}</span>
                              </div>
                              <div className="text-[11px] text-[#B8C5D0]/80 mt-0.5">{item.desc}</div>
                            </div>
                            <span className="text-[9.5px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border border-[rgba(198,167,106,0.28)] text-[#C6A76A] shrink-0">
                              {item.badge}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {primaryLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.11em] uppercase transition-colors duration-200 relative group py-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                    active ? "text-[#22C7D6]" : "text-[#E8F0F4]/80 hover:text-[#E8F0F4]"
                  }`}
                >
                  {active && <span className="w-1 h-1 rounded-full bg-[#C6A76A]" />}
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-1 left-0 h-px bg-gradient-to-r from-[#22C7D6] to-[#C6A76A] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="nq-btn-luxury hidden lg:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white border border-[rgba(34,199,214,0.45)] px-5 py-2.5 rounded-md hover:bg-[#14A3BA] hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(34,199,214,0.32)] transition-all duration-300 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg border border-[rgba(34,199,214,0.28)] bg-[#0B2239]/85 text-[#E8F0F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
            aria-label="Open menu"
          >
            <div className="flex flex-col gap-[5px] items-end w-4">
              <span className="block h-[1.5px] bg-[#E8F0F4] w-4" />
              <span className="block h-[1.5px] bg-[#C6A76A] w-2.5" />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18, ease: NQ_EASE_IN } }}
            transition={{ duration: 0.32, ease: NQ_EASE }}
            className="fixed inset-0 z-[60] bg-[#061322]/98 backdrop-blur-2xl overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] px-6 h-[74px] flex items-center justify-between border-b border-[rgba(34,199,214,0.14)]">
              <BrandLogo variant="mobile" href="/" onClick={() => setMenuOpen(false)} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-[rgba(34,199,214,0.28)] bg-[#0B2239] text-[#E8F0F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6]"
                aria-label="Close menu"
              >
                <span className="relative w-3.5 h-3.5">
                  <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-[#E8F0F4] rotate-45" />
                  <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-[#E8F0F4] -rotate-45" />
                </span>
              </button>
            </div>

            <div className="nq-drawer-stagger px-6 py-8 flex flex-col gap-8">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C6A76A] mb-3">
                  Services
                </div>
                <div className="flex flex-col gap-2.5">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-[16px] text-[#E8F0F4]/88 hover:text-[#22C7D6] py-1 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C6A76A] mb-3">
                  Products by NEURALQORE
                </div>
                <div className="flex flex-col gap-2.5">
                  {productLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-[16px] text-[#E8F0F4]/88 hover:text-[#22C7D6] py-1 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C6A76A] mb-3">
                  Company
                </div>
                <div className="flex flex-col gap-2.5">
                  {primaryLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-[18px] font-medium text-[#E8F0F4] hover:text-[#22C7D6] py-1 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="nq-btn-luxury inline-flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-6 py-4 rounded-lg hover:bg-[#14A3BA] transition-colors"
              >
                <span>Start a Project — Free Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
