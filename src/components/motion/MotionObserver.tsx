"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal],[data-reveal-stagger]";
const MAX_STAGGER_INDEX = 8;

/**
 * Single, site-wide viewport observer that powers every `data-reveal` /
 * `data-reveal-stagger` element (see the motion system in globals.css).
 *
 * - One IntersectionObserver for the whole document, each element revealed once.
 * - A MutationObserver picks up content mounted later (route changes, filtered
 *   grids, accordions), so pages stay server components and only add attributes.
 * - Does nothing under prefers-reduced-motion: CSS never hides content there.
 * - Renders nothing and holds no React state.
 */
export default function MotionObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealAll = () => {
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        el.setAttribute("data-revealed", "");
      });
    };

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      revealAll();
      root.classList.add("nq-motion-ready");
      return;
    }

    const reveal = (el: HTMLElement) => {
      if (el.hasAttribute("data-reveal-stagger")) {
        const step = Number(el.dataset.revealStagger);
        if (step > 0) el.style.setProperty("--nq-step", `${step}ms`);
        Array.from(el.children).forEach((child, i) => {
          (child as HTMLElement).style.setProperty("--nq-i", String(Math.min(i, MAX_STAGGER_INDEX)));
        });
      }
      el.setAttribute("data-revealed", "");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );

    const observeWithin = (node: ParentNode) => {
      node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        if (!el.hasAttribute("data-revealed")) io.observe(el);
      });
    };

    observeWithin(document);
    root.classList.add("nq-motion-ready");

    const mo = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(REVEAL_SELECTOR) && !node.hasAttribute("data-revealed")) io.observe(node);
          observeWithin(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
