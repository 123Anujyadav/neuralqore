"use client";

import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "navbar" | "footer" | "mobile" | "icon";
  href?: string;
  className?: string;
  onClick?: () => void;
}

export function BrandLogoIcon({
  size = 38,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl bg-gradient-to-b from-[rgba(12,28,26,0.9)] to-[rgba(6,16,14,0.95)] border border-[rgba(92,242,176,0.22)] shadow-[0_2px_12px_rgba(0,0,0,0.45)] group-hover:border-[rgba(92,242,176,0.45)] group-hover:shadow-[0_0_16px_rgba(92,242,176,0.2)] transition-all duration-300 overflow-hidden flex-shrink-0 select-none ${className}`}
      style={{
        width: size,
        height: size,
        padding: Math.max(4, Math.round(size * 0.12)),
      }}
    >
      {/* SVG Vector Symbol */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ais-grad-mint"
            x1="6"
            y1="34"
            x2="22"
            y2="6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#5CF2B0" />
            <stop offset="100%" stopColor="#A7F3D0" />
          </linearGradient>
          <linearGradient
            id="ais-grad-emerald"
            x1="14"
            y1="14"
            x2="34"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#5CF2B0" />
            <stop offset="45%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <radialGradient
            id="ais-glow-inner"
            cx="20"
            cy="20"
            r="16"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#5CF2B0" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#5CF2B0" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="20" cy="20" r="15" fill="url(#ais-glow-inner)" />

        {/* Outer Hex-Delta Precision Framework */}
        <polygon
          points="20,4 34,12 34,28 20,36 6,28 6,12"
          stroke="rgba(92, 242, 176, 0.2)"
          strokeWidth="1"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Ascending Intelligence Beam ('A' Apex Vector) */}
        <path
          d="M20 7.5 L31.5 28 L26.5 28 L20 16 L13.5 28 L8.5 28 Z"
          fill="url(#ais-grad-mint)"
        />

        {/* Dynamic Continuous S-Ribbon (Software Architecture Wave) */}
        <path
          d="M12 21 C12 16.5 15.5 13.5 20.5 13.5 C24.5 13.5 28 15.5 29.5 18 L25.5 20.5 C24.5 19 22.8 18 20.5 18 C17.8 18 16 19.2 16 21 C16 22.8 17.5 23.8 21.5 24.8 C26.2 26 29.5 28 29.5 31.8 C29.5 35.8 25.8 38.5 20.5 38.5 C15.5 38.5 12 35.8 10.5 32.5 L14.8 30 C15.8 32.2 18 33.8 20.5 33.8 C23.2 33.8 25 32.5 25 30.8 C25 29 23.2 28 19 26.8 C14.5 25.5 12 23.8 12 21 Z"
          fill="url(#ais-grad-emerald)"
          opacity="0.96"
        />

        {/* Micro Neural Core Spark */}
        <circle cx="20" cy="18" r="2" fill="#FFFFFF" />
        <circle
          cx="20"
          cy="18"
          r="3.6"
          stroke="#5CF2B0"
          strokeWidth="0.75"
          fill="none"
          opacity="0.85"
        />
        <circle cx="20" cy="7.5" r="1.2" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export default function BrandLogo({
  variant = "navbar",
  href = "#",
  className = "",
  onClick,
}: BrandLogoProps) {
  if (variant === "footer") {
    return (
      <Link
        href={href}
        className={`group inline-flex items-center gap-3.5 select-none ${className}`}
        aria-label="AI Softech Solutions Home"
      >
        <BrandLogoIcon size={44} />
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none mb-1">
            <span className="text-[19px] md:text-[21px] font-display font-semibold tracking-tight text-[#DCE9E2] group-hover:text-white transition-colors duration-300">
              AI Softech
            </span>
            <span className="text-[19px] md:text-[21px] font-display font-normal tracking-tight text-[#5CF2B0]">
              Solutions
            </span>
          </div>
          <span className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#7A9A91]">
            Intelligent Technology • Advanced Software
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "mobile") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`flex items-center gap-2.5 select-none ${className}`}
        aria-label="AI Softech Solutions Home"
      >
        <BrandLogoIcon size={34} />
        <div className="flex items-center gap-1.5 leading-none">
          <span className="text-[16px] font-medium tracking-tight text-[#DCE9E2]">
            AI Softech
          </span>
          <span className="text-[16px] font-normal tracking-tight text-[#5CF2B0]">
            Solutions
          </span>
        </div>
      </Link>
    );
  }

  // Default: navbar
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 group select-none py-1 transition-opacity duration-300 hover:opacity-95 ${className}`}
      aria-label="AI Softech Solutions Home"
    >
      <BrandLogoIcon size={38} />
      <div className="flex items-center gap-1.5 leading-none">
        <span className="text-[16px] md:text-[17px] font-semibold tracking-tight text-[#DCE9E2] group-hover:text-white transition-colors duration-300">
          AI Softech
        </span>
        <span className="text-[16px] md:text-[17px] font-normal tracking-tight text-[#5CF2B0]">
          Solutions
        </span>
      </div>
    </Link>
  );
}
