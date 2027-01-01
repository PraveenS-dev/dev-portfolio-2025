// Shared motion tokens & physics configurations for consistent cinematic language

export const EASE_CINEMATIC = [0.22, 1, 0.36, 1];
export const EASE_SHARP = [0.16, 1, 0.3, 1];
export const GSAP_EASE = "power3.out";
export const GSAP_EASE_EXPO = "expo.out";

export const SPRING_MAGNETIC = {
  type: "spring",
  stiffness: 260,
  damping: 20,
  mass: 0.4,
};

export const SPRING_UI = {
  type: "spring",
  stiffness: 380,
  damping: 30,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
};

export const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const isTouchDevice = () => {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0
  );
};
