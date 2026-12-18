"use client";

import { useEffect, useState } from "react";
import { BellRing, Pause, Play, RotateCcw, Timer } from "lucide-react";
import { playSoundEffect } from "@/lib/sound";

interface FocusTimerProps {
  defaultMinutes: number;
  soundEnabled: boolean;
}

export function FocusTimer({ defaultMinutes, soundEnabled }: FocusTimerProps) {
  const [totalSeconds, setTotalSeconds] = useState(defaultMinutes * 60);
  const [remainingSeconds, setRemainingSeconds] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setTotalSeconds(defaultMinutes * 60);
    setRemainingSeconds(defaultMinutes * 60);
    setRunning(false);
    setFinished(false);
  }, [defaultMinutes]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          playSoundEffect("timer", soundEnabled);
          if (
            typeof window !== "undefined" &&
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            new Notification("1 NGÀY 1 IDEA — Hết giờ tập trung!", {
              body: "Phiên Focus Timer đã hoàn tất. Hãy đánh dấu bước thực hiện nhé!",
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, soundEnabled]);

  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const progress =
    totalSeconds > 0
      ? Math.round(((totalSeconds - remainingSeconds) / totalSeconds) * 100)
      : 0;

  const setPreset = (minutes: number) => {
    setRunning(false);
    setFinished(false);
    setTotalSeconds(minutes * 60);
    setRemainingSeconds(minutes * 60);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
            <Timer className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
              Đồng hồ tập trung (Pomodoro)
            </p>
            <p className="font-display text-2xl font-bold tabular-nums">
              {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setFinished(false);
              if (remainingSeconds === 0) setRemainingSeconds(totalSeconds);
              setRunning((r) => !r);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500 transition"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Tạm dừng" : remainingSeconds === 0 ? "Chạy lại" : "Bắt đầu"}
          </button>
          <button
            type="button"
            onClick={() => setPreset(Math.max(1, Math.round(totalSeconds / 60)))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            title="Đặt lại đồng hồ"
            aria-label="Đặt lại đồng hồ"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {finished && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          <span className="flex items-center gap-1.5">
            <BellRing className="h-4 w-4 shrink-0" /> Hết giờ tập trung! Tuyệt vời, hãy đánh dấu bước đã làm nhé.
          </span>
          <button
            type="button"
            onClick={() => setFinished(false)}
            className="min-h-[44px] shrink-0 px-2 underline"
          >
            Ẩn
          </button>
        </div>
      )}

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
        <span className="mr-1 text-slate-500 dark:text-slate-400">Nhanh:</span>
        {[5, 15, 25, 50, 60].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setPreset(m)}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2 py-1 text-[13px] font-medium transition ${
              totalSeconds === m * 60
                ? "bg-violet-600 text-white"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-violet-400"
            }`}
          >
            {m}p
          </button>
        ))}
      </div>
    </div>
  );
}
