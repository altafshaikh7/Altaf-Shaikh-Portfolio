import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import MotionContext from "../context/MotionContext";
import "../styles/motion.css";

function getAnchorTarget(hash) {
  if (!hash || hash === "#") return document.getElementById("home");

  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return null;
  }

  return document.getElementById(id);
}

function getAnchorOffset() {
  const header = document.querySelector("header");
  return header ? -(header.getBoundingClientRect().height + 12) : -12;
}

export function MotionProvider({ children }) {
  const lenisRef = useRef(null);

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, options);
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const top =
      typeof target === "number"
        ? target
        : target
          ? window.scrollY + target.getBoundingClientRect().top
          : 0;

    window.scrollTo({
      top: top + (options.offset ?? 0),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let lenis = null;
    let initialFrame = 0;

    const scrollToHash = (hash, immediate = false) => {
      const target = getAnchorTarget(hash);
      if (hash && hash !== "#" && !target) return;
      const offset = target ? getAnchorOffset() : 0;

      if (lenis) {
        lenis.scrollTo(target ?? 0, { offset, immediate });
        return;
      }

      const top = target
        ? window.scrollY + target.getBoundingClientRect().top + offset
        : 0;
      window.scrollTo({
        top,
        behavior:
          immediate || reducedMotionQuery.matches ? "auto" : "smooth",
      });
    };

    const setupLenis = () => {
      if (lenis) {
        lenis.destroy();
        lenis = null;
        lenisRef.current = null;
        document.documentElement.style.setProperty(
          "--motion-parallax-y",
          "0px"
        );
      }

      if (!desktopQuery.matches || reducedMotionQuery.matches) return;

      lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
        prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
        respectReducedMotion: true,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ({ scroll }) => {
        const parallaxOffset = Math.max(-32, -scroll * 0.035);
        document.documentElement.style.setProperty(
          "--motion-parallax-y",
          `${parallaxOffset}px`
        );
      });
    };

    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.composedPath().find(
        (node) => node instanceof HTMLAnchorElement && node.href
      );
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search
      ) {
        return;
      }

      const hash = anchor.getAttribute("href") === "#" ? "#home" : url.hash;
      if (!hash) return;
      const target = getAnchorTarget(hash);
      if (hash !== "#" && !target) return;

      event.preventDefault();
      const nextUrl = `${url.pathname}${url.search}${hash}`;
      if (window.location.hash !== hash) {
        window.history.pushState(null, "", nextUrl);
      }
      scrollToHash(hash);
    };

    const handleHistoryNavigation = () => {
      scrollToHash(window.location.hash);
    };

    setupLenis();
    if (window.location.hash) {
      initialFrame = requestAnimationFrame(() =>
        scrollToHash(window.location.hash, true)
      );
    }
    desktopQuery.addEventListener("change", setupLenis);
    reducedMotionQuery.addEventListener("change", setupLenis);
    document.addEventListener("click", handleAnchorClick, true);
    window.addEventListener("popstate", handleHistoryNavigation);

    return () => {
      cancelAnimationFrame(initialFrame);
      document.removeEventListener("click", handleAnchorClick, true);
      window.removeEventListener("popstate", handleHistoryNavigation);
      desktopQuery.removeEventListener("change", setupLenis);
      reducedMotionQuery.removeEventListener("change", setupLenis);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.setProperty(
        "--motion-parallax-y",
        "0px"
      );
    };
  }, []);

  return (
    <MotionContext.Provider value={{ scrollTo }}>
      {children}
    </MotionContext.Provider>
  );
}
