"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import type { AchievementDef } from "@/data/achievements";
import type {
  AchievementRecord,
  ActivityRecord,
  AppSettings,
  ChildProfile,
  Medium,
  ModuleId,
  ProgressRecord,
} from "@/data/types";
import { getDb } from "@/lib/db/schema";
import {
  DEFAULT_SETTINGS,
  recordCompletion,
  setActiveProfile,
  updateSettings,
} from "@/lib/db/repository";
import { celebrateBig, celebrateBurst } from "@/lib/confetti";
import { useSpeech, type SpeechLang } from "@/hooks/useSpeech";
import type { SfxType } from "@/lib/audio";
import type { VoiceSummary } from "@/lib/audio-provider";

interface RewardToast {
  id: string;
  stars: number;
  title: string;
  badge?: AchievementDef;
}

interface AppContextValue {
  ready: boolean;
  profiles: ChildProfile[];
  activeProfile: ChildProfile | null;
  settings: AppSettings;
  medium: Medium;
  progress: ProgressRecord[];
  completedIds: Set<string>;
  achievements: AchievementRecord[];
  activities: ActivityRecord[];
  isOnline: boolean;
  hasGujaratiVoice: boolean;
  hasIndianEnglishVoice: boolean;
  englishVoices: VoiceSummary[];
  activeEnglishVoiceName: string;
  speak: (
    text: string,
    lang?: SpeechLang,
    fallbackText?: string,
    optionsOverride?: { rate?: number; clipKey?: string }
  ) => void;
  speakSlow: (text: string, lang?: SpeechLang, fallbackText?: string, clipKey?: string) => void;
  repeatLast: () => void;
  stopSpeech: () => void;
  sfx: (type: SfxType) => void;
  switchProfile: (id: string) => Promise<void>;
  saveSettings: (partial: Partial<Omit<AppSettings, "key">>) => Promise<void>;
  completeItem: (params: {
    module: ModuleId;
    category: string;
    itemId: string;
    title: string;
    score?: number;
    starsReward?: number;
    silentIfAlreadyDone?: boolean;
  }) => Promise<{ awardedStars: number; newlyUnlockedBadges: AchievementDef[] }>;
  isItemCompleted: (module: ModuleId, itemId: string) => boolean;
  moduleCompletionCount: (module: ModuleId) => number;
  rewardToast: RewardToast | null;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [rewardToast, setRewardToast] = useState<RewardToast | null>(null);

