"use client";

import { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Feather,
  Heart,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Swords,
  Ticket,
} from "lucide-react";
import { CATEGORY_MAP, DIFFICULTY_META } from "@/data/categories";
import { playSoundEffect } from "@/lib/sound";
import type { AppState } from "@/types/appState";
import { LoginButton } from "./AuthButtons";
import { DynamicIcon } from "./CategoryIcon";
import { FocusTimer } from "./FocusTimer";

const MOODS = [
  { value: 1, emoji: "😫", label: "Kiệt sức" },
  { value: 2, emoji: "😕", label: "Hơi oải" },
  { value: 3, emoji: "😐", label: "Bình thường" },
  { value: 4, emoji: "🙂", label: "Ổn áp" },
  { value: 5, emoji: "🤩", label: "Sung sức" },
];

interface DailyQuestTabProps {
  state: AppState;
  busy: boolean;
  isLoggedIn: boolean;
  onLogin: () => void;
  onDraw: () => Promise<void>;
  onReroll: () => Promise<void>;
  onToggleEasier: (useEasier: boolean) => Promise<void>;
  onStart: (moodBefore?: number) => Promise<void>;
  onToggleStep: (stepIndex: number) => Promise<void>;
  onComplete: (payload: {
    evidence: string;
    moodBefore?: number;
    moodAfter?: number;
  }) => Promise<void>;
  onToggleFavorite: (ideaId: string) => Promise<void>;
  onNavigate: (tab: "free" | "journal") => void;
}

