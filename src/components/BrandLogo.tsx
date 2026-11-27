import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "navbar" | "footer" | "mobile" | "light" | "icon";
  href?: string;
  className?: string;
  onClick?: () => void;
  showTagline?: boolean;
}

/**
 * Official NEURALQORE Hexagonal Neural Lattice Icon
 * Closely modeled on the official NEURALQORE brand mark:
 * 6 outer vertices, 6 outer edge-midpoint nodes, 2 inscribed triangles,
 * and 6 inner neural ring nodes with satellite micro-dots.
 */
export function NeuralQoreMark({
  size = 40,
  theme = "dark",
  className = "",
}: {
  size?: number;
  theme?: "dark" | "light";
  className?: string;
}) {
  const strokeMain = theme === "dark" ? "#EAF2F6" : "#0F2744";
  const strokeAccent = theme === "dark" ? "#22C7D6" : "#0F2744";
  const nodeFill = theme === "dark" ? "#EAF2F6" : "#0F2744";
  const nodeAccent = theme === "dark" ? "#22C7D6" : "#0E849A";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      {/* Outer hexagon perimeter */}
      <polygon
        points="50,7 87.2,28.5 87.2,71.5 50,93 12.8,71.5 12.8,28.5"
        stroke={strokeMain}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Geodesic cross chords */}
      <polygon
        points="50,7 87.2,71.5 12.8,71.5"
        stroke={strokeMain}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeOpacity="0.88"
      />
      <polygon
        points="87.2,28.5 50,93 12.8,28.5"
        stroke={strokeMain}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeOpacity="0.88"
      />

      {/* Inner neural hexagon */}
      <polygon
        points="50,24 72.5,37 72.5,63 50,76 27.5,63 27.5,37"
        stroke={strokeAccent}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Outer perimeter vertex nodes (6) */}
      <g fill={nodeFill}>
        <circle cx="50" cy="7" r="4.1" />
        <circle cx="87.2" cy="28.5" r="4.1" />
        <circle cx="87.2" cy="71.5" r="4.1" />
        <circle cx="50" cy="93" r="4.1" />
        <circle cx="12.8" cy="71.5" r="4.1" />
        <circle cx="12.8" cy="28.5" r="4.1" />
      </g>

      {/* Outer edge-midpoint nodes (6) */}
      <g fill={nodeFill}>
        <circle cx="68.6" cy="17.75" r="3.5" />
        <circle cx="87.2" cy="50" r="3.5" />
        <circle cx="68.6" cy="82.25" r="3.5" />
        <circle cx="31.4" cy="82.25" r="3.5" />
        <circle cx="12.8" cy="50" r="3.5" />
        <circle cx="31.4" cy="17.75" r="3.5" />
      </g>

      {/* Inner ring nodes (6) */}
      <g fill={nodeAccent}>
        <circle cx="50" cy="24" r="3.5" />
        <circle cx="72.5" cy="37" r="3.5" />
        <circle cx="72.5" cy="63" r="3.5" />
        <circle cx="50" cy="76" r="3.5" />
        <circle cx="27.5" cy="63" r="3.5" />
        <circle cx="27.5" cy="37" r="3.5" />
      </g>

      {/* Satellite micro-dots flanking inner nodes */}
      <g fill={nodeAccent} opacity="0.9">
        <circle cx="50" cy="16.5" r="1.35" />
        <circle cx="79" cy="33.2" r="1.35" />
        <circle cx="79" cy="66.8" r="1.35" />
        <circle cx="50" cy="83.5" r="1.35" />
        <circle cx="21" cy="66.8" r="1.35" />
        <circle cx="21" cy="33.2" r="1.35" />
      </g>
    </svg>
  );
}

/**
 * Custom geometric NEURALQORE wordmark matching the official logo letterforms:
 * - Signature horizontal 3-bar 'E'
 * - Crossbar-free geometric 'A'
 * - Diagonal tail 'Q'
 */
