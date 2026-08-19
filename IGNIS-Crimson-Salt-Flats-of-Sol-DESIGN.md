---
version: "alpha"
name: "IGNIS — Crimson Salt Flats of Sol"
description: "Ignis Crimson Feature Section is designed for highlighting product capabilities and value points. Key features include reusable structure, responsive behavior, and production-ready presentation. It is suitable for component libraries and responsive product interfaces."
colors:
  primary: "#1E8C68"
  secondary: "#5CF2B0"
  tertiary: "#E8C15A"
  neutral: "#DCE9E2"
  background: "#1E8C68"
  surface: "#5CF2B0"
  text-primary: "#DCE9E2"
  text-secondary: "#7A9A91"
  border: "#5CF2B0"
  accent: "#1E8C68"
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: "72px"
    fontWeight: 300
    lineHeight: "72px"
    letterSpacing: "-0.022em"
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: "15px"
    letterSpacing: "0.22em"
    textTransform: "uppercase"
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "16.5px"
    letterSpacing: "1.98px"
    textTransform: "uppercase"
rounded:
  md: "2px"
spacing:
  base: "6px"
  sm: "6px"
  md: "10px"
  lg: "10.08px"
  xl: "12px"
  gap: "2px"
  card-padding: "9px"
  section-padding: "48px"
components:
  button-primary:
    backgroundColor: "#0A1817"
    textColor: "{colors.neutral}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "16px"
---

## Overview

- **Composition cues:**
  - Layout: Grid
  - Content Width: Full Bleed
  - Framing: Glassy
  - Grid: Strong

## Colors

The color system uses light mode with #1E8C68 as the main accent and #DCE9E2 as the neutral foundation.

