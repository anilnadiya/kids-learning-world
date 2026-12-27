/**
 * Flexible audio provider abstraction for Kids Learning World.
 *
 * Today: Uses browser Web Speech API prioritizing Indian English (en-IN)
 * and Gujarati (gu-IN) voices — 100% free & offline-friendly.
 *
 * Future: Drop in pre-recorded MP3 asset URLs (e.g. /audio/en-in/a.mp3)
 * or cloud TTS by implementing `AudioClipResolver` without changing UI components.
 */

export interface VoiceSummary {
  voiceURI: string;
  name: string;
  lang: string;
  isIndianEnglish: boolean;
}

export interface AudioSpeakRequest {
  text: string;
  lang: "en" | "gu" | "en-IN" | "en-US" | "gu-IN";
  rate: number;
  pitch?: number;
  fallbackText?: string;
  preferredEnglishVoiceURI?: string;
  clipKey?: string; // Future pre-recorded MP3 lookup key (e.g. "en-alpha-a")
}

export interface AudioClipResolver {
  resolveUrl(clipKey: string, lang: "en-IN" | "gu-IN"): string | null;
}

// Placeholder resolver — returns null until recorded audio packs are added.
export const defaultClipResolver: AudioClipResolver = {
  resolveUrl: () => null,
};

const INDIAN_VOICE_NAME_HINTS = ["india", "heera", "ravi", "rishi", "veena", "lekha", "neerja", "prabhat"];

export function isIndianEnglishVoice(voice: Pick<SpeechSynthesisVoice, "lang" | "name">): boolean {
  const lang = voice.lang.toLowerCase().replace("_", "-");
  const name = voice.name.toLowerCase();
  if (lang === "en-in" || lang.startsWith("en-in-")) return true;
  if (lang.startsWith("en") && INDIAN_VOICE_NAME_HINTS.some((hint) => name.includes(hint))) {
    return true;
  }
  return false;
}

export function getEnglishVoices(voices: SpeechSynthesisVoice[]): VoiceSummary[] {
  return voices
    .filter((v) => v.lang.toLowerCase().startsWith("en"))
    .map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      isIndianEnglish: isIndianEnglishVoice(v),
    }))
    .sort((a, b) => Number(b.isIndianEnglish) - Number(a.isIndianEnglish) || a.name.localeCompare(b.name));
}

export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: AudioSpeakRequest["lang"],
  preferredEnglishVoiceURI?: string
): { voice?: SpeechSynthesisVoice; chosenLang: string; usedEnglishFallback: boolean } {
  const isGu = lang === "gu" || lang === "gu-IN";

  if (isGu) {
    const guVoice =
      voices.find((v) => v.lang.toLowerCase().replace("_", "-") === "gu-in") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("gu"));
    if (guVoice) {
      return { voice: guVoice, chosenLang: guVoice.lang, usedEnglishFallback: false };
    }
    const enInFallback =
      voices.find((v) => isIndianEnglishVoice(v)) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en"));
    return {
      voice: enInFallback,
      chosenLang: enInFallback?.lang ?? "en-IN",
      usedEnglishFallback: true,
    };
  }

  // Respect explicit parent selection if available on this device
  if (preferredEnglishVoiceURI) {
    const preferred = voices.find((v) => v.voiceURI === preferredEnglishVoiceURI);
    if (preferred) {
      return { voice: preferred, chosenLang: preferred.lang, usedEnglishFallback: false };
    }
  }

  // Default: STRICTLY prefer Indian English (en-IN) over US/UK
  const indianVoice = voices.find((v) => isIndianEnglishVoice(v));
  if (indianVoice) {
    return { voice: indianVoice, chosenLang: indianVoice.lang, usedEnglishFallback: false };
  }

  const ukFallback = voices.find((v) => v.lang.toLowerCase().replace("_", "-") === "en-gb");
  const anyEn = ukFallback || voices.find((v) => v.lang.toLowerCase().startsWith("en"));
  return {
    voice: anyEn,
    chosenLang: anyEn?.lang ?? "en-IN",
    usedEnglishFallback: false,
  };
}
