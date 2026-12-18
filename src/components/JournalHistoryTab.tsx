"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  HeartHandshake,
  History,
  Lightbulb,
  Save,
  XCircle,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { formatVietnameseDate } from "@/lib/date";
import type { AppState, HydratedDailyMission } from "@/types/appState";
import { MissionDetailModal } from "./MissionDetailModal";

const MOOD_EMOJI: Record<number, string> = {
  1: "😫",
  2: "😕",
  3: "😐",
  4: "🙂",
  5: "🤩",
};

interface JournalHistoryTabProps {
  state: AppState;
  busy: boolean;
  onSaveJournal: (
    gratitude: string,
    lesson: string,
    dateKey?: string
  ) => Promise<void>;
}

export function JournalHistoryTab({
  state,
  busy,
  onSaveJournal,
}: JournalHistoryTabProps) {
  const { dateInfo, journals, history } = state;

  const [selectedDateKey, setSelectedDateKey] = useState<string>(dateInfo.dateKey);
  const [calendarMonth, setCalendarMonth] = useState<{ year: number; month: number }>(
    () => {
      const [y, m] = dateInfo.dateKey.split("-").map(Number);
      return { year: y, month: m };
    }
  );
  const [selectedMission, setSelectedMission] =
    useState<HydratedDailyMission | null>(null);

  useEffect(() => {
    setSelectedDateKey(dateInfo.dateKey);
    const [y, m] = dateInfo.dateKey.split("-").map(Number);
    setCalendarMonth({ year: y, month: m });
  }, [dateInfo.dateKey]);

  const journalByDate = useMemo(
    () => new Map(journals.map((j) => [j.dateKey, j])),
    [journals]
  );
  const missionByDate = useMemo(
    () => new Map(history.map((m) => [m.dateKey, m])),
    [history]
  );

  const activeJournal = journalByDate.get(selectedDateKey);
  const activeDateMission = missionByDate.get(selectedDateKey) ?? null;

  const [gratitude, setGratitude] = useState(activeJournal?.gratitude ?? "");
  const [lesson, setLesson] = useState(activeJournal?.lesson ?? "");
  const [savedNotice, setSavedNotice] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<
    "ALL" | "COMPLETED" | "MISSED"
  >("ALL");

  useEffect(() => {
    setGratitude(activeJournal?.gratitude ?? "");
    setLesson(activeJournal?.lesson ?? "");
  }, [activeJournal?.gratitude, activeJournal?.lesson, selectedDateKey]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveJournal(gratitude, lesson, selectedDateKey);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const shiftMonth = (delta: number) => {
    setCalendarMonth((prev) => {
      const dt = new Date(Date.UTC(prev.year, prev.month - 1 + delta, 1));
      return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1 };
    });
  };

  const calendarCells = useMemo(() => {
    const firstDay = new Date(
      Date.UTC(calendarMonth.year, calendarMonth.month - 1, 1)
    );
    const daysInMonth = new Date(
      Date.UTC(calendarMonth.year, calendarMonth.month, 0)
    ).getUTCDate();
    // Monday = 0, ..., Sunday = 6
    const leadingBlanks = (firstDay.getUTCDay() + 6) % 7;
    const cells: (null | { dateKey: string; dayNum: number })[] = [];
    for (let i = 0; i < leadingBlanks; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const dk = `${calendarMonth.year}-${String(calendarMonth.month).padStart(
        2,
        "0"
      )}-${String(d).padStart(2, "0")}`;
      cells.push({ dateKey: dk, dayNum: d });
    }
    return cells;
  }, [calendarMonth]);

  const filteredHistory = history.filter((m) => {
    if (historyFilter === "COMPLETED") return m.status === "COMPLETED";
    if (historyFilter === "MISSED") return m.status === "MISSED";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Today's / Selected Day's Reflection Journal + Calendar */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="glass-card min-w-0 rounded-2xl p-4 space-y-4 sm:rounded-3xl sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex flex-wrap items-center gap-2 font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                <BookOpen className="h-6 w-6 text-violet-500" />{" "}
                {selectedDateKey === dateInfo.dateKey
                  ? "Nhật Ký Hôm Nay"
                  : "Xem & Sửa Nhật Ký"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {formatVietnameseDate(selectedDateKey)} • Ghi lại 1 điều biết ơn &amp;
                1 bài học nhỏ mỗi ngày.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {selectedDateKey !== dateInfo.dateKey && (
                <button
                  type="button"
                  onClick={() => setSelectedDateKey(dateInfo.dateKey)}
                  className="min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1 text-[13px] font-semibold hover:border-violet-500"
                >
                  Về hôm nay
                </button>
              )}
              {savedNotice && (
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Đã lưu nhật ký ✓
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <HeartHandshake className="h-4 w-4" /> Điều biết ơn
              </label>
              <textarea
                rows={4}
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
                placeholder="Hôm nay mình biết ơn điều gì hoặc ai đã giúp mình mỉm cười?"
                className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-base outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" /> Bài học / Nhận thức mới
              </label>
              <textarea
                rows={4}
                value={lesson}
                onChange={(e) => setLesson(e.target.value)}
                placeholder="Mình vừa học được điều gì về bản thân hoặc công việc?"
                className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-base outline-none focus:border-violet-500"
              />
            </div>
          </div>

          {activeDateMission && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 px-4 py-2.5 text-xs">
              <span className="min-w-0 flex-1 basis-52 text-slate-600 dark:text-slate-300">
                Nhiệm vụ ngày:{" "}
                <strong className="text-slate-900 dark:text-white">
                  {activeDateMission.idea
                    ? activeDateMission.isEasierVersion
                      ? activeDateMission.idea.easierVersion.title
                      : activeDateMission.idea.title
                    : "Chưa rút thẻ (Bỏ lỡ)"}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedMission(activeDateMission)}
                className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-violet-600 dark:text-violet-400 hover:underline"
              >
                <Eye className="h-3.5 w-3.5" /> Xem chi tiết
              </button>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={busy || (!gratitude.trim() && !lesson.trim())}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-5 py-2.5 text-[15px] font-bold text-white hover:bg-violet-500 disabled:opacity-50 transition sm:w-auto"
            >
              <Save className="h-4 w-4" />
              Lưu Nhật Ký
            </button>
          </div>
        </form>

        {/* Calendar Review */}
        <div className="glass-card min-w-0 rounded-2xl p-4 sm:rounded-3xl sm:p-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              <CalendarDays className="h-5 w-5 text-cyan-500" /> Lịch Nhật Ký
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:border-violet-500"
                title="Tháng trước"
                aria-label="Tháng trước"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[92px] text-center text-xs font-bold text-slate-700 dark:text-slate-200">
                Tháng {calendarMonth.month}/{calendarMonth.year}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:border-violet-500"
                title="Tháng sau"
                aria-label="Tháng sau"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-400 mb-1.5">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} />;
              const hasJournal = journalByDate.has(cell.dateKey);
              const mission = missionByDate.get(cell.dateKey);
              const isSelected = cell.dateKey === selectedDateKey;
              const isToday = cell.dateKey === dateInfo.dateKey;
              const isFuture = cell.dateKey > dateInfo.dateKey;

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  disabled={isFuture}
                  onClick={() => setSelectedDateKey(cell.dateKey)}
                  className={`relative flex min-h-[42px] flex-col items-center justify-center rounded-xl border text-xs font-semibold transition sm:aspect-square sm:min-h-0 ${
                    isSelected
                      ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                      : isToday
                      ? "border-violet-400 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                      : mission?.status === "COMPLETED"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : mission?.status === "MISSED"
                      ? "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                      : isFuture
                      ? "border-transparent text-slate-300 dark:text-slate-700 cursor-not-allowed"
                      : "border-slate-200/70 dark:border-slate-800 hover:border-violet-400"
                  }`}
                >
                  <span>{cell.dayNum}</span>
                  {hasJournal && (
                    <span
                      className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-white" : "bg-cyan-500"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-[11px] text-slate-400">
            Chấm xanh dương: có nhật ký • Xanh lá: hoàn thành • Đỏ: bỏ lỡ. Bấm vào
            ngày bất kỳ để xem lại.
          </p>
        </div>
      </div>

      {/* Past Journal Entries */}
      {journals.length > 0 && (
        <div className="glass-card rounded-2xl p-4 sm:rounded-3xl sm:p-6">
          <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white mb-4 sm:text-lg">
            <CalendarDays className="h-5 w-5 text-cyan-500" /> Các Trang Nhật Ký
            Đã Viết ({journals.length})
          </h3>
          <div className="space-y-3">
            {journals.map((j) => (
              <button
                key={j.dateKey}
                type="button"
                onClick={() => setSelectedDateKey(j.dateKey)}
                className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 p-4 hover:border-violet-400 transition"
              >
                <p className="text-xs font-bold text-violet-600 dark:text-violet-400">
                  {formatVietnameseDate(j.dateKey)}
                </p>
                <div className="mt-2 grid gap-3 sm:grid-cols-2 text-[15px] sm:text-sm">
                  {j.gratitude && (
                    <div>
                      <span className="text-xs font-semibold text-rose-500">
                        Biết ơn:
                      </span>
                      <p className="mt-0.5 text-slate-700 dark:text-slate-200">
                        {j.gratitude}
                      </p>
                    </div>
                  )}
                  {j.lesson && (
                    <div>
                      <span className="text-xs font-semibold text-amber-500">
                        Bài học:
                      </span>
                      <p className="mt-0.5 text-slate-700 dark:text-slate-200">
                        {j.lesson}
                      </p>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Daily Mission History */}
      <div className="glass-card rounded-2xl p-4 sm:rounded-3xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              <History className="h-5 w-5 text-emerald-500" /> Lịch Sử Nhiệm Vụ
              Hàng Ngày ({filteredHistory.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bấm vào từng ngày để xem lại đầy đủ ý tưởng, 3 bước, bằng chứng và cảm xúc.
            </p>
          </div>

          <div className="flex gap-1.5 text-xs">
            {(
              [
                ["ALL", "Tất cả"],
                ["COMPLETED", "Hoàn thành"],
                ["MISSED", "Bỏ lỡ"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setHistoryFilter(k)}
                className={`min-h-[44px] rounded-xl px-3 py-1.5 font-semibold transition ${
                  historyFilter === k
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredHistory.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Chưa có lịch sử nhiệm vụ nào trong mục này.
          </p>
        ) : (
          <div className="space-y-2.5">
            {filteredHistory.map((m) => {
              const cat = m.idea ? CATEGORY_MAP[m.idea.categoryId] : null;
              const title = m.idea
                ? m.isEasierVersion
                  ? m.idea.easierVersion.title
                  : m.idea.title
                : "Chưa rút nhiệm vụ trong ngày";
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMission(m)}
                  className="flex w-full flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 p-4 text-left hover:border-violet-400 transition"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-slate-500 dark:text-slate-400">
                        {formatVietnameseDate(m.dateKey)}
                      </span>
                      {cat && (
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${cat.badgeBg}`}
                        >
                          {cat.name}
                        </span>
                      )}
                      {m.isBoss && (
                        <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-bold text-rose-600 dark:text-rose-400">
                          Boss 2x
                        </span>
                      )}
                      {m.isRedemption && (
                        <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] font-bold text-sky-600 dark:text-sky-400">
                          Chuộc lỗi
                        </span>
                      )}
                    </div>

                    <p className="font-display font-bold text-slate-900 dark:text-white">
                      {title}
                    </p>

                    {m.evidence && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        “{m.evidence}”
                      </p>
                    )}

                    {(m.moodBefore || m.moodAfter) && (
                      <p className="text-xs text-slate-500">
                        Tâm trạng:{" "}
                        {m.moodBefore ? MOOD_EMOJI[m.moodBefore] : "—"} →{" "}
                        {m.moodAfter ? MOOD_EMOJI[m.moodAfter] : "—"}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {m.status === "COMPLETED" ? (
                      <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" /> +{m.xpEarned} XP
                      </span>
                    ) : m.status === "MISSED" ? (
                      <span className="inline-flex items-center gap-1 rounded-xl bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                        <XCircle className="h-4 w-4" /> Bỏ lỡ
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-xl bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                        <Clock className="h-4 w-4" /> Đang mở
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <MissionDetailModal
        mission={selectedMission}
        onClose={() => setSelectedMission(null)}
      />
    </div>
  );
}
