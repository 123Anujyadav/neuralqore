"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/utils/animations";
import { useReducedMotion } from "motion/react";

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

const row1: TechItem[] = [
  {
    name: "Python",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.006 2.752h5.803v.826H3.88S0 5.79 0 11.908c0 6.12 3.395 5.912 3.395 5.912h2.025v-2.836s-.11-3.394 3.336-3.394h5.733v-.867h.008s3.473.18 3.473-5.83C18.04 0 11.914 0 11.914 0zM8.71 1.83a1.01 1.01 0 1 1 0 2.02 1.01 1.01 0 0 1 0-2.02zm3.376 22.17c6.094 0 5.714-2.656 5.714-2.656l-.006-2.752H11.99v-.826h8.13s3.88.444 3.88-5.674c0-6.12-3.396-5.912-3.396-5.912h-2.025v2.836s.11 3.394-3.336 3.394H9.51v.867h-.008s-3.473-.18-3.473 5.83c0 4.885 6.06 4.893 6.06 4.893zm3.204-1.83a1.01 1.01 0 1 1 0-2.02 1.01 1.01 0 0 1 0 2.02z" />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="12" rx="10" ry="4.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21A1.5 1.5 0 0 1 24 1.5v21a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 22.5v-21A1.5 1.5 0 0 1 1.5 0zm10.77 14.58h-2.88V20H6.7V14.58H3.82v-2.43h8.45v2.43zm9.64 1.83c0 2.45-1.78 3.7-4.52 3.7-1.32 0-2.46-.22-3.32-.62v-2.58c.84.45 1.86.74 2.87.74 1.34 0 2.04-.54 2.04-1.36 0-.82-.6-1.28-1.98-1.82-2.18-.84-3.38-1.78-3.38-3.64 0-2.28 1.76-3.62 4.34-3.62 1.2 0 2.18.2 2.94.52l-.66 2.44c-.66-.3-1.48-.5-2.28-.5-1.16 0-1.78.5-1.78 1.24 0 .74.6 1.16 1.94 1.7 2.38.94 3.79 1.88 3.79 3.8z" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.66 17.82l-6.86-9.14h-1.6v6.92H7.4v-9.2h2.2l7.06 9.42c-.32.34-.66.66-1 .96v.04zm-.46-3.62h1.8v-5.58h-1.8v5.58z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l9.5 5.5v11L12 24 2.5 18.5v-11L12 2zm0 2.3L4.5 8.7v8.6L12 21.7l7.5-4.4V8.7L12 4.3zm-1 4.7h2v6h-2V9z" />
      </svg>
    ),
  },
  {
    name: "AI / ML",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
      </svg>
    ),
  },
  {
    name: "PyTorch",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48z" />
        <circle cx="16" cy="7" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "OpenAI / LLM",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m-9-9h18M5.636 5.636l12.728 12.728M18.364 5.636 5.636 18.364" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.09 4.364l-1.636 7.091h4.909L8.727 19.636l1.637-7.091H5.455L13.09 4.364z" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm17.5 17.5c1.4 0 2.2-.7 2.2-1.9 0-1.3-.9-1.8-2.2-2.3l-.7-.3c-1.2-.5-1.7-.9-1.7-1.6 0-.8.6-1.3 1.6-1.3 1 0 1.6.4 1.9 1.1l1.5-.9c-.5-1.1-1.7-1.8-3.4-1.8-2 0-3.3 1.2-3.3 2.9 0 1.4.8 2.1 2.2 2.6l.7.3c1.3.5 1.9.9 1.9 1.7 0 .9-.7 1.4-1.8 1.4-1.3 0-2-.7-2.3-1.6l-1.6.9c.5 1.5 1.8 2.4 3.7 2.4zm-7.6 0c.9 0 1.6-.3 2.1-.8.2-.2.3-.5.3-.8V9.5h-1.8v6.2c0 .5-.3.8-.8.8s-.8-.3-.8-.8v-2.4H7.2v2.4c0 1.2 1.1 1.8 2.7 1.8z" />
      </svg>
    ),
  },
  {
    name: "Java",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3" />
      </svg>
    ),
  },
];

