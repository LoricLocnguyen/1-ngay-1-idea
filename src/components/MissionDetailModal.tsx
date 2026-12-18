"use client";

import {
  Check,
  CheckCircle2,
  Clock,
  Feather,
  Swords,
  X,
  XCircle,
} from "lucide-react";
import { CATEGORY_MAP, DIFFICULTY_META } from "@/data/categories";
import { formatVietnameseDate } from "@/lib/date";
import type { HydratedDailyMission } from "@/types/appState";
import { DynamicIcon } from "./CategoryIcon";

const MOOD_META: Record<number, { emoji: string; label: string }> = {
  1: { emoji: "😫", label: "Kiệt sức" },
  2: { emoji: "😕", label: "Hơi oải" },
  3: { emoji: "😐", label: "Bình thường" },
  4: { emoji: "🙂", label: "Ổn áp" },
  5: { emoji: "🤩", label: "Sung sức" },
};

function formatTimeHm(value: Date | string | null | undefined) {
  if (!value) return null;
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Bangkok",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(value));
  } catch {
    return null;
  }
}

interface MissionDetailModalProps {
  mission: HydratedDailyMission | null;
  onClose: () => void;
}

export function MissionDetailModal({
  mission,
  onClose,
}: MissionDetailModalProps) {
  if (!mission) return null;

  const idea = mission.idea;
  const category = idea ? CATEGORY_MAP[idea.categoryId] : null;
  const diff = idea ? DIFFICULTY_META[idea.difficulty] : null;
  const title = idea
    ? mission.isEasierVersion
      ? idea.easierVersion.title
      : idea.title
    : "Chưa rút nhiệm vụ trong ngày";
  const description = idea
    ? mission.isEasierVersion
      ? idea.easierVersion.description
      : idea.description
    : "Ngày này hệ thống không ghi nhận lượt rút thẻ hoặc đã bỏ lỡ.";
  const steps = idea
    ? mission.isEasierVersion
      ? idea.easierVersion.steps
      : idea.steps
    : null;
  const startedHm = formatTimeHm(mission.startedAt);
  const completedHm = formatTimeHm(mission.completedAt);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 pb-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Đóng chi tiết"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-12 text-xs">
          <span className="font-bold text-violet-600 dark:text-violet-400">
            {formatVietnameseDate(mission.dateKey)}
          </span>
          {mission.status === "COMPLETED" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Hoàn thành +{mission.xpEarned} XP
            </span>
          ) : mission.status === "MISSED" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 font-bold text-rose-600 dark:text-rose-400">
              <XCircle className="h-3.5 w-3.5" /> Bỏ lỡ
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-bold text-amber-600 dark:text-amber-400">
              <Clock className="h-3.5 w-3.5" /> Đang mở
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 pr-2">
          {category && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${category.badgeBg}`}
            >
              <DynamicIcon name={category.icon} className="h-3.5 w-3.5" />
              {category.name}
            </span>
          )}
          {diff && (
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${diff.badgeClass}`}
            >
              {diff.label}
            </span>
          )}
          {mission.isBoss && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-bold text-rose-600 dark:text-rose-400">
              <Swords className="h-3.5 w-3.5" /> Boss 2x
            </span>
          )}
          {mission.isEasierVersion && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Feather className="h-3.5 w-3.5" /> Phiên bản nhẹ
            </span>
          )}
        </div>

        <h3 className="mt-4 break-words font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
          {description}
        </p>

        {idea && (
          <div className="mt-4 rounded-2xl border border-violet-500/20 bg-violet-500/10 p-4 text-[15px]">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Vì sao điều này tốt?
            </p>
            <p className="mt-1 text-slate-700 dark:text-slate-200">
              {idea.whyGood}
            </p>
          </div>
        )}

        {steps && (
          <div className="mt-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              3 bước thực hiện
            </p>
            {steps.map((stepText, idx) => {
              const checked = mission.stepsCompleted[idx] ?? false;
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-sm ${
                    checked
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                      checked
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-500"
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </span>
                  <span>{stepText}</span>
                </div>
              );
            })}
          </div>
        )}

        {(mission.evidence ||
          mission.moodBefore ||
          mission.moodAfter ||
          startedHm ||
          completedHm) && (
          <div className="mt-4 space-y-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 text-sm">
            {mission.evidence && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Bằng chứng / Bài học đã ghi
                </p>
                <p className="mt-1 text-slate-800 dark:text-slate-100">
                  “{mission.evidence}”
                </p>
              </div>
            )}

            {(mission.moodBefore || mission.moodAfter) && (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">Cảm xúc:</span>{" "}
                {mission.moodBefore
                  ? `${MOOD_META[mission.moodBefore]?.emoji ?? ""} ${MOOD_META[mission.moodBefore]?.label ?? ""}`
                  : "—"}{" "}
                →{" "}
                {mission.moodAfter
                  ? `${MOOD_META[mission.moodAfter]?.emoji ?? ""} ${MOOD_META[mission.moodAfter]?.label ?? ""}`
                  : "—"}
              </p>
            )}

            {(startedHm || completedHm) && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {startedHm ? `Bắt đầu: ${startedHm}` : ""}
                {startedHm && completedHm ? " • " : ""}
                {completedHm ? `Hoàn thành: ${completedHm}` : ""}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
