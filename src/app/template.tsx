/// <reference types="react/canary" />
import { ViewTransition, type ReactNode } from "react";

/**
 * Route-level crossfade. Next.js App Router navigations run as React
 * transitions, so this <ViewTransition> animates old → new page content via
 * the browser View Transitions API (styles: `.nq-page` in globals.css).
 * Browsers without support simply swap instantly; reduced motion disables it.
 * Adds no DOM element, so page layout is untouched.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="nq-page" exit="nq-page" default="none">
      {children}
    </ViewTransition>
  );
}