const row2: TechItem[] = [
  {
    name: "PostgreSQL",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
  },
  {
    name: "AWS",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.9 14.5c0-.6.4-1 1-1h1.7c.6 0 1 .4 1 1v.7c0 .6-.4 1-1 1h-1.7c-.6 0-1-.4-1-1v-.7zm-7.7 0c0-.6.4-1 1-1h1.7c.6 0 1 .4 1 1v.7c0 .6-.4 1-1 1H7.2c-.6 0-1-.4-1-1v-.7zm16.4 2.8c-.3-.2-.7-.1-.9.1-2.4 2.7-5.9 4.3-9.7 4.3-4.4 0-8.3-2.1-10.7-5.3-.2-.3-.6-.4-.9-.2-.3.2-.4.6-.2.9 2.7 3.6 7 5.9 11.8 5.9 4.2 0 8.1-1.7 10.8-4.7.2-.3.1-.8-.2-1z" />
      </svg>
    ),
  },
  {
    name: "Docker",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.9 4.5h2.2v2.2h-2.2V4.5zm-3 0h2.2v2.2h-2.2V4.5zm-3 0h2.2v2.2H7.9V4.5zm6 3h2.2v2.2h-2.2V7.5zm-3 0h2.2v2.2h-2.2V7.5zm-3 0h2.2v2.2H7.9V7.5zm-3 0h2.2v2.2H4.9V7.5zm18.3 3.6c-.4-.3-1.4-.4-2.1.2-.4-.7-1.1-1.2-1.9-1.2h-.5c-.2-.6-.6-1.1-1.1-1.4L18 8.4h-2.9v4.5H2c-.4 0-.8.3-.9.7C.3 16.8 2.6 21 8.5 21c6.5 0 10.9-4.2 12.3-7.8.6-.2 1.3-.6 1.7-1.1.5-.6.8-1.5.3-2z" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.996 0A77.838 77.838 0 0 0 9.8 8.016c-1.32 4.888-.364 8.76 2.196 11.984.428-1.892.42-3.8-.02-5.748-.008-.036-.016-.072-.024-.108-.344-1.516-.76-3.036-.76-4.596 0-3.324 2.808-6.196 2.808-6.196s-2.004 4.088-.804 7.64c.248.736.576 1.444.896 2.164.812 1.832 1.488 3.864 1.088 5.864 2.56-3.224 3.516-7.096 2.196-11.984A77.838 77.838 0 0 0 11.996 0zM12 24s-1.824-2.028-1.824-3.696h3.648C13.824 21.972 12 24 12 24z" />
      </svg>
    ),
  },
  {
    name: "Cloud",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
      </svg>
    ),
  },
  {
    name: "DevOps",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c-2.5-3-5.5-4.5-8-4.5a4.5 4.5 0 1 0 0 9c2.5 0 5.5-1.5 8-4.5zm0 0c2.5 3 5.5 4.5 8 4.5a4.5 4.5 0 1 0 0-9c-2.5 0-5.5 1.5-8 4.5z" />
      </svg>
    ),
  },
  {
    name: "Android",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 0 0-.1521-.5676.416.416 0 0 0-.5676.1521l-2.0223 3.503C15.5902 8.411 13.8533 8.0805 12 8.0805s-3.5902.3305-5.1367.8692L4.841 5.4467a.4161.4161 0 0 0-.5677-.1521.4157.4157 0 0 0-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
      </svg>
    ),
  },
  {
    name: "iOS",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.54c.64-.78 1.08-1.87.96-2.96-.93.04-2.06.62-2.73 1.4-.59.68-1.1 1.77-.96 2.84 1.04.08 2.1-.5 2.73-1.28z" />
      </svg>
    ),
  },
  {
    name: "SQL / NoSQL",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
  {
    name: "Git / GitHub",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "Django",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.146 0h3.325v16.143c-.886.136-1.634.204-2.247.204-2.825 0-4.323-1.294-4.323-3.744 0-2.315 1.464-3.88 3.245-3.88.545 0 .953.068 1.253.136V0zm0 11.233c-.273-.068-.545-.068-.817-.068-.987 0-1.77.817-1.77 2.11 0 1.226.715 2.043 1.804 2.043.238 0 .51-.034.783-.068v-4.017zM0 8.783h3.3v10.518c-.85.136-1.633.204-2.246.204C.272 19.505 0 18.995 0 17.6V8.783zm.136-5.412C.136 2.076.987 1.226 2.076 1.226s1.94.85 1.94 2.145c0 1.225-.851 2.076-1.94 2.076S.136 4.596.136 3.37z" />
      </svg>
    ),
  },
];

