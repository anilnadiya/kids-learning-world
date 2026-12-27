"use client";

import React, { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { useApp } from "@/hooks/useApp";
import { ToyButton } from "@/components/ui/ToyButton";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallBanner() {
  const { medium } = useApp();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem("klw-install-dismissed") === "1") {
        setDismissed(true);
      }
    } catch {
      // ignore storage restrictions
    }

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

  if (!deferredPrompt || dismissed) return null;

  const handleInstall = async () => {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem("klw-install-dismissed", "1");
    } catch {
      // ignore
    }
  };

  return (
    <div className="mb-4 rounded-3xl bg-gradient-to-r from-amber-100 to-sky-100 border-2 border-amber-300 px-4 py-3 flex items-center justify-between gap-3 animate-pop-in print:hidden">
      <div className="flex items-center gap-3 min-w-0">
        <span className="text-3xl shrink-0">📲</span>
        <div className="min-w-0">
          <p className="font-display font-bold text-sm sm:text-base text-[#27324A] truncate">
            {medium === "gu" ? "એપ તરીકે ઇન્સ્ટોલ કરો!" : "Install Kids Learning World!"}
          </p>
          <p className="text-xs font-semibold text-slate-600 truncate">
            {medium === "gu"
              ? "ઇન્ટરનેટ વગર પણ ઝડપથી શીખો."
              : "Launch from your home screen and learn offline."}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <ToyButton variant="primary" size="sm" onClick={() => void handleInstall()}>
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">{medium === "gu" ? "ઇન્સ્ટોલ" : "Install"}</span>
        </ToyButton>
        <button
          type="button"
          aria-label="Dismiss install banner"
          onClick={handleDismiss}
          className="w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-slate-500 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
