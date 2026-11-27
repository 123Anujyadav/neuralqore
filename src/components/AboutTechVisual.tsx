import Image from "next/image";

/**
 * Editorial architectural studio photography frame for the Homepage About section.
 * Zero artificial SVG node animations or telemetry overlays.
 */
export default function AboutTechVisual({
  className = "",
}: {
  className?: string;
  mousePosition?: { x: number; y: number };
}) {
  return (
    <figure
      className={`group relative w-full rounded-2xl overflow-hidden border border-[rgba(184,197,208,0.16)] bg-[#061322] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] ${className}`}
    >
      <div data-reveal="image" className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src="/images/nq-about-architecture.jpg"
          alt="NEURALQORE software architecture and engineering studio environment"
          fill
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          priority={false}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061322]/90 via-transparent to-[#061322]/25 pointer-events-none"
        />
      </div>

      <figcaption className="relative px-6 py-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(184,197,208,0.12)] bg-[#061322]">
        <span className="text-[12.5px] font-medium text-[#E8F0F4]">
          Unified Engineering Practice — Varanasi &amp; Beyond
        </span>
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A76A]">
          Design · Engineering · Support
        </span>
      </figcaption>
    </figure>
  );
}
