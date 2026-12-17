import confetti from "canvas-confetti";

export function triggerCelebrationConfetti(effectsEnabled: boolean): void {
  if (!effectsEnabled || typeof window === "undefined") return;
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  try {
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#8B5CF6", "#EC4899", "#10B981", "#F59E0B", "#3B82F6"],
    });
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
      });
    }, 220);
  } catch {
    // Ignore canvas errors in headless environments
  }
}
