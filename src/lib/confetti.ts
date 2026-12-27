import confetti from "canvas-confetti";

export function celebrateBurst(reducedMotion = false) {
  if (typeof window === "undefined") return;
  if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  try {
    void confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.65 },
      colors: ["#FBBF24", "#38BDF8", "#F472B6", "#34D399", "#A78BFA"],
    });
  } catch {
    // Graceful no-op in non-canvas environments
  }
}

export function celebrateBig(reducedMotion = false) {
  if (typeof window === "undefined") return;
  if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  try {
    void confetti({
      particleCount: 65,
      angle: 60,
      spread: 60,
      origin: { x: 0.08, y: 0.7 },
      colors: ["#FBBF24", "#FB7185", "#34D399", "#60A5FA"],
    });
    void confetti({
      particleCount: 65,
      angle: 120,
      spread: 60,
      origin: { x: 0.92, y: 0.7 },
      colors: ["#A78BFA", "#FBBF24", "#38BDF8", "#F472B6"],
    });
  } catch {
    // Graceful no-op
  }
}
