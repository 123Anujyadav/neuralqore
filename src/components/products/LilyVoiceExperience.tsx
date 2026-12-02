"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Volume2, Languages, History, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MICRO, PANEL_ENTER, PANEL_EXIT } from "@/components/motion/tokens";
import { useHydrationSafeReducedMotion } from "@/components/motion/useHydrationSafeReducedMotion";

type VoiceState = "idle" | "listening" | "processing" | "responding";
type LanguageMode = "en" | "hi";

interface PromptScenario {
  id: string;
  label: string;
  userPrompt: Record<LanguageMode, string>;
  lilyReply: Record<LanguageMode, string>;
}

const SCENARIOS: PromptScenario[] = [
  {
    id: "schedule",
    label: "Daily Schedule Concept",
    userPrompt: {
      en: "What client enquiries need my follow-up today?",
      hi: "आज किन ग्राहक पूछताछ पर फ़ॉलो-अप करना है?",
    },
    lilyReply: {
      en: "Conceptual preview: Shows structured priority reminders and routes unanswered enquiries to your team queue.",
      hi: "संकल्पना झलक: प्राथमिकता अनुस्मारक दिखाता है और लंबित पूछताछ को आपकी टीम कतार में भेजता है।",
    },
  },
  {
    id: "support",
    label: "Customer Support Concept",
    userPrompt: {
      en: "Explain our service hours and consultation process.",
      hi: "हमारी सेवा समय और परामर्श प्रक्रिया समझाएं।",
    },
    lilyReply: {
      en: "Conceptual preview: Responds naturally to routine enquiries and offers seamless handover to a human specialist.",
      hi: "संकल्पना झलक: सामान्य प्रश्नों का सहज उत्तर देता है और आवश्यकता होने पर टीम सदस्य से जोड़ता है।",
    },
  },
  {
    id: "workflow",
    label: "Workflow Routing Concept",
    userPrompt: {
      en: "Log this request into our CRM workflow.",
      hi: "इस अनुरोध को हमारे CRM वर्कफ़्लो में जोड़ें।",
    },
    lilyReply: {
      en: "Conceptual preview: Formats spoken intent into structured fields ready for connected CRM & notification pipelines.",
      hi: "संकल्पना झलक: बोले गए विवरण को संरचित फ़ील्ड में बदलकर CRM वर्कफ़्लो से जोड़ने का मॉडल।",
    },
  },
];

const BAR_HEIGHTS = [22, 40, 66, 48, 84, 58, 92, 70, 44, 80, 62, 36, 68, 46, 28];

