import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Phone, MessageSquare, MapPin, Globe, Share2, Clock, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { COMPANY } from "@/data/company";
import { TYPICAL_TIMELINES } from "@/data/process";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact & Free Consultation",
  description:
    "Book a free consultation and site visit with NEURALQORE in Varanasi for websites, mobile apps, CRM software, AI automation, or Lily AI & MedBridge.",
  path: "/contact",
  ogTitle: "Contact & Free Consultation | NEURALQORE",
  ogDescription:
    "Request a free consultation and fixed quote for websites, mobile apps, CRM/ERP, AI automation, Lily AI, or MedBridge.",
});

export default function ContactPage() {
  return (
    <main className="bg-[#061322] text-[#E8F0F4]">
      <PageHero
        eyebrow="Contact NEURALQORE"
        title="Let's Take Your Business"
        accentWord="Online."
        description="Call or message us for a free consultation. Tell us what you sell or run — a shop, hotel, clinic, school, or growing team — and we will recommend the right website, app, software, or AI solution."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-[#F4F7FA] text-[#061322] py-20 md:py-26">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Form (Dark Architectural Card Contrast) */}
            <div data-reveal="" className="lg:col-span-7 text-[#E8F0F4]">
              <Suspense
                fallback={
                  <div className="nq-luxury-card rounded-2xl p-8 text-[14px] text-[#B8C5D0]">
                    Loading consultation form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Right: Contact Details, Varanasi Location & Commitments */}
            <div data-reveal-stagger="90" style={{ ["--nq-delay" as string]: "0.12s" }} className="lg:col-span-5 flex flex-col gap-6">
              {/* Direct Contact Channels (Placeholders clearly preserved) */}
              <div className="nq-paper-card rounded-xl p-7 md:p-8 space-y-5 relative overflow-hidden border-t-2 border-t-[#C6A76A]">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A] block mb-2">
                    Contact Information
                  </span>
                  <h2 className="text-[24px] font-display font-light text-[#061322]">
                    Official Communication Channels
                  </h2>
                  <p className="text-[13.5px] text-[#455A6C] mt-1">
                    Verified contact endpoints will appear here once finalized by NEURALQORE.
                  </p>
                </div>

                <div className="space-y-3 text-[13.5px]">
                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC]">
                    <Phone className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10.5px] font-medium uppercase tracking-wider text-[#455A6C]">
                        Official Phone
                      </div>
                      <div className="text-[#061322] font-mono text-[12.5px] mt-0.5">
                        {COMPANY.contact.phone}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC]">
                    <MessageSquare className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10.5px] font-medium uppercase tracking-wider text-[#455A6C]">
                        WhatsApp Business
                      </div>
                      <div className="text-[#061322] font-mono text-[12.5px] mt-0.5">
                        {COMPANY.contact.whatsapp}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC]">
                    <Mail className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10.5px] font-medium uppercase tracking-wider text-[#455A6C]">
                        Business Email
                      </div>
                      <div className="text-[#061322] font-mono text-[12.5px] mt-0.5">
                        {COMPANY.contact.email}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC]">
                    <Globe className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10.5px] font-medium uppercase tracking-wider text-[#455A6C]">
                        Official Website Domain
                      </div>
                      <div className="text-[#061322] font-mono text-[12.5px] mt-0.5">
                        [NEEDS COMPANY INPUT — Verified Domain URL]
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EC]">
                    <Share2 className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10.5px] font-medium uppercase tracking-wider text-[#455A6C]">
                        Social Media Profiles
                      </div>
                      <div className="text-[#061322] font-mono text-[12.5px] mt-0.5">
                        [NEEDS COMPANY INPUT — LinkedIn / X / Instagram URLs]
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Varanasi Presence */}
              <div className="nq-paper-card rounded-xl p-7 md:p-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C6A76A]" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                    Varanasi Office &amp; Site Visits
                  </span>
                </div>
                <h3 className="text-[22px] font-display font-light text-[#061322]">
                  Meet Our Local Team in Person
                </h3>
                <p className="text-[13.5px] text-[#455A6C] leading-relaxed">
                  Location: <span className="text-[#061322] font-medium">{COMPANY.contact.address}</span>
                </p>
                <div className="pt-2 space-y-2.5">
                  {COMPANY.commitments.map((c) => (
                    <div key={c} className="flex items-start gap-2.5 text-[13px] text-[#061322]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#0E849A] shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typical Project Timelines */}
              <div className="nq-paper-card rounded-xl p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#C6A76A]" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A]">
                    Typical Delivery Timelines
                  </span>
                </div>
                <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TYPICAL_TIMELINES.map((item) => (
                    <div
                      key={item.category}
                      className="rounded-lg bg-[#F4F7FA] border border-[#DCE4EC] p-3.5"
                    >
                      <div className="text-[11px] text-[#455A6C] mb-1">{item.category}</div>
                      <div className="font-mono text-[14px] text-[#0E849A] font-medium">
                        {item.duration}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
