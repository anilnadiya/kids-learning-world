"use client";

import React, { useEffect, useState } from "react";
import { AVATARS, THEME_COLORS } from "@/data/avatars";
import { type ChildProfile, type GradeId, type Medium } from "@/data/types";
import { getAvailableGrades } from "@/data/registry";
import { t } from "@/data/i18n";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { ToyButton } from "@/components/ui/ToyButton";
import { createProfile, updateProfile } from "@/lib/db/repository";

interface ProfileFormModalProps {
  open: boolean;
  onClose: () => void;
  editing?: ChildProfile | null;
  defaultMedium?: Medium;
  onSaved?: (profile: ChildProfile) => void;
}

export function ProfileFormModal({
  open,
  onClose,
  editing,
  defaultMedium = "en",
  onSaved,
}: ProfileFormModalProps) {
  const [name, setName] = useState("");
  const [avatarId, setAvatarId] = useState(AVATARS[0].id);
  const [themeColor, setThemeColor] = useState(THEME_COLORS[0].hex);
  const [medium, setMedium] = useState<Medium>(defaultMedium);
  const [grade, setGrade] = useState<GradeId>("jr-kg");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const labels = t(medium);

  useEffect(() => {
    if (!open) return;
    if (editing) {
      setName(editing.name);
      setAvatarId(editing.avatarId);
      setThemeColor(editing.themeColor);
      setMedium(editing.medium);
      setGrade(editing.grade);
    } else {
      setName("");
      setAvatarId(AVATARS[Math.floor(Math.random() * AVATARS.length)].id);
      setThemeColor(THEME_COLORS[0].hex);
      setMedium(defaultMedium);
      setGrade("jr-kg");
    }
    setError("");
  }, [open, editing, defaultMedium]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(medium === "gu" ? "કૃપા કરીને નામ લખો" : "Please enter a name");
      return;
    }
    setSaving(true);
    try {
      let saved: ChildProfile | null = null;
      if (editing) {
        saved = await updateProfile(editing.id, {
          name: trimmed,
          avatarId,
          themeColor,
          medium,
          grade,
        });
      } else {
        saved = await createProfile({
          name: trimmed,
          avatarId,
          themeColor,
          medium,
          grade,
        });
      }
      if (saved && onSaved) onSaved(saved);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? labels.editProfile : labels.addChild}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block font-display font-bold text-[#27324A] mb-1.5">
            {labels.childName}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
            maxLength={24}
            placeholder={medium === "gu" ? "દા.ત. આરવ" : "e.g. Aarav"}
            className="w-full h-12 px-4 rounded-2xl bg-white border-2 border-slate-200 focus:border-sky-400 focus:outline-none font-bold text-lg text-[#27324A]"
            autoFocus
          />
          {error && <p className="text-rose-600 text-sm font-bold mt-1">{error}</p>}
        </div>

        {/* Medium */}
        <div>
          <label className="block font-display font-bold text-[#27324A] mb-1.5">
            {labels.learningMedium}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { id: "en", label: labels.englishMedium, emoji: "🔤" },
                { id: "gu", label: labels.gujaratiMedium, emoji: "અ" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMedium(opt.id)}
                className={cn(
                  "flex items-center justify-center gap-2 h-13 px-3 rounded-2xl font-display font-bold border-2 cursor-pointer transition-all",
                  medium === opt.id
                    ? "bg-sky-500 text-white border-sky-600 border-b-4 border-b-sky-700"
                    : "bg-white text-[#27324A] border-slate-200 hover:bg-sky-50"
                )}
              >
                <span className="text-xl">{opt.emoji}</span>
                <span className="text-sm sm:text-base">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grade */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="font-display font-bold text-[#27324A]">{labels.gradeClass}</label>
            <span className="text-xs font-bold text-slate-400">{labels.futureGradeNote}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {getAvailableGrades().map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGrade(g.id)}
                className={cn(
                  "flex flex-col items-center justify-center py-2.5 px-2 rounded-2xl border-2 cursor-pointer transition-all",
                  grade === g.id
                    ? "bg-amber-100 border-amber-400 border-b-4 border-b-amber-500 text-[#27324A]"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-amber-50/50"
                )}
              >
                <span className="text-xl mb-0.5">{g.emoji}</span>
                <span className="font-display font-bold text-xs sm:text-sm">
                  {g.label[medium]}
                </span>
                <span className="text-[10px] font-bold text-slate-500">{g.ageRange}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div>
          <label className="block font-display font-bold text-[#27324A] mb-1.5">
            {labels.pickAvatar}
          </label>
          <div className="grid grid-cols-4 gap-2.5">
            {AVATARS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAvatarId(a.id)}
                className={cn(
                  "flex flex-col items-center py-2.5 rounded-2xl border-2 cursor-pointer transition-all",
                  avatarId === a.id
                    ? "scale-105 border-sky-500 ring-2 ring-sky-200 shadow-sm"
                    : "border-slate-200 bg-white hover:scale-105"
                )}
                style={{ backgroundColor: avatarId === a.id ? a.bg : "#FFFFFF" }}
              >
                <span className="text-3xl leading-none">{a.emoji}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Color */}
        <div>
          <label className="block font-display font-bold text-[#27324A] mb-1.5">
            {labels.pickColor}
          </label>
          <div className="flex items-center gap-3 flex-wrap">
            {THEME_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.id}
                onClick={() => setThemeColor(c.hex)}
                className={cn(
                  "w-10 h-10 rounded-full cursor-pointer transition-transform border-4",
                  themeColor === c.hex
                    ? "scale-110 border-[#27324A]"
                    : "border-white shadow-sm hover:scale-105"
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <ToyButton variant="white" onClick={onClose}>
            {labels.cancel}
          </ToyButton>
          <ToyButton type="submit" variant="meadow" disabled={saving}>
            {labels.saveProfile}
          </ToyButton>
        </div>
      </form>
    </Modal>
  );
}
