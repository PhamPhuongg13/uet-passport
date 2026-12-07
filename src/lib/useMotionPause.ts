"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Pauses decorative ambient animations when the container leaves the viewport
 * or when the browser tab is hidden.
 */
export function useMotionPause(ref: RefObject<HTMLElement | null>): boolean {
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.04 },
    );
    observer.observe(el);

    function handleVisibility() {
      setTabHidden(document.hidden);
    }
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [ref]);

  return !inView || tabHidden;
}
