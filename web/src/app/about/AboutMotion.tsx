"use client";

import { useEffect } from "react";

export function AboutMotion({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || !("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = [...root.querySelectorAll<HTMLElement>("[data-about-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.aboutReveal = "shown";
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    function syncMotionPreference() {
      observer.disconnect();
      for (const element of elements) {
        if (motionPreference.matches) {
          element.dataset.aboutReveal = "shown";
        } else if (element.dataset.aboutReveal !== "shown") {
          if (element.getBoundingClientRect().top < window.innerHeight) {
            element.dataset.aboutReveal = "shown";
          } else {
            element.dataset.aboutReveal = "pending";
            observer.observe(element);
          }
        }
      }
    }

    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncMotionPreference);
      for (const element of elements) element.dataset.aboutReveal = "";
    };
  }, [rootId]);

  return null;
}
