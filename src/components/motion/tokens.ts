/**
 * Shared Motion (motion/react) timing tokens — mirror the CSS custom properties
 * in globals.css (--nq-ease, --nq-ease-expo) so JS- and CSS-driven motion feel
 * identical across the site.
 */
export const NQ_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const NQ_EASE_EXPO: [number, number, number, number] = [0.19, 1, 0.22, 1];
export const NQ_EASE_IN: [number, number, number, number] = [0.4, 0, 1, 1];

/** Tab/explorer panel swap: outgoing content leaves quickly, incoming settles gently. */
export const PANEL_ENTER = { duration: 0.45, ease: NQ_EASE_EXPO };
export const PANEL_EXIT = { duration: 0.16, ease: NQ_EASE_IN };

/** Micro state changes (status labels, small text swaps). */
export const MICRO = { duration: 0.22, ease: NQ_EASE };
