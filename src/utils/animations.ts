"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  opts: { y?: number; duration?: number; delay?: number; stagger?: number; start?: string } = {}
) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y: opts.y ?? 30 });

      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: opts.duration ?? 0.8,
        delay: opts.delay ?? 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

export function useStaggerReveal(
  parentRef: RefObject<HTMLElement | null>,
  childSelector: string,
  opts: { y?: number; duration?: number; stagger?: number; start?: string } = {}
) {
  useEffect(() => {
    const parent = parentRef?.current;
    if (!parent) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    const rawSelector = (childSelector || "").trim();
    if (!rawSelector) return;

    let selector = rawSelector;
    if (rawSelector.startsWith(">")) {
      selector = ":scope " + rawSelector;
    }

    let items: NodeListOf<Element> | null = null;
    try {
      items = parent.querySelectorAll?.(selector) ?? null;
    } catch {
      return;
    }
    if (!items || !items.length) return;

    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y: opts.y ?? 20 });

      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: opts.duration ?? 0.6,
        stagger: opts.stagger ?? 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: parent,
          start: opts.start ?? "top 85%",
          once: true,
        },
      });
    }, parent);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parentRef]);
}
