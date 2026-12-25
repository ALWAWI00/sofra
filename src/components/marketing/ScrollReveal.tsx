"use client";

import { useEffect } from "react";

/**
 * Drives the scroll-reveal animations.
 *
 * Two deliberate choices:
 *
 * - The hidden state lives behind `data-js-ready` on <html>, set here. Until
 *   this runs, every `[data-reveal]` element is fully visible, so a crawler
 *   or a browser without JS reads the whole page rather than a blank one.
 * - Elements are unobserved once shown. Nothing re-hides on scroll up, which
 *   keeps long pages calm and the observer cheap.
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    root.setAttribute("data-js-ready", "");

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      {
        // Trigger slightly BEFORE the element enters the viewport, so someone
        // scrolling quickly never catches a section mid-fade. A negative
        // bottom margin would look better at a slow scroll and leave fast
        // scrollers staring at blank space.
        rootMargin: "0px 0px 10% 0px",
        threshold: 0,
      },
    );

    for (const target of targets) {
      // Anything already on screen at load should not animate in late.
      const box = target.getBoundingClientRect();

      if (box.top < window.innerHeight * 0.9) {
        target.classList.add("is-visible");
        continue;
      }

      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      root.removeAttribute("data-js-ready");
    };
  }, []);

  return null;
}
