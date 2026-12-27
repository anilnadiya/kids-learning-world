"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Medium } from "@/data/types";
import { playSfx, type SfxType } from "@/lib/audio";
import {
  defaultClipResolver,
  getEnglishVoices,
  selectBestVoice,
  type VoiceSummary,
} from "@/lib/audio-provider";

export type SpeechLang = Medium | "en-IN" | "en-US" | "gu-IN";

interface LastUtterance {
  text: string;
  lang: SpeechLang;
  fallbackText?: string;
  rateOverride?: number;
  clipKey?: string;
}

export const SLOW_SPEECH_RATE = 0.62;

export function useSpeech(options: {
  speechEnabled: boolean;
  soundEnabled: boolean;
  speechRate?: number;
  preferredEnglishVoiceURI?: string;
}) {
  const {
    speechEnabled,
    soundEnabled,
    speechRate = 0.88,
    preferredEnglishVoiceURI,
  } = options;

  const [speaking, setSpeaking] = useState(false);
  const [hasGujaratiVoice, setHasGujaratiVoice] = useState(true);
  const [hasIndianEnglishVoice, setHasIndianEnglishVoice] = useState(true);
  const [englishVoices, setEnglishVoices] = useState<VoiceSummary[]>([]);
  const [activeEnglishVoiceName, setActiveEnglishVoiceName] = useState<string>("");
  const lastRef = useRef<LastUtterance | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setHasGujaratiVoice(false);
      setHasIndianEnglishVoice(false);
      return;
    }

    const inspectVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;

      setHasGujaratiVoice(voices.some((v) => v.lang.toLowerCase().startsWith("gu")));

      const enList = getEnglishVoices(voices);
      setEnglishVoices(enList);
      setHasIndianEnglishVoice(enList.some((v) => v.isIndianEnglish));

      const picked = selectBestVoice(voices, "en-IN", preferredEnglishVoiceURI);
      setActiveEnglishVoiceName(picked.voice ? `${picked.voice.name} (${picked.voice.lang})` : "Browser default (en-IN)");
    };

    inspectVoices();
    window.speechSynthesis.addEventListener("voiceschanged", inspectVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", inspectVoices);
    };
  }, [preferredEnglishVoiceURI]);

  const stop = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    (
      text: string,
      lang: SpeechLang = "en",
      fallbackText?: string,
      optionsOverride?: { rate?: number; clipKey?: string }
    ) => {
      if (!speechEnabled || typeof window === "undefined") return;

      const rate = optionsOverride?.rate ?? speechRate;
      const clipKey = optionsOverride?.clipKey;
      lastRef.current = { text, lang, fallbackText, rateOverride: optionsOverride?.rate, clipKey };

      stop();

      // Future hook: if a recorded Indian English / Gujarati audio clip exists, play it first!
      if (clipKey) {
        const isGu = lang === "gu" || lang === "gu-IN";
        const clipUrl = defaultClipResolver.resolveUrl(clipKey, isGu ? "gu-IN" : "en-IN");
        if (clipUrl) {
          const el = new Audio(clipUrl);
          el.playbackRate = rate < 0.75 ? 0.78 : 1;
          audioElRef.current = el;
          el.onplay = () => setSpeaking(true);
          el.onended = () => setSpeaking(false);
          el.onerror = () => setSpeaking(false);
          void el.play().catch(() => setSpeaking(false));
          return;
        }
      }

      if (!("speechSynthesis" in window)) return;

      const voices = window.speechSynthesis.getVoices();
      const { voice, chosenLang, usedEnglishFallback } = selectBestVoice(
        voices,
        lang,
        preferredEnglishVoiceURI
      );
      const chosenText = usedEnglishFallback && fallbackText ? fallbackText : text;

      const utterance = new SpeechSynthesisUtterance(chosenText);
      utterance.lang = chosenLang;
      if (voice) utterance.voice = voice;
      utterance.rate = rate;
      utterance.pitch = 1.05;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [speechEnabled, speechRate, preferredEnglishVoiceURI, stop]
  );

  const speakSlow = useCallback(
    (text: string, lang: SpeechLang = "en", fallbackText?: string, clipKey?: string) => {
      speak(text, lang, fallbackText, { rate: SLOW_SPEECH_RATE, clipKey });
    },
    [speak]
  );

  const repeatLast = useCallback(() => {
    if (!lastRef.current) return;
    const { text, lang, fallbackText, rateOverride, clipKey } = lastRef.current;
    speak(text, lang, fallbackText, { rate: rateOverride, clipKey });
  }, [speak]);

  const sfx = useCallback(
    (type: SfxType) => {
      playSfx(type, soundEnabled);
    },
    [soundEnabled]
  );

  return {
    speak,
    speakSlow,
    repeatLast,
    stop,
    sfx,
    speaking,
    hasGujaratiVoice,
    hasIndianEnglishVoice,
    englishVoices,
    activeEnglishVoiceName,
    hasLastUtterance: Boolean(lastRef.current),
  };
}
