import { useEffect, useState } from "react";

// Tracks raw window width, used for continuous responsive math (e.g. arc radius calculations)
export function useWindowWidth() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowWidth;
}

// Tracks a boolean mobile breakpoint flag (< 640px), used for discrete layout branching
export function useIsMobile(breakpoint: number = 640) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < breakpoint);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint]);

  return isMobile;
}

// True once the user has scrolled past the Hero section (one viewport height),
// matching the same cutoff App.tsx's scrollToAbout() uses to define "past the Hero".
export function useScrolledPastHero() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const checkScroll = () => setScrolledPastHero(window.scrollY > window.innerHeight * 0.9);
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return scrolledPastHero;
}