export function DailyQuestTab({
  state,
  busy,
  isLoggedIn,
  onLogin,
  onDraw,
  onReroll,
  onToggleEasier,
  onStart,
  onToggleStep,
  onComplete,
  onToggleFavorite,
  onNavigate,
}: DailyQuestTabProps) {
  const { todayMission, profile, dateInfo, settings, favoriteIds } = state;
  const [flipping, setFlipping] = useState(false);
  const [evidence, setEvidence] = useState("");
  const [moodBefore, setMoodBefore] = useState<number | undefined>(undefined);
  const [moodAfter, setMoodAfter] = useState<number | undefined>(undefined);
  const [copiedCard, setCopiedCard] = useState(false);

  useEffect(() => {
    if (todayMission) {
      setEvidence(todayMission.evidence || "");
      setMoodBefore(todayMission.moodBefore ?? undefined);
      setMoodAfter(todayMission.moodAfter ?? undefined);
    } else {
      setEvidence("");
      setMoodBefore(undefined);
      setMoodAfter(undefined);
    }
  }, [todayMission]);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const formatClockTime = (isoOrDate: Date | string | null | undefined) => {
    if (!isoOrDate) return null;
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Bangkok",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(isoOrDate));
    } catch {
      return null;
    }
  };

  const handleDrawClick = async () => {
    if (!isLoggedIn) {
      onLogin();
      return;
    }
    setFlipping(true);
    playSoundEffect("spin", settings.soundEnabled);
    if (!prefersReducedMotion()) {
      await new Promise((r) => setTimeout(r, 420));
    }
    await onDraw();
    playSoundEffect("reveal", settings.soundEnabled);
    setTimeout(() => setFlipping(false), 850);
  };

  const handleRerollClick = async () => {
    setFlipping(true);
    playSoundEffect("ticket", settings.soundEnabled);
    if (!prefersReducedMotion()) {
      await new Promise((r) => setTimeout(r, 380));
    }
    await onReroll();
    playSoundEffect("reveal", settings.soundEnabled);
    setTimeout(() => setFlipping(false), 850);
  };

  const isBossDay = todayMission ? todayMission.isBoss : dateInfo.isSunday;
  const isRedemptionDay = todayMission
    ? todayMission.isRedemption
    : profile.redemptionPending;

  // Mystery Card (Not drawn yet)
  if (!todayMission || !todayMission.idea) {
    return (
      <div className="space-y-5 sm:space-y-6">
        {isBossDay && (
          <div className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-gradient-to-r from-rose-500/15 via-amber-500/15 to-orange-500/15 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-600 text-white shadow-md">
              <Swords className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-[15px] font-bold leading-snug text-rose-700 dark:text-rose-300 sm:text-base">
                Thử Thách Boss Chủ Nhật — Nhân Đôi XP (2x)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Hôm nay là Chủ nhật! Hệ thống sẽ chọn một ý tưởng Khó hoặc Huyền
                thoại để bạn bứt phá với phần thưởng 2x XP.
              </p>
            </div>
          </div>
        )}

        {isRedemptionDay && !isBossDay && (
          <div className="flex items-start gap-3 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow-md">
              <RotateCcw className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-[15px] font-bold leading-snug text-sky-700 dark:text-sky-300 sm:text-base">
                Nhiệm Vụ Chuộc Lỗi — Nhẹ Nhàng Lấy Lại Nhịp
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Không sao khi bạn lỡ một nhịp hôm qua. Hôm nay sẽ là một ý
                tưởng ngắn 5–15 phút để bạn khởi động lại chuỗi kỷ luật!
              </p>
            </div>
          </div>
        )}

        <div className="perspective-1000 mx-auto w-full max-w-xl">
          <div
            className={`relative overflow-hidden rounded-3xl border border-violet-400/40 bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-5 text-center text-white shadow-2xl sm:p-8 ${
              flipping ? "animate-card-flip" : "animate-pulse-glow"
            }`}
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-md animate-float-slow sm:mb-5 sm:h-20 sm:w-20">
              {isBossDay ? (
                <Crown className="h-9 w-9 text-amber-400 sm:h-10 sm:w-10" />
              ) : (
                <Sparkles className="h-9 w-9 text-violet-300 sm:h-10 sm:w-10" />
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-200 sm:text-xs">
              Thẻ Bài Định Mệnh • {dateInfo.vietnameseDate}
            </span>

            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {isBossDay
                ? "Sẵn sàng đối đầu Boss Chủ Nhật?"
                : "Hôm nay bạn sẽ nâng cấp điều gì?"}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-slate-300 sm:text-sm">
              Mỗi ngày chỉ có 1 nhiệm vụ chính thức được chọn thông minh từ kho{" "}
              <strong className="text-white">
                {profile.totalCatalogIdeas.toLocaleString("vi-VN")}
              </strong>{" "}
              ý tưởng, không trùng lặp trong 180 ngày.
            </p>

            {!isLoggedIn && (
              <p className="mx-auto mt-4 max-w-md rounded-xl bg-white/10 px-3 py-2 text-sm font-medium text-violet-100">
                🔒 Đăng nhập bằng Google để rút thẻ và lưu tiến độ riêng của bạn.
                Thư viện 1.051 ý tưởng vẫn xem tự do.
              </p>
            )}

            <button
              type="button"
              disabled={busy}
              onClick={handleDrawClick}
              className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 px-6 py-3.5 font-display text-[15px] font-bold text-white shadow-lg shadow-fuchsia-500/30 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 transition sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              <Sparkles className="h-5 w-5 shrink-0" />
              {busy ? "Đang rút thẻ bài..." : "🎲 RANDOM IDEA HÔM NAY"}
            </button>

            {!isLoggedIn && (
              <div className="mt-3 flex justify-center">
                <LoginButton className="w-full sm:w-auto" />
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-300">
              <span>⚡ XP hôm nay: {profile.xpToday}</span>
              <span>🔥 Streak: {profile.currentStreak} ngày</span>
              <span>🎟️ Vé đổi: {profile.weeklyRerollTickets}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const idea = todayMission.idea;
  const category = CATEGORY_MAP[idea.categoryId];
  const diff = DIFFICULTY_META[idea.difficulty];
  const isCompleted = todayMission.status === "COMPLETED";
  const isFav = favoriteIds.includes(idea.id);

  const activeTitle = todayMission.isEasierVersion
    ? idea.easierVersion.title
    : idea.title;
  const activeDesc = todayMission.isEasierVersion
    ? idea.easierVersion.description
    : idea.description;
  const activeSteps = todayMission.isEasierVersion
    ? idea.easierVersion.steps
    : idea.steps;
  const activeMinutes = todayMission.isEasierVersion
    ? idea.easierVersion.estimatedMinutes
    : idea.estimatedMinutes;

  const doneStepsCount = todayMission.stepsCompleted.filter(Boolean).length;
  const stepPercent = Math.round((doneStepsCount / 3) * 100);
  const canComplete = doneStepsCount === 3 && evidence.trim().length > 0;

  const handleCopyShareCard = async () => {
    const shareText = [
      `🎯 1 NGÀY 1 IDEA — ${dateInfo.vietnameseDate}`,
      `✅ Nhiệm vụ hôm nay: ${activeTitle}`,
      `🏆 Danh mục: ${category.name} • +${todayMission.xpEarned} XP`,
      `🔥 Chuỗi kỷ luật: ${profile.currentStreak} ngày | Lv.${profile.levelInfo.level} (${profile.levelInfo.title})`,
      todayMission.evidence ? `📝 Bài học: "${todayMission.evidence}"` : "",
      `#1Ngay1Idea #CuocDoiThuViHonMoiNgay`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Status Banners */}
      {todayMission.isBoss && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-gradient-to-r from-rose-500/15 to-amber-500/15 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Swords className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <span className="font-display text-sm font-bold leading-snug text-rose-700 dark:text-rose-300">
              BOSS CHỦ NHẬT • Phần thưởng nhân đôi 2x XP
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-rose-600 px-2.5 py-0.5 text-xs font-bold text-white">
            +{todayMission.xpPotential} XP
          </span>
        </div>
      )}

      {todayMission.isRedemption && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-sm font-medium text-sky-700 dark:text-sky-300">
          <RotateCcw className="mt-0.5 h-5 w-5 shrink-0" />
          <span>
            Nhiệm vụ chuộc lỗi: Hoàn thành để mở khoá huy hiệu Đứng Dậy Sau Vấp
            Ngã và khởi động lại chuỗi ngày!
          </span>
        </div>
      )}

      {/* Main Mission Card */}
      <div
        className={`glass-card rounded-2xl p-4 transition sm:rounded-3xl sm:p-8 ${
          flipping ? "animate-card-flip" : ""
        }`}
      >
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${category.badgeBg}`}
            >
              <DynamicIcon name={category.icon} className="h-3.5 w-3.5" />
              {category.name}
            </span>

            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${diff.badgeClass}`}
            >
              {diff.label}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5" />
              {activeMinutes >= 60 ? "60+ phút" : `${activeMinutes} phút`}
            </span>

            {todayMission.isEasierVersion && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <Feather className="h-3.5 w-3.5" />
                Phiên bản nhẹ hơn
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-amber-500/15 border border-amber-500/30 px-3 py-1 font-display text-sm font-bold text-amber-600 dark:text-amber-400">
              +{todayMission.xpPotential} XP
            </span>
            <button
              type="button"
              onClick={() => onToggleFavorite(idea.id)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                isFav
                  ? "border-rose-500/40 bg-rose-500/15 text-rose-500"
                  : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-500"
              }`}
              title={isFav ? "Bỏ yêu thích" : "Lưu vào yêu thích"}
              aria-label={isFav ? "Bỏ yêu thích" : "Lưu vào yêu thích"}
            >
              <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <h2 className="mt-4 break-words font-display text-xl font-extrabold leading-snug text-slate-900 dark:text-white sm:mt-5 sm:text-3xl">
          {activeTitle}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {activeDesc}
        </p>

        {/* Why Good Box */}
        <div className="mt-4 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-3.5 dark:bg-violet-500/10 sm:mt-5 sm:p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            Vì sao điều này tốt cho bạn?
          </p>
          <p className="mt-1 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
            {idea.whyGood}
          </p>
        </div>

        {/* Action Toolbar: Easier Version & Weekly Reroll */}
        {!isCompleted && (
          <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              disabled={busy}
              onClick={() => onToggleEasier(!todayMission.isEasierVersion)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-[13px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition disabled:opacity-50 sm:w-auto sm:text-xs"
            >
              <Feather className="h-4 w-4 shrink-0" />
              {todayMission.isEasierVersion
                ? `Quay lại bản chuẩn (${idea.xp * (todayMission.isBoss ? 2 : 1)} XP)`
                : `Khó quá → đổi phiên bản dễ hơn (${idea.easierVersion.estimatedMinutes}p • ${idea.easierVersion.xp * (todayMission.isBoss ? 2 : 1)} XP)`}
            </button>

            <button
              type="button"
              disabled={busy || profile.weeklyRerollTickets <= 0}
              onClick={handleRerollClick}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2.5 text-[13px] font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 transition disabled:opacity-40 disabled:cursor-not-allowed sm:w-auto sm:text-xs"
            >
              <RefreshCw className="h-4 w-4 shrink-0" />
              Đổi nhiệm vụ khác
              <span className="inline-flex items-center gap-0.5 rounded-md bg-sky-600/20 px-1.5 py-0.5 text-[11px]">
                <Ticket className="h-3 w-3" /> {profile.weeklyRerollTickets}
              </span>
            </button>

            {todayMission.status === "PENDING" && (
              <button
                type="button"
                disabled={busy}
                onClick={() => onStart(moodBefore)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3.5 py-2.5 text-[13px] font-bold text-white dark:text-slate-900 hover:opacity-90 transition sm:w-auto sm:text-xs"
              >
                Bắt đầu thực hiện
              </button>
            )}
          </div>
        )}

        {/* 3 Actionable Steps */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              3 bước thực hiện ({doneStepsCount}/3 • {stepPercent}%)
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {todayMission.status === "COMPLETED"
                ? `Đã hoàn tất${formatClockTime(todayMission.completedAt) ? ` lúc ${formatClockTime(todayMission.completedAt)}` : ""}`
                : todayMission.status === "IN_PROGRESS"
                ? `Đang thực hiện${formatClockTime(todayMission.startedAt) ? ` (bắt đầu ${formatClockTime(todayMission.startedAt)})` : ""}`
                : "Chờ bắt đầu"}
            </span>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${stepPercent}%` }}
            />
          </div>

          <div className="mt-3 space-y-2.5">
            {activeSteps.map((stepText, idx) => {
              const checked = todayMission.stepsCompleted[idx] ?? false;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={busy || isCompleted}
                  onClick={() => {
                    if (!isLoggedIn) {
                      onLogin();
                      return;
                    }
                    playSoundEffect("tick", settings.soundEnabled);
                    onToggleStep(idx);
                  }}
                  className={`flex min-h-[56px] w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                    checked
                      ? "border-emerald-500/40 bg-emerald-500/10 text-slate-900 dark:text-white"
                      : "border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 hover:border-violet-400"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition ${
                      checked
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 dark:border-slate-600 text-slate-500"
                    }`}
                  >
                    {checked ? <Check className="h-4 w-4" /> : idx + 1}
                  </span>
                  <span
                    className={`break-words text-[15px] leading-relaxed ${
                      checked ? "line-through opacity-75" : ""
                    }`}
                  >
                    {stepText}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focus Timer (when not completed) */}
        {!isCompleted && (
          <div className="mt-6">
            <FocusTimer
              defaultMinutes={activeMinutes}
              soundEnabled={settings.soundEnabled}
            />
          </div>
        )}

        {/* Mood Check-in & Evidence Completion Form */}
        {!isCompleted ? (
          <div className="mt-6 space-y-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 p-4 dark:bg-slate-900/50 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[13px] font-semibold text-slate-600 dark:text-slate-300">
                  Tâm trạng trước khi làm
                </p>
                <div className="mt-2 flex gap-1.5">
                  {MOODS.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMoodBefore(m.value)}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border py-2 text-center transition ${
                        moodBefore === m.value
                          ? "border-violet-500 bg-violet-500/15"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 opacity-75 hover:opacity-100"
                      }`}
                      title={m.label}
                      aria-label={m.label}
                    >
                      <span className="text-lg">{m.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[13px] font-semibold text-slate-600 dark:text-slate-300">
                  Tâm trạng sau khi làm
                </p>
                <div className="mt-2 flex gap-1.5">
                  {MOODS.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMoodAfter(m.value)}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border py-2 text-center transition ${
                        moodAfter === m.value
                          ? "border-emerald-500 bg-emerald-500/15"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 opacity-75 hover:opacity-100"
                      }`}
                      title={m.label}
                      aria-label={m.label}
                    >
                      <span className="text-lg">{m.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="mission-evidence"
                className="block text-[13px] font-semibold text-slate-600 dark:text-slate-300"
              >
                Bằng chứng / Bài học hôm nay <span className="text-rose-500">*</span>{" "}
                <span className="font-normal text-slate-400">(Bắt buộc ít nhất 1 dòng)</span>
              </label>
              <textarea
                id="mission-evidence"
                rows={2}
                value={evidence}
                onChange={(e) => setEvidence(e.target.value)}
                placeholder="Ví dụ: Đã chạy bộ 20 phút quanh công viên, cảm thấy đầu óc cực kỳ nhẹ nhàng..."
                className="mt-1.5 min-h-[88px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-base outline-none focus:border-violet-500"
              />
            </div>

            {!canComplete && (
              <p className="text-[13px] font-medium text-amber-600 dark:text-amber-400">
                ⚠️ Cần tick đủ 3/3 bước ({doneStepsCount}/3) và viết ít nhất 1 dòng bằng chứng để mở khoá nút hoàn thành.
              </p>
            )}

            <button
              type="button"
              disabled={busy || !canComplete}
              onClick={() =>
                onComplete({
                  evidence,
                  moodBefore,
                  moodAfter,
                })
              }
              className="sticky bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-20 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-4 font-display text-[15px] font-bold text-white shadow-lg shadow-emerald-500/25 hover:brightness-105 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition sm:text-base md:static"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              {busy
                ? "Đang ghi nhận..."
                : `Hoàn Thành Nhiệm Vụ (+${todayMission.xpPotential} XP)`}
            </button>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display text-lg font-bold leading-snug text-emerald-800 dark:text-emerald-300">
                    Nhiệm vụ hôm nay đã hoàn thành!
                  </h4>
                  <p className="text-xs text-emerald-700/80 dark:text-emerald-400/80">
                    Đã nhận +{todayMission.xpEarned} XP • Chuỗi hiện tại:{" "}
                    {profile.currentStreak} ngày
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={handleCopyShareCard}
                  className="min-h-[44px] rounded-xl bg-violet-600 px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-violet-500 transition sm:text-xs"
                >
                  {copiedCard ? "Đã copy thẻ thành tích ✓" : "Copy thẻ thành tích hôm nay"}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("journal")}
                  className="min-h-[44px] rounded-xl bg-white dark:bg-slate-800 px-3.5 py-2 text-[13px] font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 sm:text-xs"
                >
                  Viết Nhật Ký Hôm Nay
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("free")}
                  className="min-h-[44px] rounded-xl bg-emerald-600 px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-emerald-500 sm:text-xs"
                >
                  Chơi Thêm Random Tự Do
                </button>
              </div>
            </div>

            {(todayMission.evidence ||
              todayMission.moodBefore ||
              todayMission.moodAfter) && (
              <div className="mt-4 space-y-1 border-t border-emerald-500/20 pt-3 text-sm text-slate-700 dark:text-slate-200">
                {todayMission.evidence && (
                  <p className="break-words">
                    <span className="font-semibold">Ghi chú:</span>{" "}
                    {todayMission.evidence}
                  </p>
                )}
                {(todayMission.moodBefore || todayMission.moodAfter) && (
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Tâm trạng:{" "}
                    {todayMission.moodBefore
                      ? MOODS[todayMission.moodBefore - 1]?.emoji
                      : "—"}{" "}
                    →{" "}
                    {todayMission.moodAfter
                      ? MOODS[todayMission.moodAfter - 1]?.emoji
                      : "—"}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
