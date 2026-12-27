"use client";

import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useApp } from "@/hooks/useApp";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * Compact PWA install icon button placed in the top-right header bar.
 * Only renders when the browser reports the app is installable.
 */
export function InstallButton({ showLabel = false }: { showLabel?: boolean }) {
  const { medium, sfx } = useApp();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setDeferredPrompt(null);

    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!deferredPrompt) return null;

  const handleInstall = async () => {
    sfx("click");
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  const label = medium === "gu" ? "એપ ઇન્સ્ટોલ કરો" : "Install App";

  return (
    <button
      type="button"
      onClick={() => void handleInstall()}
      title={label}
      aria-label={label}
      className={
        showLabel
          ? "inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 font-display font-semibold text-sm cursor-pointer transition-all"
          : "inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border-2 border-sky-200 border-b-4 border-b-sky-300 text-sky-600 hover:bg-sky-50 cursor-pointer transition-colors"
      }
    >
      <Download className="w-4 h-4 shrink-0" />
      {showLabel && <span>{label}</span>}
    </button>
  );
}
