"use client";

import { useCallback, useEffect, useState } from "react";
import type { Medium } from "@/data/types";
import { playSfx, type SfxType } from "@/lib/audio";

export function useSpeech(options: {
  speechEnabled: boolean;
  soundEnabled: boolean;
  speechRate?: number;
}) {
  const { speechEnabled, soundEnabled, speechRate = 0.88 } = options;
  const [speaking, setSpeaking] = useState(false);
  const [hasGujaratiVoice, setHasGujaratiVoice] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setHasGujaratiVoice(false);
      return;
    }

    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;
      const found = voices.some((v) => v.lang.toLowerCase().startsWith("gu"));
      setHasGujaratiVoice(found);
    };

    checkVoices();
    window.speechSynthesis.addEventListener("voiceschanged", checkVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", checkVoices);
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, lang: Medium | "en-IN" | "en-US" | "gu-IN" = "en", fallbackText?: string) => {
      if (!speechEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }
      window.speechSynthesis.cancel();

      const voices = window.speechSynthesis.getVoices();
      const isGu = lang === "gu" || lang === "gu-IN";

      let targetVoice: SpeechSynthesisVoice | undefined;
      let chosenText = text;
      let chosenLang = isGu ? "gu-IN" : lang === "en-US" ? "en-US" : "en-IN";

      if (isGu) {
        targetVoice =
          voices.find((v) => v.lang.toLowerCase() === "gu-in") ||
          voices.find((v) => v.lang.toLowerCase().startsWith("gu"));
        if (!targetVoice && fallbackText) {
          // Graceful fallback so kids still hear a friendly pronunciation
          chosenText = fallbackText;
          chosenLang = "en-IN";
          targetVoice =
            voices.find((v) => v.lang.toLowerCase().startsWith("en-in")) ||
            voices.find((v) => v.lang.toLowerCase().startsWith("en"));
        }
      } else {
        targetVoice =
          voices.find((v) => v.lang.toLowerCase() === "en-in") ||
          voices.find((v) => v.lang.toLowerCase() === "en-us") ||
          voices.find((v) => v.lang.toLowerCase().startsWith("en"));
      }

      const utterance = new SpeechSynthesisUtterance(chosenText);
      utterance.lang = targetVoice?.lang ?? chosenLang;
      if (targetVoice) utterance.voice = targetVoice;
      utterance.rate = speechRate;
      utterance.pitch = 1.08;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [speechEnabled, speechRate]
  );

  const sfx = useCallback(
    (type: SfxType) => {
      playSfx(type, soundEnabled);
    },
    [soundEnabled]
  );

  return { speak, stop, sfx, speaking, hasGujaratiVoice };
}