export default function Technology() {
  const headerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useScrollReveal(headerRef, { y: 25, duration: 0.8, start: "top 85%" });

  // Duplicate for seamless 0% -> -50% loop
  const marqueeRow1 = [...row1, ...row1];
  const marqueeRow2 = [...row2, ...row2];

  return (
    <section
      id="technology"
      className="relative bg-[#06060a] border-y border-[rgba(92,242,176,0.08)] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 45% at 50% 30%, rgba(30,140,104,0.05) 0%, transparent 65%),
            radial-gradient(ellipse 50% 35% at 80% 70%, rgba(92,242,176,0.03) 0%, transparent 60%)
          `,
        }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 pt-8 md:pt-12 lg:pt-14 pb-20 md:pb-28 lg:pb-32 relative z-10">
        {/* Header with clean vertical alignment */}
        <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-10 md:mb-14">
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-[#5CF2B0]/80 uppercase mb-3 md:mb-4 block">
            Technology
          </span>
          <h2 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-display font-light leading-[0.94] tracking-[-0.03em] text-[#DCE9E2] mb-4 md:mb-5">
            BUILT WITH <span className="text-[#7A9A91]">MODERN TECHNOLOGY</span>
          </h2>
          <p className="text-[15px] md:text-[17px] text-[#7A9A91] leading-relaxed">
            We design, build, and evaluate with a modern AI and engineering stack — ensuring every feature is fast, reliable, and secure.
          </p>
        </div>

        {/* Continuous Multi-Row Marquee Container */}
        <div className="relative w-full overflow-hidden flex flex-col gap-4 md:gap-5">
          {/* Edge Fade Masks on Left & Right */}
          <div className="absolute inset-y-0 left-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-[#06060a] to-transparent pointer-events-none z-20" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-[#06060a] to-transparent pointer-events-none z-20" />

          {/* Row 1: Leftward Translation */}
          <div className="relative overflow-hidden w-full">
            <div
              className="flex gap-3.5 md:gap-4.5 w-max py-1.5 will-change-transform"
              style={{
                animation: prefersReduced ? "none" : "techMarqueeLeft 42s linear infinite",
              }}
            >
              {marqueeRow1.map((t, i) => (
                <div
                  key={`r1-${t.name}-${i}`}
                  className="group/pill relative flex items-center gap-3 bg-[rgba(10,24,23,0.55)] backdrop-blur-[12px] border border-[rgba(92,242,176,0.12)] hover:border-[rgba(92,242,176,0.38)] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.6),0_0_20px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.85),0_0_25px_-5px_rgba(92,242,176,0.25)] px-5 md:px-6 py-2.5 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] cursor-default select-none shrink-0"
                >
                  {/* Top hairline light accent */}
                  <div className="absolute top-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.4)] to-transparent opacity-0 group-hover/pill:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Icon */}
                  <div className="text-[#5CF2B0]/80 group-hover/pill:text-[#5CF2B0] transition-colors duration-300 shrink-0">
                    {t.icon}
                  </div>

                  {/* Name */}
                  <span className="text-[13.5px] md:text-[14.5px] font-mono tracking-tight text-[#DCE9E2]/90 group-hover/pill:text-[#5CF2B0] transition-colors duration-300">
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward Translation */}
          <div className="relative overflow-hidden w-full">
            <div
              className="flex gap-3.5 md:gap-4.5 w-max py-1.5 will-change-transform"
              style={{
                animation: prefersReduced ? "none" : "techMarqueeRight 46s linear infinite",
              }}
            >
              {marqueeRow2.map((t, i) => (
                <div
                  key={`r2-${t.name}-${i}`}
                  className="group/pill relative flex items-center gap-3 bg-[rgba(10,24,23,0.55)] backdrop-blur-[12px] border border-[rgba(92,242,176,0.12)] hover:border-[rgba(92,242,176,0.38)] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.6),0_0_20px_-8px_rgba(30,140,104,0.1)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.85),0_0_25px_-5px_rgba(92,242,176,0.25)] px-5 md:px-6 py-2.5 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] cursor-default select-none shrink-0"
                >
                  {/* Top hairline light accent */}
                  <div className="absolute top-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.4)] to-transparent opacity-0 group-hover/pill:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Icon */}
                  <div className="text-[#5CF2B0]/80 group-hover/pill:text-[#5CF2B0] transition-colors duration-300 shrink-0">
                    {t.icon}
                  </div>

                  {/* Name */}
                  <span className="text-[13.5px] md:text-[14.5px] font-mono tracking-tight text-[#DCE9E2]/90 group-hover/pill:text-[#5CF2B0] transition-colors duration-300">
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Global CSS Keyframes to guarantee 60fps execution in all environments */}
      <style>{`
        @keyframes techMarqueeLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes techMarqueeRight {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
      `}</style>
    </section>
  );
}