export default function LilyVoiceExperience() {
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [language, setLanguage] = useState<LanguageMode>("en");
  const [selectedScenario, setSelectedScenario] = useState<PromptScenario>(SCENARIOS[0]);
  const [tick, setTick] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const prefersReduced = useHydrationSafeReducedMotion();

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced || voiceState === "idle") return;
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 140);
    return () => clearInterval(interval);
  }, [voiceState, prefersReduced]);

  function runSimulation(scenario: PromptScenario = selectedScenario) {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setSelectedScenario(scenario);
    setVoiceState("listening");
    timersRef.current.push(
      setTimeout(() => setVoiceState("processing"), 900),
      setTimeout(() => setVoiceState("responding"), 1750),
      setTimeout(() => setVoiceState("idle"), 4800)
    );
  }

  return (
    <div className="space-y-6">
      {/* Transparent Mockup Disclaimer Bar */}
      <div className="rounded-xl bg-[#0B2239]/80 border border-[rgba(198,167,106,0.3)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#C6A76A]">
          Simulated Interface Concept — No Live Voice Backend Connected
        </span>
        <span className="text-[12.5px] text-[#B8C5D0]">
          Visual demonstration of planned Lily AI conversational interaction
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Calm Editorial Voice Studio + Spectrum */}
        <div className="lg:col-span-7 nq-luxury-card rounded-2xl p-6 md:p-8 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="text-[12px] uppercase tracking-[0.16em] text-[#C6A76A] font-medium">
              Preview State: {voiceState}
            </span>

            {/* Language Selector Mockup */}
            <div className="inline-flex items-center gap-1 rounded-full bg-[#061322] p-1 border border-[rgba(184,197,208,0.18)]">
              <Languages className="w-3.5 h-3.5 text-[#22C7D6] ml-2 mr-1" />
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-[11.5px] transition-colors ${
                  language === "en" ? "bg-[#0E849A] text-white" : "text-[#B8C5D0] hover:text-white"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`px-3 py-1 rounded-full text-[11.5px] transition-colors ${
                  language === "hi" ? "bg-[#0E849A] text-white" : "text-[#B8C5D0] hover:text-white"
                }`}
              >
                Hindi (Concept)
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#061322]/90 border border-[rgba(184,197,208,0.14)] p-8 md:p-10 flex flex-col items-center text-center my-2">
            <button
              type="button"
              onClick={() => runSimulation(selectedScenario)}
              aria-label="Simulate Lily AI voice interaction"
              className={`w-20 h-20 rounded-full flex items-center justify-center border transition-all duration-300 mb-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C7D6] ${
                voiceState === "idle"
                  ? "bg-[#0B2239] border-[#22C7D6]/45 text-[#22C7D6] hover:bg-[#0E849A] hover:text-white"
                  : "bg-[#0E849A] border-[#C6A76A] text-white"
              }`}
            >
              <Mic className="w-7 h-7" />
            </button>

            {/* Acoustic Waveform Bars (animated strictly while simulation runs) */}
            <div className="h-14 flex items-center justify-center gap-1.5 mb-6" aria-hidden="true">
              {BAR_HEIGHTS.map((base, i) => {
                const activeMultiplier =
                  voiceState === "idle"
                    ? 0.22
                    : voiceState === "processing"
                    ? 0.52 + 0.1 * Math.sin((tick + i) * 0.4)
                    : 0.45 + 0.55 * Math.abs(Math.sin((tick + i) * 0.65));
                const height = Math.max(10, Math.round(base * activeMultiplier));
                return (
                  <span
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-[#0E849A] to-[#22C7D6] transition-all duration-150"
                    style={{ height: `${height}%`, opacity: voiceState === "idle" ? 0.35 : 0.92 }}
                  />
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={voiceState}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={MICRO}
                className="text-[14px] text-[#B8C5D0] max-w-[440px]"
              >
                {voiceState === "idle" &&
                  "Select the microphone or choose a prompt below to preview Lily AI's simulated voice interaction cycle."}
                {voiceState === "listening" && "Listening state preview — capturing spoken intent..."}
                {voiceState === "processing" && "Processing state preview — structuring conversational context..."}
                {voiceState === "responding" && "Responding state preview — presenting structured voice reply..."}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="pt-4">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#C6A76A] mb-2.5">
              Sample Voice Prompt Scenarios
            </div>
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => runSimulation(sc)}
                  className={`text-[12.5px] px-4 py-2 rounded-lg border transition-colors ${
                    selectedScenario.id === sc.id
                      ? "bg-[#0E849A]/25 border-[#22C7D6] text-[#E8F0F4]"
                      : "bg-[#061322]/85 border-[rgba(184,197,208,0.16)] text-[#B8C5D0] hover:text-[#22C7D6]"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Conversation + History UI Concept */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="nq-luxury-card rounded-2xl p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(184,197,208,0.12)]">
                <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#C6A76A]">
                  <MessageSquare className="w-3.5 h-3.5 text-[#22C7D6]" />
                  <span>Conversation Preview</span>
                </div>
                <Volume2 className="w-4 h-4 text-[#B8C5D0]" />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${selectedScenario.id}-${language}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: PANEL_ENTER }}
                  exit={{ opacity: 0, y: -4, transition: PANEL_EXIT }}
                  className="space-y-3"
                >
                  <div className="nq-inset rounded-xl bg-[#061322]/90 border border-[rgba(184,197,208,0.14)] p-4">
                    <div className="text-[11px] uppercase tracking-wider text-[#B8C5D0] mb-1">
                      User Input ({language === "en" ? "English" : "Hindi Concept"})
                    </div>
                    <p className="text-[14px] text-[#E8F0F4]">
                      &ldquo;{selectedScenario.userPrompt[language]}&rdquo;
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#0E849A]/15 border border-[rgba(34,199,214,0.28)] p-4">
                    <div className="text-[11px] uppercase tracking-wider text-[#22C7D6] mb-1">
                      Lily AI Concept Response
                    </div>
                    <p className="text-[14px] text-[#E8F0F4]/92 leading-relaxed">
                      {selectedScenario.lilyReply[language]}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="nq-luxury-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#C6A76A] mb-3.5">
              <History className="w-3.5 h-3.5 text-[#22C7D6]" />
              <span>Interaction Log Concept</span>
            </div>
            <div className="space-y-2">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => runSimulation(sc)}
                  className="w-full text-left rounded-lg bg-[#061322]/85 border border-[rgba(184,197,208,0.14)] hover:border-[#22C7D6]/45 px-3.5 py-2.5 flex items-center justify-between transition-colors"
                >
                  <span className="text-[13px] text-[#E8F0F4] truncate pr-3">
                    {sc.userPrompt[language]}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#C6A76A] shrink-0">Preview</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
