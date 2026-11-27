import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

/**
 * Server-compatible motion primitives.
 *
 * These render plain elements with `data-reveal*` attributes; the shared motion
 * system (globals.css + <MotionObserver />) animates them. They no longer need
 * client JS, never swap markup between server and client (no hydration risk),
 * and render the exact same DOM/visuals when motion is reduced or disabled.
 */

/** Inline style helper for motion timing custom properties. */
export function motionDelay(seconds: number, extra?: CSSProperties): CSSProperties | undefined {
  if (!seconds && !extra) return undefined;
  return { ...(seconds ? { ["--nq-delay" as string]: `${seconds}s` } : {}), ...extra };
}

/**
 * Restrained scroll-triggered opacity & translate reveal.
 * `y` is retained for API compatibility; the system uses one consistent offset.
 */
export function CinematicReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <div data-reveal="" className={className} style={motionDelay(delay)}>
      {children}
    </div>
  );
}

/**
 * Controlled staggered reveal container — direct children enter in sequence.
 */
export function StaggerGroup({
  children,
  className = "",
  stagger = 0.07,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <div data-reveal-stagger={Math.round(stagger * 1000)} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

/**
 * Clean static structural surface wrapper.
 */
export function SpotlightSurface({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`relative ${className}`}>{children}</div>;
}

/**
 * Clean refined CTA link.
 */
export function MagneticLink({
  href,
  children,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <Link href={href} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  );
}

/**
 * Subtle editorial divider hairline between sections.
 */
export function CinematicSectionDivider({ label }: { label?: string }) {
  return (
    <div className="relative bg-[#061322] py-1 select-none" aria-hidden={!label}>
      <div data-reveal="fade" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="relative flex items-center justify-center">
          <div className="w-full nq-champagne-rule opacity-45" />
          {label && (
            <span className="absolute px-4 py-0.5 bg-[#061322] text-[10px] uppercase tracking-[0.26em] text-[#C6A76A] font-medium">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
