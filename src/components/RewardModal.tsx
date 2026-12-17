"use client";

import { Award, Sparkles, Trophy, X } from "lucide-react";
import type { BadgeItem, CompletionReward } from "@/types/appState";
import { DynamicIcon } from "./CategoryIcon";

interface RewardModalProps {
  reward: CompletionReward | null;
  badges: BadgeItem[];
  onClose: () => void;
}

export function RewardModal({ reward, badges, onClose }: RewardModalProps) {
  if (!reward) return null;

  const unlockedBadges = badges.filter((b) =>
    reward.newlyUnlockedIds.includes(b.id)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-violet-400/40 bg-white dark:bg-slate-900 p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30">
            <Trophy className="h-8 w-8" />
          </div>

          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Tuyệt vời! Hoàn thành xuất sắc!
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Bạn vừa tích luỹ thêm kỷ luật cho phiên bản tốt hơn của chính mình.
          </p>

          {reward.xpAwarded > 0 && (
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 px-6 py-3">
              <Sparkles className="h-6 w-6 text-amber-500" />
              <span className="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                +{reward.xpAwarded} XP
              </span>
            </div>
          )}

          {reward.leveledUp && (
            <div className="mt-4 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-3.5 text-white shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-200">
                Thăng cấp mới!
              </p>
              <p className="font-display text-lg font-bold">
                Chúc mừng bạn đạt Cấp {reward.newLevel}
              </p>
            </div>
          )}

          {unlockedBadges.length > 0 && (
            <div className="mt-4 w-full space-y-2 text-left">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Award className="h-4 w-4" /> Huy hiệu vừa mở khoá
              </p>
              {unlockedBadges.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${b.color} text-white`}
                  >
                    <DynamicIcon name={b.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-900 dark:text-white">
                      {b.name}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {b.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-2xl bg-slate-900 dark:bg-white px-5 py-3 text-sm font-bold text-white dark:text-slate-900 hover:opacity-90 transition"
          >
            Tiếp tục hành trình
          </button>
        </div>
      </div>
    </div>
  );
}
