import { useEffect, useState } from "react";

const revealCallbacks = new Map();
let revealObserver;

function observeForReveal(element, callback) {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const reveal = revealCallbacks.get(entry.target);
          revealCallbacks.delete(entry.target);
          revealObserver.unobserve(entry.target);
          reveal?.();
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
  }

  revealCallbacks.set(element, callback);
  revealObserver.observe(element);

  return () => {
    revealCallbacks.delete(element);
    revealObserver.unobserve(element);
  };
}

export function useScrollReveal(ref) {
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    );
  });

  useEffect(() => {
    const element = ref.current;
    if (!element || revealed) return undefined;
    return observeForReveal(element, () => setRevealed(true));
  }, [ref, revealed]);

  return revealed;
}