  useEffect(() => {
    setHydrated(true);
    setIsOnline(navigator.onLine);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const profiles = useLiveQuery(
    async () => {
      if (!hydrated) return [];
      const list = await getDb().profiles.toArray();
      return list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    },
    [hydrated],
    []
  );

  const settingsRecord = useLiveQuery(
    async () => (hydrated ? getDb().settings.get("app") : undefined),
    [hydrated]
  );

  const settings: AppSettings = settingsRecord ?? DEFAULT_SETTINGS;

  const activeProfile: ChildProfile | null = useMemo(() => {
    if (!profiles.length) return null;
    if (settings.activeProfileId) {
      const found = profiles.find((p) => p.id === settings.activeProfileId);
      if (found) return found;
    }
    return profiles[0];
  }, [profiles, settings.activeProfileId]);

  const progress = useLiveQuery(
    async () => {
      if (!hydrated || !activeProfile) return [];
      return getDb().progress.where("profileId").equals(activeProfile.id).toArray();
    },
    [hydrated, activeProfile?.id],
    []
  );

  const achievements = useLiveQuery(
    async () => {
      if (!hydrated || !activeProfile) return [];
      return getDb().achievements.where("profileId").equals(activeProfile.id).toArray();
    },
    [hydrated, activeProfile?.id],
    []
  );

  const activities = useLiveQuery(
    async () => {
      if (!hydrated || !activeProfile) return [];
      const list = await getDb().activities.where("profileId").equals(activeProfile.id).toArray();
      return list.sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, 25);
    },
    [hydrated, activeProfile?.id],
    []
  );

  const {
    speak,
    speakSlow,
    repeatLast,
    stop: stopSpeech,
    sfx,
    hasGujaratiVoice,
    hasIndianEnglishVoice,
    englishVoices,
    activeEnglishVoiceName,
  } = useSpeech({
    speechEnabled: settings.speechEnabled,
    soundEnabled: settings.soundEnabled,
    speechRate: settings.speechRate,
    preferredEnglishVoiceURI: settings.preferredEnglishVoiceURI,
  });

  const completedIds = useMemo(() => {
    const set = new Set<string>();
    for (const row of progress) {
      if (row.completed) set.add(`${row.module}:${row.itemId}`);
    }
    return set;
  }, [progress]);

  const isItemCompleted = useCallback(
    (module: ModuleId, itemId: string) => completedIds.has(`${module}:${itemId}`),
    [completedIds]
  );

  const moduleCompletionCount = useCallback(
    (module: ModuleId) => progress.filter((p) => p.module === module && p.completed).length,
    [progress]
  );

  const dismissToast = useCallback(() => setRewardToast(null), []);

  useEffect(() => {
    if (!rewardToast) return;
    const timer = window.setTimeout(() => setRewardToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [rewardToast]);

  const switchProfile = useCallback(async (id: string) => {
    await setActiveProfile(id);
  }, []);

  const saveSettings = useCallback(async (partial: Partial<Omit<AppSettings, "key">>) => {
    await updateSettings(partial);
  }, []);

  const completeItem: AppContextValue["completeItem"] = useCallback(
    async ({ module, category, itemId, title, score, starsReward, silentIfAlreadyDone }) => {
      if (!activeProfile) {
        return { awardedStars: 0, newlyUnlockedBadges: [] };
      }
      const res = await recordCompletion({
        profileId: activeProfile.id,
        module,
        category,
        itemId,
        title,
        score,
        starsReward,
      });

      if (res.newlyUnlockedBadges.length > 0) {
        sfx("fanfare");
        celebrateBig(settings.reducedMotion);
        setRewardToast({
          id: `${Date.now()}`,
          stars: res.awardedStars,
          title,
          badge: res.newlyUnlockedBadges[0],
        });
      } else if (res.awardedStars > 0) {
        sfx("star");
        celebrateBurst(settings.reducedMotion);
        setRewardToast({
          id: `${Date.now()}`,
          stars: res.awardedStars,
          title,
        });
      } else if (!silentIfAlreadyDone) {
        sfx("success");
      }

      return {
        awardedStars: res.awardedStars,
        newlyUnlockedBadges: res.newlyUnlockedBadges,
      };
    },
    [activeProfile, sfx, settings.reducedMotion]
  );

  const medium: Medium = activeProfile?.medium ?? "en";

  const value: AppContextValue = useMemo(
    () => ({
      ready: hydrated && profiles !== undefined,
      profiles,
      activeProfile,
      settings,
      medium,
      progress,
      completedIds,
      achievements,
      activities,
      isOnline,
      hasGujaratiVoice,
      hasIndianEnglishVoice,
      englishVoices,
      activeEnglishVoiceName,
      speak,
      speakSlow,
      repeatLast,
      stopSpeech,
      sfx,
      switchProfile,
      saveSettings,
      completeItem,
      isItemCompleted,
      moduleCompletionCount,
      rewardToast,
      dismissToast,
    }),
    [
      hydrated,
      profiles,
      activeProfile,
      settings,
      medium,
      progress,
      completedIds,
      achievements,
      activities,
      isOnline,
      hasGujaratiVoice,
      hasIndianEnglishVoice,
      englishVoices,
      activeEnglishVoiceName,
      speak,
      speakSlow,
      repeatLast,
      stopSpeech,
      sfx,
      switchProfile,
      saveSettings,
      completeItem,
      isItemCompleted,
      moduleCompletionCount,
      rewardToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
