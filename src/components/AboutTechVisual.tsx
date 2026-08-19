"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useReducedMotion } from "motion/react";
import Image from "next/image";

interface NodeItem {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  color: string;
  accentRgb: string;
  delay: number;
}

const ARCH_NODES: NodeItem[] = [
  { id: "ai", label: "AI CORE", sublabel: "Neural Engine", x: 200, y: 56, color: "#E8C15A", accentRgb: "232,193,90", delay: 0 },
  { id: "cloud", label: "CLOUD", sublabel: "Distributed infra", x: 78, y: 108, color: "#1E8C68", accentRgb: "30,140,104", delay: 0.4 },
  { id: "fullstack", label: "FULL-STACK", sublabel: "API & Runtime", x: 322, y: 108, color: "#5CF2B0", accentRgb: "92,242,176", delay: 0.8 },
  { id: "data", label: "DATA", sublabel: "Event Stream", x: 135, y: 162, color: "#7A9A91", accentRgb: "122,154,145", delay: 1.2 },
  { id: "edge", label: "EDGE", sublabel: "Mesh Gateway", x: 265, y: 162, color: "#DCE9E2", accentRgb: "220,233,226", delay: 1.6 },
];

const ARCH_CONNECTIONS = [
  { from: "ai", to: "cloud" },
  { from: "ai", to: "fullstack" },
  { from: "cloud", to: "data" },
  { from: "fullstack", to: "edge" },
  { from: "data", to: "edge" },
  { from: "cloud", to: "fullstack" },
  { from: "ai", to: "data" },
  { from: "ai", to: "edge" },
];