- **Primary (#1E8C68):** Main accent and emphasis color.
- **Secondary (#5CF2B0):** Supporting accent for secondary emphasis.
- **Tertiary (#E8C15A):** Reserved accent for supporting contrast moments.
- **Neutral (#DCE9E2):** Neutral foundation for backgrounds, surfaces, and supporting chrome.

- **Usage:** Background: #1E8C68; Surface: #5CF2B0; Text Primary: #DCE9E2; Text Secondary: #7A9A91; Border: #5CF2B0; Accent: #1E8C68

## Typography

Typography pairs Fraunces for display hierarchy with Instrument Sans for supporting content and interface copy.

- **Display (`display-lg`):** Fraunces, 72px, weight 300, line-height 72px, letter-spacing -0.022em.
- **Body (`body-md`):** Instrument Sans, 10px, weight 400, line-height 15px, letter-spacing 0.22em, uppercase.
- **Labels (`label-md`):** Instrument Sans, 11px, weight 400, line-height 16.5px, letter-spacing 1.98px, uppercase.

## Layout

Layout follows a grid composition with reusable spacing tokens. Preserve the grid, full bleed structural frame before changing ornament or component styling. Use 6px as the base rhythm and let larger gaps step up from that cadence instead of introducing unrelated spacing values.

Treat the page as a grid / full bleed composition, and keep that framing stable when adding or remixing sections.

- **Layout type:** Grid
- **Content width:** Full Bleed
- **Base unit:** 6px
- **Scale:** 6px, 10px, 10.08px, 12px, 16px, 24px, 28px, 32px
- **Section padding:** 48px
- **Card padding:** 9px, 48px
- **Gaps:** 2px, 8px, 10px, 12px

## Elevation & Depth

Depth is communicated through glass, border contrast, and reusable shadow or blur treatments. Keep those recipes consistent across hero panels, cards, and controls so the page reads as one material system.

Surfaces should read as glass first, with borders, shadows, and blur only reinforcing that material choice.

- **Surface style:** Glass
- **Borders:** 0.8px #5CF2B0; 0.8px #16302C
- **Shadows:** rgb(255, 255, 255) 0px 0px 0px 0px, rgba(92, 242, 176, 0.15) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px; rgba(92, 242, 176, 0.55) 0px 0px 12px 3px
- **Blur:** 12px, 4px

### Techniques
- **Gradient border shell:** Use a thin gradient border shell around the main card. Wrap the surface in an outer shell with 0px padding and a 0px radius. Drive the shell with radial-gradient(120% 105% at 13% 80%, rgba(5, 13, 12, 0.96) 0%, rgba(5, 13, 12, 0.78) 36%, rgba(5, 13, 12, 0.4) 60%, rgba(0, 0, 0, 0) 86%), linear-gradient(rgba(5, 13, 12, 0.82) 0%, rgba(5, 13, 12, 0.3) 10%, rgba(0, 0, 0, 0) 18%) so the edge reads like premium depth instead of a flat stroke. Keep the actual stroke understated so the gradient shell remains the hero edge treatment. Inset the real content surface inside the wrapper with a slightly smaller radius so the gradient only appears as a hairline frame.

## Shapes

Shapes rely on a tight radius system anchored by 1px and scaled across cards, buttons, and supporting surfaces. Icon geometry should stay compatible with that soft-to-controlled silhouette.

Use the radius family intentionally: larger surfaces can open up, but controls and badges should stay within the same rounded DNA instead of inventing sharper or pill-only exceptions.

- **Corner radii:** 1px, 2px, 9999px
- **Icon treatment:** Linear
- **Icon sets:** Solar

## Components

Anchor interactions to the detected button styles.

### Buttons
- **Primary:** background #0A1817, text #DCE9E2, radius 2px, padding 16px, border 0.8px solid rgb(22, 48, 44).

### Iconography
- **Treatment:** Linear.
- **Sets:** Solar.

## Do's and Don'ts

Use these constraints to keep future generations aligned with the current system instead of drifting into adjacent styles.

### Do
- Do use the primary palette as the main accent for emphasis and action states.
- Do keep spacing aligned to the detected 6px rhythm.
- Do reuse the Glass surface treatment consistently across cards and controls.
- Do keep corner radii within the detected 1px, 2px, 9999px family.

### Don't
- Don't introduce extra accent colors outside the core palette roles unless the page needs a new semantic state.
- Don't mix unrelated shadow or blur recipes that break the current depth system.
- Don't exceed the detected moderate motion intensity without a deliberate reason.

## Motion

Motion feels controlled and interface-led across text, layout, and section transitions. Timing clusters around 90ms and 300ms. Easing favors ease and 0.2. Hover behavior focuses on stroke changes.

**Motion Level:** moderate

**Durations:** 90ms, 300ms, 2600ms, 500ms, 58000ms, 850ms

**Easings:** ease, 0.2, 1), cubic-bezier(0.4, 0, ease-in-out

**Hover Patterns:** stroke

## WebGL

Reconstruct the graphics as a full-bleed background field using dpr clamp, custom shaders. The effect should read as technical, meditative, and atmospheric: dot-matrix particle field with emerald monochrome and sparse spacing. Build it from dot particles + soft depth fade so the effect reads clearly. Animate it as slow breathing pulse. Interaction can react to the pointer, but only as a subtle drift. Preserve reduced motion + dom fallback.

**Id:** webgl

**Label:** WebGL

**Stack:** WebGL

**Insights:**
  - **Scene:**
    - **Value:** Full-bleed background field
  - **Effect:**
    - **Value:** Dot-matrix particle field
  - **Primitives:**
    - **Value:** Dot particles + soft depth fade
  - **Motion:**
    - **Value:** Slow breathing pulse
  - **Interaction:**
    - **Value:** Pointer-reactive drift
  - **Render:**
    - **Value:** DPR clamp, custom shaders

**Techniques:** Dot matrix, Breathing pulse, Pointer parallax, Shader gradients, Noise fields

**Code Evidence:**
  - **HTML reference:**
    - **Language:** html
    - **Snippet:**
      ```html
      <!-- Auto-tracking bioluminescence detector -->
      <canvas id="track" class="absolute inset-0 w-full h-full block pointer-events-none" style="z-index:2;"></canvas>

      <!-- Legibility scrims -->
      ```
  - **JS reference:**
    - **Language:** js
    - **Snippet:**
      ```
      const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

        const FRAG = `
        precision highp float;
        uniform vec2  uRes;
        uniform float uT;
      …
      …
      ```
