"use client";

import { useRef, useState } from "react";
import {
  Bell,
  CalendarClock,
  Download,
  FastForward,
  FlaskConical,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { CATEGORIES, DIFFICULTY_META } from "@/data/categories";
import type { AppState } from "@/types/appState";
import type { CategoryId, Difficulty } from "@/types/idea";
import { DynamicIcon } from "./CategoryIcon";

interface SettingsTabProps {
  state: AppState;
  busy: boolean;
  onUpdateSettings: (patch: Partial<AppState["settings"]>) => Promise<void>;
  onSimulateDay: (
    action: "next_day" | "next_sunday" | "skip_day" | "reset_today"
  ) => Promise<void>;
  onImportBackup: (jsonData: unknown) => Promise<void>;
  onResetAll: () => Promise<void>;
}

export function SettingsTab({
  state,
  busy,
  onUpdateSettings,
  onSimulateDay,
  onImportBackup,
  onResetAll,
}: SettingsTabProps) {
  const { settings, dateInfo } = state;
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notifStatus, setNotifStatus] = useState<string>(
    typeof window !== "undefined" && "Notification" in window
      ? Notification.permission
      : "unsupported"
  );

  const togglePriorityCategory = (id: CategoryId) => {
    const exists = settings.priorityCategories.includes(id);
    if (!exists && settings.priorityCategories.length >= 3) {
      return;
    }
    const next = exists
      ? settings.priorityCategories.filter((c) => c !== id)
      : [...settings.priorityCategories, id];
    onUpdateSettings({ priorityCategories: next });
  };

  const handleExportJson = async () => {
    try {
      const res = await fetch("/api/dev/backup");
      if (!res.ok) throw new Error("Không thể xuất dữ liệu.");
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `one-day-one-idea-backup-${dateInfo.dateKey}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setBackupNotice("Đã xuất file sao lưu JSON thành công!");
      setTimeout(() => setBackupNotice(null), 3000);
    } catch {
      setBackupNotice("Xuất dữ liệu thất bại.");
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await onImportBackup(parsed);
      setBackupNotice("Đã khôi phục dữ liệu từ file JSON!");
      setTimeout(() => setBackupNotice(null), 3000);
    } catch {
      setBackupNotice("File JSON không hợp lệ hoặc bị lỗi.");
    } finally {
      e.target.value = "";
    }
  };

  const requestNotification = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setNotifStatus("unsupported");
      return;
    }
    const perm = await Notification.requestPermission();
    setNotifStatus(perm);
    if (perm === "granted") {
      new Notification("One Day One Idea", {
        body: "Thông báo nhắc nhở hàng ngày đã sẵn sàng!",
      });
    }
  };

  const testNotification = () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission === "granted") {
      new Notification("Nhắc nhở One Day One Idea", {
        body: "Đã đến giờ thực hiện ý tưởng nâng cấp bản thân hôm nay!",
      });
    } else {
      requestNotification();
    }
  };

  return (
    <div className="space-y-6">
      {/* Personalization Preferences */}
      <div className="glass-card rounded-2xl p-4 space-y-6 sm:rounded-3xl sm:p-6">
        <div>
          <h2 className="flex flex-wrap items-center gap-2 font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
            <Sliders className="h-6 w-6 text-violet-500" /> Cá Nhân Hoá Nhiệm Vụ
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Tuỳ chỉnh lĩnh vực ưu tiên (tăng 3x xác suất xuất hiện), độ khó và
            thời lượng tối đa cho nhiệm vụ ngày.
          </p>
        </div>

        {/* Priority Categories */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
            Chọn tối đa 3 danh mục ưu tiên ({settings.priorityCategories.length}/3 đã chọn)
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const selected = settings.priorityCategories.includes(cat.id);
              const limitReached = !selected && settings.priorityCategories.length >= 3;
              return (
                <button
                  key={cat.id}
                  type="button"
                  disabled={busy || limitReached}
                  onClick={() => togglePriorityCategory(cat.id)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-[13px] font-semibold transition ${
                    selected
                      ? "border-violet-500 bg-violet-600 text-white shadow-sm"
                      : limitReached
                      ? "border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30 text-slate-400 opacity-50 cursor-not-allowed"
                      : "border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-violet-400"
                  }`}
                >
                  <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Max Difficulty & Duration */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Độ khó tối đa ngày thường
            </label>
            <select
              value={settings.maxDifficulty}
              disabled={busy}
              onChange={(e) =>
                onUpdateSettings({
                  maxDifficulty: e.target.value as Difficulty,
                })
              }
              className="min-h-[48px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-base font-medium outline-none sm:text-sm"
            >
              {(["De", "Vua", "Kho", "HuyenThoai"] as Difficulty[]).map((d) => (
                <option key={d} value={d}>
                  {DIFFICULTY_META[d].label} (≤ {DIFFICULTY_META[d].xp} XP)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Thời gian tối đa mỗi ngày
            </label>
            <select
              value={settings.maxMinutes}
              disabled={busy}
              onChange={(e) =>
                onUpdateSettings({ maxMinutes: Number(e.target.value) })
              }
              className="min-h-[48px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-base font-medium outline-none sm:text-sm"
            >
              <option value={5}>Tối đa 5 phút</option>
              <option value={15}>Tối đa 15 phút</option>
              <option value={30}>Tối đa 30 phút</option>
              <option value={60}>Tối đa 60 phút (Tất cả)</option>
            </select>
          </div>
        </div>

        {/* Experience Toggles */}
        <div className="grid gap-3 sm:grid-cols-3 pt-2">
          {(
            [
              ["soundEnabled", "Âm thanh hiệu ứng", settings.soundEnabled],
              ["effectsEnabled", "Pháo hoa chúc mừng", settings.effectsEnabled],
              ["darkMode", "Giao diện tối (Dark)", settings.darkMode],
            ] as const
          ).map(([key, label, checked]) => (
            <button
              key={key}
              type="button"
              onClick={() => onUpdateSettings({ [key]: !checked })}
              className={`flex min-h-[52px] items-center justify-between gap-2 rounded-2xl border p-3.5 text-[15px] font-semibold transition ${
                checked
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              <span>{label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  checked
                    ? "bg-violet-600 text-white"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-500"
                }`}
              >
                {checked ? "BẬT" : "TẮT"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Daily Reminders */}
      <div className="glass-card rounded-2xl p-4 space-y-4 sm:rounded-3xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              <Bell className="h-5 w-5 text-amber-500" /> Nhắc Nhở 3 Khung Giờ
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Trạng thái quyền thông báo trình duyệt:{" "}
              <strong>{notifStatus}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={requestNotification}
              className="min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-[13px] font-semibold hover:border-violet-500"
            >
              Cấp quyền thông báo
            </button>
            <button
              type="button"
              onClick={testNotification}
              className="min-h-[44px] rounded-xl bg-amber-500 px-3 py-2 text-[13px] font-bold text-white hover:bg-amber-400"
            >
              Gửi thử ngay
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {(
            [
              ["morningReminder", "Buổi sáng (Rút thẻ)", settings.morningReminder],
              ["noonReminder", "Buổi trưa (Nhắc nhẹ)", settings.noonReminder],
              ["eveningReminder", "Buổi tối (Tổng kết)", settings.eveningReminder],
            ] as const
          ).map(([key, label, val]) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                {label}
              </label>
              <input
                type="time"
                value={val}
                onChange={(e) => onUpdateSettings({ [key]: e.target.value })}
                className="min-h-[48px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-base outline-none sm:text-sm"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Day Simulation & Testing Lab */}
      <div className="glass-card rounded-2xl p-4 space-y-4 border-amber-500/30 sm:rounded-3xl sm:p-6">
        <div>
          <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            <FlaskConical className="h-5 w-5 text-amber-500" /> Phòng Thí Nghiệm
            & Mô Phỏng Ngày
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Ngày hiện tại của hệ thống:{" "}
            <strong className="text-slate-800 dark:text-slate-200">
              {dateInfo.vietnameseDate} ({dateInfo.dateKey})
            </strong>
            {dateInfo.isSimulated ? " (Đang mô phỏng)" : " (Thời gian thực GMT+7)"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => onSimulateDay("next_day")}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-[13px] font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/20"
          >
            <FastForward className="h-4 w-4" /> +1 Ngày tiếp theo
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => onSimulateDay("next_sunday")}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-[13px] font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20"
          >
            <Sparkles className="h-4 w-4" /> Nhảy tới Chủ Nhật (Boss 2x)
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => onSimulateDay("skip_day")}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-[13px] font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-500/20"
          >
            <CalendarClock className="h-4 w-4" /> Giả lập bỏ lỡ 1 ngày (Chuộc lỗi)
          </button>

          {dateInfo.isSimulated && (
            <button
              type="button"
              disabled={busy}
              onClick={() => onSimulateDay("reset_today")}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-[13px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
            >
              <RotateCcw className="h-4 w-4" /> Quay về ngày thực tế
            </button>
          )}
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Sao lưu &amp; Khôi phục dữ liệu (JSON)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {backupNotice ?? "Xuất toàn bộ tiến độ, lịch sử, nhật ký và cài đặt ra file JSON."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={handleExportJson}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-[13px] font-semibold hover:border-violet-500"
            >
              <Download className="h-4 w-4" /> Xuất JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-[13px] font-semibold hover:border-violet-500"
            >
              <Upload className="h-4 w-4" /> Nhập JSON
            </button>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Muốn bắt đầu lại từ đầu (Level 1, 0 XP, 0 Streak)?
          </p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-rose-500/30 px-3.5 py-2 text-[13px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
            >
              <Trash2 className="h-4 w-4" /> Đặt lại toàn bộ dữ liệu
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  await onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[44px] rounded-xl bg-rose-600 px-3.5 py-2 text-[13px] font-bold text-white hover:bg-rose-500"
              >
                Xác nhận xoá hết
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-[13px] font-semibold"
              >
                Huỷ
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