export default function AboutTechVisual({
  className = "",
  mousePosition = { x: 0, y: 0 },
}: {
  className?: string;
  mousePosition: { x: number; y: number };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [time, setTime] = useState(0);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "100px 0px 100px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      return;
    }

    let start = performance.now() - time * 1000;
    const loop = (now: number) => {
      setTime((now - start) / 1000);
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [prefersReducedMotion, isInView]);

  // Compute node positions with subtle organic breath + constrained mouse parallax
  const nodePositions = useMemo(() => {
    return ARCH_NODES.map((node) => {
      if (prefersReducedMotion) {
        return { ...node, posX: node.x, posY: node.y };
      }
      const t = time;
      const floatX = Math.sin(t * 0.7 + node.delay * 2) * 1.5;
      const floatY = Math.cos(t * 0.6 + node.delay * 2) * 1.2;
      const parallaxX = (mousePosition.x / 100) * 4;
      const parallaxY = (mousePosition.y / 100) * 3;

      return {
        ...node,
        posX: node.x + floatX + parallaxX,
        posY: node.y + floatY + parallaxY,
      };
    });
  }, [time, mousePosition, prefersReducedMotion]);

  const getNodePos = (id: string) => {
    return nodePositions.find((n) => n.id === id) || { posX: 200, posY: 100, color: "#5CF2B0", accentRgb: "92,242,176" };
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-lg overflow-hidden border border-[rgba(92,242,176,0.12)] bg-[#071311]/80 backdrop-blur-md shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] ${className}`}
      style={{
        aspectRatio: "16 / 9.5",
      }}
    >
      {/* Top subtle inner glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.3)] to-transparent pointer-events-none z-20" />

      {/* Header Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between px-3.5 py-2 border-b border-[rgba(92,242,176,0.08)] bg-[rgba(6,16,14,0.6)] select-none">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5CF2B0] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5CF2B0]" />
          </span>
          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#5CF2B0]/80 uppercase">
            ARCH // TOPOLOGY
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[9px] text-[#7A9A91]/80 tracking-wider">
          <span className="hidden sm:inline-block">AI • CLOUD • DATA • EDGE</span>
          <span className="text-[#5CF2B0]/90 bg-[rgba(92,242,176,0.08)] px-1.5 py-0.5 rounded text-[8.5px]">
            LATENCY &lt;8ms
          </span>
        </div>
      </div>

      {/* Integrated Technology Image Background Layer */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        style={{
          transform: !prefersReducedMotion
            ? `translate3d(${(mousePosition.x / 100) * 3}px, ${(mousePosition.y / 100) * 2}px, 0) scale(1.04)`
            : "scale(1.02)",
          transition: "transform 0.2s ease-out",
        }}
      >
        <Image
          src="/about-technology-network.jpg"
          alt="Digital Infrastructure and Software Architecture Network"
          fill
          sizes="(max-width: 768px) 100vw, 550px"
          className="object-cover opacity-25 select-none"
          priority={false}
        />
        {/* Deep dark green gradient overlay to seamlessly integrate with IGNIS theme */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071311] via-[#071311]/70 to-[#071311]/80" />
        <div className="absolute inset-0 bg-[rgba(10,24,23,0.35)] mix-blend-multiply" />
      </div>

      {/* Background ambient lighting */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 30%, rgba(232,193,90,0.06) 0%, transparent 60%),
            radial-gradient(ellipse at 20% 70%, rgba(30,140,104,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 65%, rgba(92,242,176,0.06) 0%, transparent 50%)
          `,
        }}
      />

      {/* SVG Architecture Canvas */}
      <div className="relative z-10 w-full h-[calc(100%-32px)]">
        <svg
          viewBox="0 0 400 200"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            {/* Glow Filters */}
            <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Subtle Circuit Grid Pattern */}
            <pattern id="arch-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(92,242,176,0.025)" strokeWidth="0.5" />
              <circle cx="20" cy="20" r="0.5" fill="rgba(92,242,176,0.08)" />
            </pattern>
          </defs>

          {/* Grid Background */}
          <rect width="400" height="200" fill="url(#arch-grid)" />

          {/* Center Radar / Concentric Rings */}
          <g opacity="0.18">
            <circle cx="200" cy="110" r="45" fill="none" stroke="#5CF2B0" strokeWidth="0.5" strokeDasharray="3 4" />
            <circle cx="200" cy="110" r="85" fill="none" stroke="#1E8C68" strokeWidth="0.5" strokeDasharray="2 6" />
          </g>

          {/* Connection Lines */}
          <g className="connections">
            {ARCH_CONNECTIONS.map((conn, idx) => {
              const from = getNodePos(conn.from);
              const to = getNodePos(conn.to);
              const isRelevant = hoveredNode === conn.from || hoveredNode === conn.to;
              const activeColor = isRelevant
                ? (hoveredNode === conn.from ? from.color : to.color)
                : "rgba(92,242,176,0.18)";

              // Quadratic curve midpoint with slight dynamic arch
              const midX = (from.posX + to.posX) / 2;
              const midY = (from.posY + to.posY) / 2 - 4;
              const pathD = `M ${from.posX} ${from.posY} Q ${midX} ${midY} ${to.posX} ${to.posY}`;

              // Traveling particle on active path
              const progress = prefersReducedMotion
                ? 0.5
                : ((time * 0.4 + idx * 0.17) % 1);
              // Approximate point along bezier curve
              const t = progress;
              const pX = (1 - t) * (1 - t) * from.posX + 2 * (1 - t) * t * midX + t * t * to.posX;
              const pY = (1 - t) * (1 - t) * from.posY + 2 * (1 - t) * t * midY + t * t * to.posY;

              return (
                <g key={`conn-${idx}`}>
                  {/* Base Wire */}
                  <path
                    d={pathD}
                    stroke={activeColor}
                    strokeWidth={isRelevant ? "1.2" : "0.75"}
                    fill="none"
                    strokeOpacity={isRelevant ? 0.9 : 0.45}
                    style={{
                      transition: "stroke 0.3s ease, stroke-width 0.3s ease, stroke-opacity 0.3s ease",
                    }}
                  />

                  {/* Traveling Pulse Particle */}
                  {!prefersReducedMotion && (
                    <circle
                      cx={pX}
                      cy={pY}
                      r={isRelevant ? 2.2 : 1.5}
                      fill={isRelevant ? "#5CF2B0" : "#E8C15A"}
                      opacity={isRelevant ? 0.95 : 0.65}
                      style={{ filter: "url(#soft-glow)" }}
                    />
                  )}
                </g>
              );
            })}
          </g>

          {/* Interactive Topology Nodes */}
          <g className="nodes">
            {nodePositions.map((node) => {
              const isHovered = hoveredNode === node.id;
              const pulseCycle = prefersReducedMotion ? 1 : 1 + Math.sin(time * 2 + node.delay * 3) * 0.08;

              return (
                <g
                  key={node.id}
                  className="cursor-pointer select-none"
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  style={{
                    transformOrigin: `${node.posX}px ${node.posY}px`,
                    transition: "transform 0.25s ease-out",
                    transform: isHovered ? "scale(1.12)" : `scale(${pulseCycle})`,
                  }}
                >
                  {/* Outer Orbital Pulse */}
                  <circle
                    cx={node.posX}
                    cy={node.posY}
                    r={isHovered ? 17 : 13}
                    fill={`rgba(${node.accentRgb}, ${isHovered ? "0.15" : "0.04"})`}
                    stroke={node.color}
                    strokeWidth={isHovered ? "1" : "0.6"}
                    strokeOpacity={isHovered ? 0.8 : 0.3}
                    strokeDasharray={isHovered ? "none" : "2 3"}
                    style={{
                      transition: "all 0.3s ease",
                    }}
                  />

                  {/* Node Glass Body */}
                  <circle
                    cx={node.posX}
                    cy={node.posY}
                    r={isHovered ? 8.5 : 7}
                    fill="#0A1817"
                    stroke={node.color}
                    strokeWidth={isHovered ? "1.8" : "1.2"}
                    style={{
                      filter: isHovered ? "url(#soft-glow)" : undefined,
                      transition: "all 0.3s ease",
                    }}
                  />

                  {/* Glowing Core Dot */}
                  <circle
                    cx={node.posX}
                    cy={node.posY}
                    r={isHovered ? 3.5 : 2.5}
                    fill={node.color}
                    opacity={isHovered ? 1 : 0.85}
                  />

                  {/* Monospaced Crisp Label */}
                  <text
                    x={node.posX}
                    y={node.id === "ai" ? node.posY - 12 : node.posY + 16}
                    textAnchor="middle"
                    fill={isHovered ? "#FFFFFF" : "#DCE9E2"}
                    fontSize="7"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight={isHovered ? "600" : "500"}
                    letterSpacing="0.08em"
                    opacity={isHovered ? 1 : 0.85}
                    className="pointer-events-none transition-all duration-300"
                  >
                    {node.label}
                  </text>

                  {/* Sub-label */}
                  <text
                    x={node.posX}
                    y={node.id === "ai" ? node.posY - 4 : node.posY + 23}
                    textAnchor="middle"
                    fill="#7A9A91"
                    fontSize="5"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    letterSpacing="0.04em"
                    opacity={isHovered ? 0.95 : 0.5}
                    className="pointer-events-none transition-all duration-300"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Bottom Accent Status Bar */}
      <div className="absolute bottom-1 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
        <span className="font-mono text-[8px] text-[#7A9A91]/60 tracking-wider">
          {hoveredNode
            ? `ACTIVE // ${ARCH_NODES.find((n) => n.id === hoveredNode)?.sublabel.toUpperCase()}`
            : "ARCHITECTURE // UNIFIED RUNTIME"}
        </span>
        <span className="font-mono text-[8px] text-[#5CF2B0]/60 tracking-wider">
          STATUS: OPTIMAL
        </span>
      </div>
    </div>
  );
}