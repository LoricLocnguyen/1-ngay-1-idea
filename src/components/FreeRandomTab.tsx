"use client";

import { useEffect, useState } from "react";
import {
  BatteryLow,
  Check,
  CheckCircle2,
  Clock,
  Dices,
  Flame,
  Laugh,
  Sparkles,
} from "lucide-react";
import { CATEGORY_MAP, DIFFICULTY_META } from "@/data/categories";
import { playSoundEffect } from "@/lib/sound";
import type { AppState } from "@/types/appState";
import type { MoodPreset } from "@/types/idea";
import { DynamicIcon } from "./CategoryIcon";
import { FocusTimer } from "./FocusTimer";

const MOOD_PRESETS: {
  id: MoodPreset | null;
  title: string;
  desc: string;
  icon: typeof Sparkles;
  accent: string;
}[] = [
  {
    id: null,
    title: "Ngẫu nhiên toàn kho",
    desc: "Bất kỳ ý tưởng nào trong kho",
    icon: Dices,
    accent: "from-violet-500 to-indigo-600",
  },
  {
    id: "tired",
    title: "Đang mệt mỏi",
    desc: "Thư giãn, nhẹ nhàng 5–15p",
    icon: BatteryLow,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "bored",
    title: "Đang chán nản",
    desc: "Vui vẻ, phiêu lưu & sáng tạo",
    icon: Laugh,
    accent: "from-pink-500 to-fuchsia-600",
  },
  {
    id: "breakthrough",
    title: "Muốn bứt phá",
    desc: "Thử thách Khó & Huyền thoại",
    icon: Flame,
    accent: "from-orange-500 to-rose-600",
  },
];

interface FreeRandomTabProps {
  state: AppState;
  busy: boolean;
  onSpin: (mood: MoodPreset | null) => Promise<void>;
  onComplete: (logId: string) => Promise<void>;
}

export function FreeRandomTab({
  state,
  busy,
  onSpin,
  onComplete,
}: FreeRandomTabProps) {
  const { activeFreeRandom, profile, settings } = state;
  const [selectedMood, setSelectedMood] = useState<MoodPreset | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [localSteps, setLocalSteps] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);

  useEffect(() => {
    setLocalSteps([false, false, false]);
  }, [activeFreeRandom?.id]);

  const handleSpin = async () => {
    setSpinning(true);
    playSoundEffect("spin", settings.soundEnabled);
    await onSpin(selectedMood);
    playSoundEffect("reveal", settings.soundEnabled);
    setTimeout(() => setSpinning(false), 750);
  };

  const activeIdea = activeFreeRandom?.idea ?? null;
  const freeXp = activeIdea
    ? Math.max(20, Math.round(activeIdea.xp * 0.5))
    : 0;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-4 sm:rounded-3xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              Vòng Quay Random Tự Do
            </h2>
            <p className="mt-1 text-[15px] text-slate-500 dark:text-slate-400 sm:text-sm">
              Muốn làm thêm thử thách ngoài nhiệm vụ ngày? Chọn trạng thái hiện
              tại và quay không giới hạn! (Nhận +50% XP thưởng)
            </p>
          </div>
          <div className="rounded-2xl border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-2 text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đã chinh phục
            </p>
            <p className="font-display text-xl font-bold text-fuchsia-600 dark:text-fuchsia-400">
              {profile.freeCompletedCount} thử thách
            </p>
          </div>
        </div>

        {/* Mood Selector Grid */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MOOD_PRESETS.map((preset) => {
            const Icon = preset.icon;
            const active = selectedMood === preset.id;
            return (
              <button
                key={preset.id ?? "all"}
                type="button"
                onClick={() => setSelectedMood(preset.id)}
                className={`flex min-h-[56px] items-start gap-3 rounded-2xl border p-3.5 text-left transition sm:p-4 ${
                  active
                    ? "border-violet-500 bg-violet-500/10 shadow-sm ring-1 ring-violet-500/40"
                    : "border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:border-violet-400"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${preset.accent} text-white`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-[15px] font-bold text-slate-900 dark:text-white sm:text-sm">
                    {preset.title}
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate-500 dark:text-slate-400 sm:text-xs">
                    {preset.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            disabled={busy}
            onClick={handleSpin}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-6 py-3.5 font-display text-[15px] font-bold text-white shadow-lg shadow-violet-500/25 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 transition sm:w-auto sm:px-8 sm:text-base"
          >
            <Dices className={`h-5 w-5 ${spinning ? "animate-spin" : ""}`} />
            {busy
              ? "Đang quay..."
              : activeIdea
              ? "Quay Thử Thách Khác"
              : "Quay Thử Thách Ngay"}
          </button>
        </div>
      </div>

      {/* Active Free Random Card */}
      {activeFreeRandom && activeIdea && (
        <div
          className={`glass-card rounded-2xl p-4 sm:rounded-3xl sm:p-6 md:p-8 ${
            spinning ? "animate-card-flip" : ""
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  CATEGORY_MAP[activeIdea.categoryId].badgeBg
                }`}
              >
                <DynamicIcon
                  name={CATEGORY_MAP[activeIdea.categoryId].icon}
                  className="h-3.5 w-3.5"
                />
                {CATEGORY_MAP[activeIdea.categoryId].name}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                  DIFFICULTY_META[activeIdea.difficulty].badgeClass
                }`}
              >
                {DIFFICULTY_META[activeIdea.difficulty].label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium">
                <Clock className="h-3.5 w-3.5" />
                {activeIdea.estimatedMinutes >= 60 ? "60+ phút" : `${activeIdea.estimatedMinutes} phút`}
              </span>
            </div>

            <span className="rounded-xl bg-fuchsia-500/15 border border-fuchsia-500/30 px-3 py-1 font-display text-sm font-bold text-fuchsia-600 dark:text-fuchsia-400">
              +{freeXp} XP Tự Do
            </span>
          </div>

          <h3 className="mt-4 break-words font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
            {activeIdea.title}
          </h3>
          <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed sm:text-base">
            {activeIdea.description}
          </p>

          <div className="mt-4 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4 text-[15px] text-slate-700 dark:text-slate-200">
            <span className="font-bold text-violet-600 dark:text-violet-400">
              Lợi ích:{" "}
            </span>
            {activeIdea.whyGood}
          </div>

          <div className="mt-5 space-y-2">
            {activeIdea.steps.map((step, idx) => {
              const checked = localSteps[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playSoundEffect("tick", settings.soundEnabled);
                    setLocalSteps((prev) => {
                      const next: [boolean, boolean, boolean] = [...prev] as [
                        boolean,
                        boolean,
                        boolean,
                      ];
                      next[idx] = !next[idx];
                      return next;
                    });
                  }}
                  className={`flex min-h-[56px] w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                    checked
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-slate-200 dark:border-slate-800 hover:border-violet-400"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                      checked
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 dark:border-slate-600 text-slate-500"
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </span>
                  <span
                    className={`break-words text-[15px] leading-relaxed ${checked ? "line-through opacity-75" : ""}`}
                  >
                    {step}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <FocusTimer
              defaultMinutes={activeIdea.estimatedMinutes}
              soundEnabled={settings.soundEnabled}
            />
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={() => onComplete(activeFreeRandom.id)}
            className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3.5 font-display text-[15px] font-bold text-white shadow-lg shadow-emerald-500/20 hover:brightness-105 disabled:opacity-60 transition sm:text-base"
          >
            <CheckCircle2 className="h-5 w-5" />
            Hoàn Thành Thử Thách (+{freeXp} XP)
          </button>
        </div>
      )}
    </div>
  );
}
