"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { GRADES, type ChildProfile } from "@/data/types";
import { getAvatar } from "@/data/avatars";
import { deleteProfile } from "@/lib/db/repository";
import { cn, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { ToyButton } from "@/components/ui/ToyButton";
import { ProfileFormModal } from "@/components/profile/ProfileFormModal";

export default function ProfilesPage() {
  const router = useRouter();
  const { profiles, activeProfile, medium, switchProfile, sfx } = useApp();
  const labels = t(medium);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ChildProfile | null>(null);

  const handlePick = async (profile: ChildProfile) => {
    sfx("success");
    await switchProfile(profile.id);
    router.push("/");
  };

  const handleDelete = async (profile: ChildProfile) => {
    const ok = window.confirm(
      medium === "gu"
        ? `શું તમે "${profile.name}" ની પ્રોફાઇલ કાઢવા માંગો છો?`
        : `Delete profile "${profile.name}" and all its local progress?`
    );
    if (!ok) return;
    sfx("click");
    await deleteProfile(profile.id);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={labels.switchChild}
        subtitle={
          medium === "gu"
            ? "દરેક બાળકના પોતાના તારા, માધ્યમ અને પ્રગતિ!"
            : "Each child has their own stars, language medium, and progress."
        }
        emoji="👨‍👩‍👧‍👦"
        accentClass="from-sky-400 to-indigo-500"
        rightSlot={
          <ToyButton
            variant="meadow"
            onClick={() => {
              sfx("pop");
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus className="w-5 h-5" />
            {labels.addChild}
          </ToyButton>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {profiles.map((profile) => {
          const av = getAvatar(profile.avatarId);
          const gradeMeta = GRADES.find((g) => g.id === profile.grade);
          const isCurrent = activeProfile?.id === profile.id;

          return (
            <div
              key={profile.id}
              onClick={() => void handlePick(profile)}
              className={cn(
                "rounded-3xl bg-white border-4 border-b-[6px] p-5 cursor-pointer transition-all hover:-translate-y-1 flex flex-col gap-4",
                isCurrent ? "border-sky-400 border-b-sky-600 shadow-lg" : "border-slate-200 border-b-slate-300"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-4xl border-4 shadow-sm"
                  style={{ backgroundColor: av.bg, borderColor: profile.themeColor }}
                >
                  {av.emoji}
                </div>
                <div className="flex items-center gap-1.5">
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-display font-bold">
                      <Check className="w-3.5 h-3.5" />
                      Active
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={labels.editProfile}
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditing(profile);
                      setModalOpen(true);
                    }}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-600 flex items-center justify-center cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={labels.deleteProfile}
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleDelete(profile);
                    }}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#27324A] truncate">
                  {profile.name}
                </h2>
                <p className="text-sm font-bold text-slate-500">
                  {gradeMeta?.label[medium]} ·{" "}
                  {profile.medium === "gu" ? "ગુજરાતી માધ્યમ" : "English Medium"}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-display font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  {formatNumber(profile.stars, medium)}
                </span>
                <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-display font-bold">
                  🔥 {formatNumber(profile.streakDays, medium)}
                </span>
              </div>
            </div>
          );
        })}

        {/* Add Child Card */}
        <button
          type="button"
          onClick={() => {
            sfx("pop");
            setEditing(null);
            setModalOpen(true);
          }}
          className="min-h-[200px] rounded-3xl border-4 border-dashed border-sky-300 bg-sky-50/60 hover:bg-sky-100/70 transition-colors flex flex-col items-center justify-center gap-2 p-6 cursor-pointer"
        >
          <div className="w-14 h-14 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-md">
            <Plus className="w-7 h-7" />
          </div>
          <span className="font-display text-xl font-bold text-sky-800">{labels.addChild}</span>
        </button>
      </div>

      <ProfileFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editing={editing}
        defaultMedium={medium}
      />
    </div>
  );
}
