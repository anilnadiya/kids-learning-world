// Zero-dependency Web Audio API playful SFX synthesizer.
// Works 100% offline with zero MP3 asset weight!

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  gainPeak = 0.14,
  startDelay = 0
) {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime + startDelay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context autoplay errors silently
  }
}

export type SfxType = "pop" | "success" | "wrong" | "star" | "fanfare" | "click";

export function playSfx(type: SfxType, enabled = true) {
  if (!enabled) return;
  switch (type) {
    case "click":
      playTone(620, 0.06, "triangle", 0.07);
      break;
    case "pop":
      playTone(440, 0.06, "sine", 0.1);
      playTone(660, 0.08, "sine", 0.09, 0.04);
      break;
    case "success":
      playTone(523.25, 0.14, "triangle", 0.13, 0);
      playTone(659.25, 0.14, "triangle", 0.13, 0.09);
      playTone(783.99, 0.24, "triangle", 0.14, 0.18);
      break;
    case "star":
      playTone(880, 0.12, "sine", 0.12, 0);
      playTone(1174.66, 0.18, "sine", 0.13, 0.08);
      playTone(1567.98, 0.28, "triangle", 0.11, 0.16);
      break;
    case "wrong":
      playTone(260, 0.14, "sine", 0.09, 0);
      playTone(220, 0.2, "sine", 0.08, 0.1);
      break;
    case "fanfare":
      playTone(523.25, 0.12, "triangle", 0.12, 0);
      playTone(659.25, 0.12, "triangle", 0.12, 0.1);
      playTone(783.99, 0.12, "triangle", 0.12, 0.2);
      playTone(1046.5, 0.38, "triangle", 0.15, 0.3);
      break;
  }
}
