import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Terms & Conditions",
  description: "Terms and Conditions for NEURALQORE websites, services, and products.",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <main className="bg-[#061322] text-[#E8F0F4]">
      <PageHero
        eyebrow="Legal"
        title="Terms &"
        accentWord="Conditions"
        description="Official NEURALQORE terms and conditions placeholder — ready for company legal text prior to launch."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="bg-[#F4F7FA] text-[#061322] py-20 md:py-24">
        <div className="mx-auto max-w-[880px] px-6 md:px-10">
          <div data-reveal="" className="nq-paper-card rounded-xl p-8 md:p-12 relative overflow-hidden border-t-2 border-t-[#C6A76A]">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0E849A] mb-3">
              Pending Official Legal Document
            </div>
            <h2 className="text-[26px] font-display font-light text-[#061322] mb-4">
              NEURALQORE Service Terms
            </h2>
            <p className="text-[15px] text-[#455A6C] leading-relaxed">
              [NEEDS COMPANY INPUT] — Verified Terms &amp; Conditions governing NEURALQORE service engagements, fixed quotes, 3-month maintenance coverage, and product usage will be published here.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
