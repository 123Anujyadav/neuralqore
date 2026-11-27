import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-[76svh] bg-[#061322] text-[#EAF2F6] flex items-center pt-[120px] pb-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 w-full">
        <div className="nq-luxury-card rounded-2xl p-8 md:p-14 max-w-[760px]">
          <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C6A76A] mb-4">
            404 · Route Not Found
          </div>
          <h1 className="text-[clamp(2rem,4.5vw,3.4rem)] font-display font-light text-[#EAF2F6] leading-tight mb-4">
            This Page Could Not Be Found.
          </h1>
          <p className="text-[15.5px] text-[#8BA7BA] leading-relaxed mb-8">
            The route you requested does not exist or may have moved. Explore our services, products, or return to the NEURALQORE homepage.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.15em] bg-[#0E849A] text-white px-6 py-3.5 rounded-md hover:bg-[#14A3BA] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.13em] text-[#EAF2F6] border border-[rgba(34,199,214,0.28)] px-6 py-3.5 rounded-md hover:border-[#22C7D6] hover:text-[#22C7D6] transition-colors"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
