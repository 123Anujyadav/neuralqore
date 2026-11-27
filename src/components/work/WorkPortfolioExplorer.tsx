"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, RotateCcw, Layers, Filter } from "lucide-react";
import { WORK_PORTFOLIO_ITEMS, type PortfolioStatus } from "@/data/projects";
import { SpotlightSurface } from "@/components/motion/CinematicPrimitives";

const CATEGORY_FILTERS = [
  "All",
  "Internal Products",
  "Healthcare",
  "Hospitality",
  "Food & Delivery",
  "Gaming & Fantasy Sports",
] as const;

const STATUS_FILTERS: ("All" | PortfolioStatus)[] = [
  "All",
  "Internal Product — In Development",
  "Solution Architecture Overview",
];

export default function WorkPortfolioExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | PortfolioStatus>("All");
  const [expandedSlug, setExpandedSlug] = useState<string>(WORK_PORTFOLIO_ITEMS[0].slug);

  const filteredItems = WORK_PORTFOLIO_ITEMS.filter((item) => {
    const matchCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchStatus = selectedStatus === "All" || item.status === selectedStatus;
    return matchCategory && matchStatus;
  });

  const activeStory =
    WORK_PORTFOLIO_ITEMS.find((item) => item.slug === expandedSlug) || WORK_PORTFOLIO_ITEMS[0];

  function resetFilters() {
    setSelectedCategory("All");
    setSelectedStatus("All");
  }

  return (
    <div className="space-y-16">
      {/* Accessible Category & Status Filter Bar */}
      <div data-reveal="" className="nq-luxury-card rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6A76A]">
            <Filter className="w-3.5 h-3.5 text-[#22C7D6]" />
            <span>Filter Portfolio by Category &amp; Status</span>
          </div>
          <span className="font-mono text-[11px] text-[#B8C5D0]">
            Showing {filteredItems.length} of {WORK_PORTFOLIO_ITEMS.length} entries
          </span>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by project category">
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-[11.5px] font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                  active
                    ? "bg-[#0E849A] text-white border border-[#22C7D6]"
                    : "bg-[#061322]/85 text-[#B8C5D0] border border-[rgba(34,199,214,0.18)] hover:text-[#E8F0F4] hover:border-[#22C7D6]/45"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Status Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[rgba(184,197,208,0.12)]" role="group" aria-label="Filter by project status">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B8C5D0] mr-1">
            Status:
          </span>
          {STATUS_FILTERS.map((st) => {
            const active = selectedStatus === st;
            return (
              <button
                key={st}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                  active
                    ? "bg-[#0B2239] text-[#22C7D6] border border-[#22C7D6]"
                    : "bg-[#061322]/70 text-[#B8C5D0] border border-[rgba(34,199,214,0.14)] hover:text-[#E8F0F4]"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Project Cards Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="nq-luxury-card rounded-2xl p-10 md:p-14 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] mb-3">
            No Matching Entries
          </div>
          <h3 className="text-[24px] font-display font-light text-[#E8F0F4] mb-2">
            No projects match this category and status combination
          </h3>
          <p className="text-[14px] text-[#B8C5D0] max-w-[500px] mx-auto mb-6">
            Try resetting your active filters to inspect both NEURALQORE internal products and platform architecture overviews.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="nq-btn-luxury inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.14em] bg-[#0E849A] text-white px-6 py-3 rounded-md hover:bg-[#14A3BA] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div data-reveal-stagger="" className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredItems.map((item) => (
            <SpotlightSurface
              key={item.slug}
              className="group nq-luxury-card nq-lift rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] bg-[#061322] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover opacity-95 group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-[#061322]/35 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#22C7D6] bg-[#061322]/90 px-3 py-1 rounded-full border border-[rgba(34,199,214,0.24)]">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C6A76A] bg-[#061322]/90 px-3 py-1 rounded-full border border-[rgba(198,167,106,0.28)]">
                      {item.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-7">
                  <h2 className="text-[22px] md:text-[26px] font-display font-light text-[#E8F0F4] mb-2.5 group-hover:text-[#22C7D6] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-[14px] text-[#B8C5D0] leading-relaxed mb-5">
                    {item.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {item.verifiedTech.map((t) => (
                      <span
                        key={t}
                        className="text-[10.5px] font-mono text-[#22C7D6] bg-[#061322]/85 border border-[rgba(34,199,214,0.18)] px-2.5 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 md:px-7 pb-6 pt-4 border-t border-[rgba(184,197,208,0.12)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedSlug(item.slug)}
                  className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#B8C5D0] hover:text-[#22C7D6] transition-colors"
                >
                  View Architecture Breakdown ↓
                </button>

                {item.detailsHref ? (
                  <Link
                    href={item.detailsHref}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
                  >
                    <span>Explore {item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    href={item.contactHref}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#22C7D6] hover:text-[#E8F0F4] transition-colors"
                  >
                    <span>Discuss Similar Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </SpotlightSurface>
          ))}
        </div>
      )}

      {/* Featured Project Storytelling / Honest Architecture Overview */}
      <div data-reveal="" className="nq-luxury-card rounded-2xl p-6 md:p-9 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-8 right-8 nq-champagne-rule opacity-60 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[rgba(184,197,208,0.14)]">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6A76A] mb-2">
              <Layers className="w-4 h-4 text-[#22C7D6]" />
              <span>Project Architecture Storytelling</span>
            </div>
            <h3 className="text-[24px] md:text-[30px] font-display font-light text-[#E8F0F4]">
              {activeStory.title} — Problem, Approach &amp; Status
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {WORK_PORTFOLIO_ITEMS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setExpandedSlug(item.slug)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                  expandedSlug === item.slug
                    ? "bg-[#0E849A] text-white"
                    : "bg-[#061322]/85 text-[#B8C5D0] border border-[rgba(34,199,214,0.16)] hover:text-[#E8F0F4]"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Keyed by story: switching re-mounts the grid, which the shared motion
            observer cascades in — a smooth content change with no extra state. */}
        <div
          key={activeStory.slug}
          data-reveal-stagger="55"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(232,240,244,0.08)] p-5">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A76A] mb-2">
              01 · Problem Addressed
            </div>
            <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">
              {activeStory.storytelling.problem}
            </p>
          </div>
          <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(232,240,244,0.08)] p-5">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A76A] mb-2">
              02 · Proposed Solution
            </div>
            <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">
              {activeStory.storytelling.proposedSolution}
            </p>
          </div>
          <div className="nq-inset rounded-xl bg-[#061322]/85 border border-[rgba(232,240,244,0.08)] p-5">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A76A] mb-2">
              03 · Engineering Approach
            </div>
            <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">
              {activeStory.storytelling.engineeringApproach}
            </p>
          </div>
          <div className="nq-inset rounded-xl bg-[#0B2239]/80 border border-[rgba(34,199,214,0.22)] p-5">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#22C7D6] mb-2">
              04 · Current Status
            </div>
            <p className="text-[13.5px] text-[#E8F0F4]/92 leading-relaxed">
              {activeStory.storytelling.currentStatusNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
