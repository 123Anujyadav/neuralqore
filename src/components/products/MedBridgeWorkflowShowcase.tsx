"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarClock,
  FileText,
  ClipboardList,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { PANEL_ENTER, PANEL_EXIT } from "@/components/motion/tokens";

const DASHBOARD_TABS = [
  {
    id: "overview",
    label: "Healthcare Overview",
    icon: LayoutDashboard,
    badge: "Concept Mockup",
    summary:
      "Unified operational command centre bringing front-desk intake, active schedules, and care coordination into one structured view.",
    modules: [
      "Daily clinic & department status overview",
      "Staff shift & room availability layout",
      "Pending task & follow-up alerts",
    ],
  },
  {
    id: "patients",
    label: "Patient Management",
    icon: Users,
    badge: "Planned Capability",
    summary:
      "Organised digital patient profiles and visit histories designed to replace scattered paper registers.",
    modules: [
      "Patient registration & contact directory",
      "Visit timeline & care notes structure",
      "Quick search across records",
    ],
  },
  {
    id: "appointments",
    label: "Appointment Management",
    icon: CalendarClock,
    badge: "Planned Capability",
    summary:
      "Streamlined appointment booking, rescheduling, and arrival queue tracking across doctors and departments.",
    modules: [
      "Doctor & slot schedule grid",
      "Check-in & waiting queue flow",
      "Follow-up reminder hooks",
    ],
  },
  {
    id: "records",
    label: "Medical Records",
    icon: FileText,
    badge: "Pending Verification",
    summary:
      "Structured consultation summaries and document indexing concept — exact clinical formats and compliance posture pending final verification.",
    modules: [
      "Consultation & prescription summary view",
      "Lab & attachment organisation concept",
      "Role-scoped access structure",
    ],
  },
  {
    id: "admin",
    label: "Administrative Workflows",
    icon: ClipboardList,
    badge: "Concept Mockup",
    summary:
      "Coordinated billing, pharmacy, and back-office administration built around everyday clinic and hospital operations.",
    modules: [
      "Billing & invoice coordination",
      "Pharmacy & stock workflow concept",
      "Staff permission & task assignment",
    ],
  },
  {
    id: "analytics",
    label: "Analytics Dashboard",
    icon: BarChart3,
    badge: "Concept Mockup",
    summary:
      "Clear operational summaries and department reporting views without manual spreadsheet consolidation.",
    modules: [
      "Daily appointment & visit summaries",
      "Department workload views",
      "Structured management reports",
    ],
  },
];

const WORKFLOW_STAGES = [
  {
    num: "01",
    title: "Patient",
    desc: "Digital registration, appointment request, or walk-in check-in.",
  },
  {
    num: "02",
    title: "Healthcare Workflow",
    desc: "Coordinated routing across consultation, records, pharmacy, and billing.",
  },
  {
    num: "03",
    title: "Management Interface",
    desc: "Unified staff workspace keeping clinicians and administration aligned.",
  },
  {
    num: "04",
    title: "Reports",
    desc: "Clear daily operational summaries and structured institutional visibility.",
  },
];

export default function MedBridgeWorkflowShowcase() {
  const [activeTabId, setActiveTabId] = useState(DASHBOARD_TABS[0].id);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeTab = DASHBOARD_TABS.find((t) => t.id === activeTabId) || DASHBOARD_TABS[0];

  return (
    <div className="space-y-12">
      {/* Conceptual Interface Disclaimer */}
      <div className="space-y-5">
        <div className="rounded-xl bg-[#0B2239]/80 border border-[rgba(198,167,106,0.3)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#C6A76A]">
            Conceptual Interface Scope — Planned &amp; Pending Verification
          </span>
          <span className="text-[12.5px] text-[#B8C5D0]">
            Illustrative workflow architecture; no live clinical integrations claimed
          </span>
        </div>

        <div className="nq-luxury-card rounded-2xl p-6 md:p-8">
          {/* Clean Module Tabs */}
          <div className="flex flex-wrap gap-2 pb-6 mb-7 border-b border-[rgba(184,197,208,0.14)]">
            {DASHBOARD_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[12.5px] transition-all ${
                    isSelected
                      ? "bg-[#0E849A] text-white"
                      : "bg-[#061322]/85 text-[#B8C5D0] border border-[rgba(184,197,208,0.16)] hover:text-[#22C7D6]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6, transition: PANEL_EXIT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block text-[11px] uppercase tracking-[0.16em] text-[#C6A76A]">
                  {activeTab.badge}
                </span>
                <h3 className="text-[26px] md:text-[32px] font-display font-light text-[#E8F0F4]">
                  {activeTab.label}
                </h3>
                <p className="text-[15px] text-[#B8C5D0] leading-relaxed">
                  {activeTab.summary}
                </p>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#B8C5D0] mb-2">
                  Planned Functional Modules
                </div>
                {activeTab.modules.map((mod) => (
                  <div
                    key={mod}
                    className="rounded-xl bg-[#061322]/85 border border-[rgba(184,197,208,0.14)] px-5 py-4 flex items-center gap-3 text-[14px] text-[#E8F0F4]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#22C7D6] shrink-0" />
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Connected Care Sequence */}
      <div className="space-y-6">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A76A] block mb-2">
            Healthcare Workflow Visualization
          </span>
          <h3 className="text-[24px] md:text-[30px] font-display font-light text-[#E8F0F4]">
            Patient → Healthcare Workflow → Management Interface → Reports
          </h3>
        </div>

        <div data-reveal-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STAGES.map((stage, i) => {
            const isActive = i === activeStage;
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => setActiveStage(i)}
                className={`text-left rounded-2xl p-6 border transition-colors ${
                  isActive
                    ? "nq-luxury-card border-[#22C7D6]"
                    : "bg-[#061322]/75 border-[rgba(184,197,208,0.16)] hover:border-[#22C7D6]/45"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A76A] font-medium">
                    Stage {stage.num}
                  </span>
                  {i < WORKFLOW_STAGES.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-[#22C7D6]/60" />
                  )}
                </div>
                <div className="text-[19px] font-display font-light text-[#E8F0F4] mb-2">
                  {stage.title}
                </div>
                <p className="text-[13.5px] text-[#B8C5D0] leading-relaxed">{stage.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
