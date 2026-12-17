"use client";

import { useEffect, useState } from "react";
import {
  Flame,
  Moon,
  Sparkles,
  Sun,
  Ticket,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import type { AppState } from "@/types/appState";

interface TopBarProps {
  state: AppState;
  onToggleSetting: (
    key: "soundEnabled" | "effectsEnabled" | "darkMode",
    value: boolean
  ) => void;
}

export function TopBar({ state, onToggleSetting }: TopBarProps) {
  const { dateInfo, profile, settings } = state;
  const [secondsLeft, setSecondsLeft] = useState(dateInfo.secondsUntilMidnight);

  useEffect(() => {
    setSecondsLeft(dateInfo.secondsUntilMidnight);
  }, [dateInfo.secondsUntilMidnight, dateInfo.dateKey]);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hh = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mm = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const isTodayCompleted = state.todayMission?.status === "COMPLETED";
  const isLowTimeWarning = !isTodayCompleted && secondsLeft <= 4 * 3600;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg">
      {isLowTimeWarning && (
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-4 py-1.5 text-center text-xs font-bold text-white shadow-sm">
          ⏰ Sắp hết ngày! Chỉ còn {hh}:{mm}:{ss} trước 23:59 để giữ chuỗi streak hôm nay.
        </div>
      )}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/25">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                1 NGÀY 1 IDEA
              </h1>
              <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400">
                • Cuộc đời thú vị hơn mỗi ngày
              </span>
              {dateInfo.isSimulated && (
                <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  Chế độ mô phỏng
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {dateInfo.vietnameseDate} • Còn{" "}
              <span className="font-semibold tabular-nums text-violet-600 dark:text-violet-400">
                {hh}:{mm}:{ss}
              </span>{" "}
              hết ngày (GMT+7)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Streak Pill */}
          <div
            className="flex items-center gap-1.5 rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-600 dark:text-orange-400"
            title={`Kỷ lục cao nhất: ${profile.longestStreak} ngày`}
          >
            <Flame className="h-4 w-4 fill-orange-500/30" />
            <span>{profile.currentStreak} ngày</span>
          </div>

          {/* Level & XP Pill */}
          <div
            className="flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-bold text-violet-700 dark:text-violet-300"
            title={`${profile.levelInfo.xpIntoLevel}/${profile.levelInfo.xpNeededForLevel} XP lên cấp`}
          >
            <Zap className="h-4 w-4 text-violet-500" />
            <span>
              Lv.{profile.levelInfo.level} • {profile.xp} XP
            </span>
          </div>

          {/* Reroll Ticket Pill */}
          <div
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-xs font-bold text-sky-700 dark:text-sky-300"
            title="Vé đổi nhiệm vụ hàng tuần"
          >
            <Ticket className="h-4 w-4" />
            <span>{profile.weeklyRerollTickets} vé đổi</span>
          </div>

          {/* Sound toggle */}
          <button
            type="button"
            onClick={() =>
              onToggleSetting("soundEnabled", !settings.soundEnabled)
            }
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title={settings.soundEnabled ? "Tắt âm thanh" : "Bật âm thanh"}
          >
            {settings.soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {/* Dark Mode toggle */}
          <button
            type="button"
            onClick={() => onToggleSetting("darkMode", !settings.darkMode)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title={settings.darkMode ? "Chế độ sáng" : "Chế độ tối"}
          >
            {settings.darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
