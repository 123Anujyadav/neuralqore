import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CHILD_PRODUCTS, PARENT_PRODUCT_MODEL } from "@/data/products";
import {
  CinematicReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/CinematicPrimitives";

const PRODUCT_MEDIA: Record<string, { src: string; alt: string }> = {
  "lily-ai": {
    src: "/products/lily-ai-voice-backdrop.jpg",
    alt: "Lily AI conversational voice wave visual composition",
  },
  medbridge: {
    src: "/products/medbridge-clinical-backdrop.jpg",
    alt: "MedBridge connected digital healthcare visual atmosphere",
  },
};

export default function ProductEcosystemSection() {
  return (
    <section
      id="products"
      className="relative bg-[#061322] border-b border-[rgba(184,197,208,0.12)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-32 relative z-10">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A76A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Product Ecosystem</span>
            </span>
            <h2 className="text-[clamp(2.2rem,5vw,3.9rem)] font-display font-light leading-[0.98] tracking-[-0.03em] text-[#E8F0F4]">
              Ventures Built by{" "}
              <span className="italic text-[#22C7D6]">NEURALQORE</span>
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 max-w-[460px] md:text-right">
            <p className="text-[15px] md:text-[16px] text-[#B8C5D0] leading-relaxed">
              {PARENT_PRODUCT_MODEL.positioning}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
            >
              <span>Explore Product Ecosystem</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </CinematicReveal>

        {/* Child Products Showcase with Photographic Backdrops */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8" stagger={0.1}>
          {CHILD_PRODUCTS.map((product) => {
            const media = PRODUCT_MEDIA[product.slug];
            return (
              <StaggerItem key={product.slug}>
                <article className="group nq-luxury-card nq-lift rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061322]">
                      {media && (
                        <Image
                          src={media.src}
                          alt={media.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 680px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/30 to-transparent pointer-events-none" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C6A76A] bg-[#061322]/85 px-3 py-1 rounded-full border border-[rgba(198,167,106,0.28)]">
                          {product.parentAttribution}
                        </span>
                        <span className="text-[11px] text-[#E8F0F4] bg-[#061322]/85 px-3 py-1 rounded-full border border-[rgba(184,197,208,0.2)]">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 md:p-8">
                      <h3 className="text-[30px] md:text-[36px] font-display font-light text-[#E8F0F4] group-hover:text-[#22C7D6] transition-colors mb-3">
                        {product.name}
                      </h3>
                      <p className="text-[15px] text-[#B8C5D0] leading-relaxed">
                        {product.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 md:px-8 pb-7 pt-5 border-t border-[rgba(184,197,208,0.12)] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
                    >
                      <span>Explore {product.name}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/contact?product=${product.slug}`}
                      className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#B8C5D0] hover:text-[#C6A76A] transition-colors"
                    >
                      Request Information →
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Quiet Parent Foundation Footnote */}
        <div data-reveal-stagger="90" className="mt-10 pt-8 border-t border-[rgba(184,197,208,0.14)] grid grid-cols-1 md:grid-cols-3 gap-6">
          {PARENT_PRODUCT_MODEL.sharedStandards.map((std, i) => (
            <div key={std} className="flex items-start gap-3">
              <span className="text-[11px] font-medium tracking-[0.18em] text-[#C6A76A] pt-0.5">
                0{i + 1}
              </span>
              <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">{std}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