export function NeuralQoreWordmark({
  theme = "dark",
  className = "h-5 w-auto",
}: {
  theme?: "dark" | "light";
  className?: string;
}) {
  const fill = theme === "dark" ? "#EAF2F6" : "#0F2744";

  return (
    <svg
      viewBox="0 0 384 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NEURALQORE"
    >
      {/* N */}
      <path d="M4 38V6H10.5L27 28.5V6H33V38H26.5L10 15.5V38H4Z" fill={fill} />
      {/* E (signature three horizontal bars) */}
      <path d="M43 6H70V12H43V6ZM43 19H66V25H43V19ZM43 32H70V38H43V32Z" fill={fill} />
      {/* U */}
      <path d="M80 6H86V25.5C86 30.2 89 32.8 94 32.8C99 32.8 102 30.2 102 25.5V6H108V25.8C108 33.8 102.4 38.6 94 38.6C85.6 38.6 80 33.8 80 25.8V6Z" fill={fill} />
      {/* R */}
      <path d="M119 6H134.5C142 6 146.5 9.8 146.5 16.2C146.5 21.1 143.6 24.4 138.8 25.7L147.8 38H140.4L132.2 26.4H125V38H119V6ZM125 11.6V21.2H134C138.2 21.2 140.4 19.4 140.4 16.3C140.4 13.3 138.2 11.6 134 11.6H125Z" fill={fill} />
      {/* A (clean apex triangle, no crossbar) */}
      <path d="M167.5 6H174.2L188.5 38H181.8L170.85 13L159.9 38H153.2L167.5 6Z" fill={fill} />
      {/* L */}
      <path d="M196 6H202V32H221V38H196V6Z" fill={fill} />
      {/* Q */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M244.5 5.4C254.2 5.4 261.2 12.2 261.2 22C261.2 26.8 259.5 30.9 256.5 33.8L262.8 40.2L258.5 44L251.9 37.3C249.7 38.2 247.2 38.6 244.5 38.6C234.8 38.6 227.8 31.8 227.8 22C227.8 12.2 234.8 5.4 244.5 5.4ZM244.5 11.2C238.4 11.2 234.1 15.6 234.1 22C234.1 28.4 238.4 32.8 244.5 32.8C250.6 32.8 254.9 28.4 254.9 22C254.9 15.6 250.6 11.2 244.5 11.2Z"
        fill={fill}
      />
      {/* O */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M286.5 5.4C296.2 5.4 303.2 12.2 303.2 22C303.2 31.8 296.2 38.6 286.5 38.6C276.8 38.6 269.8 31.8 269.8 22C269.8 12.2 276.8 5.4 286.5 5.4ZM286.5 11.2C280.4 11.2 276.1 15.6 276.1 22C276.1 28.4 280.4 32.8 286.5 32.8C292.6 32.8 296.9 28.4 296.9 22C296.9 15.6 292.6 11.2 286.5 11.2Z"
        fill={fill}
      />
      {/* R */}
      <path d="M313 6H328.5C336 6 340.5 9.8 340.5 16.2C340.5 21.1 337.6 24.4 332.8 25.7L341.8 38H334.4L326.2 26.4H319V38H313V6ZM319 11.6V21.2H328C332.2 21.2 334.4 19.4 334.4 16.3C334.4 13.3 332.2 11.6 328 11.6H319Z" fill={fill} />
      {/* E (signature three horizontal bars) */}
      <path d="M351 6H378V12H351V6ZM351 19H374V25H351V19ZM351 32H378V38H351V32Z" fill={fill} />
    </svg>
  );
}

export default function BrandLogo({
  variant = "navbar",
  href = "/",
  className = "",
  onClick,
  showTagline,
}: BrandLogoProps) {
  const theme = variant === "light" ? "light" : "dark";
  const shouldShowTagline = showTagline ?? (variant === "footer" || variant === "light");

  if (variant === "icon") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`inline-flex items-center justify-center rounded-xl border border-[rgba(34,199,214,0.2)] bg-[#0B2239]/80 p-1.5 transition-all duration-300 hover:border-[rgba(34,199,214,0.45)] ${className}`}
        aria-label="NEURALQORE Home"
      >
        <NeuralQoreMark size={30} theme="dark" />
      </Link>
    );
  }

  const markSize = variant === "footer" ? 44 : variant === "mobile" ? 32 : 36;
  const wordmarkHeight =
    variant === "footer"
      ? "h-[18px] md:h-[20px] w-auto"
      : variant === "mobile"
      ? "h-[14px] w-auto"
      : "h-[15px] md:h-[17px] w-auto";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 select-none py-1 transition-opacity duration-300 hover:opacity-95 ${className}`}
      aria-label="NEURALQORE — Intelligence Reimagined"
    >
      <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
        <NeuralQoreMark size={markSize} theme={theme} />
      </div>
      <div className="flex flex-col justify-center">
        <NeuralQoreWordmark theme={theme} className={wordmarkHeight} />
        {shouldShowTagline && (
          <span
            className={`mt-1 text-[9.5px] md:text-[10.5px] font-medium tracking-[0.14em] ${
              theme === "dark" ? "text-[#22C7D6]" : "text-[#0E849A]"
            }`}
          >
            • Intelligence • Reimagined •
          </span>
        )}
      </div>
    </Link>
  );
}
