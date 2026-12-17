"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Compass,
  Dices,
  Library,
  Settings,
  Sparkles,
  Trophy,
} from "lucide-react";
import { triggerCelebrationConfetti } from "@/lib/confetti";
import { playSoundEffect } from "@/lib/sound";
import type { AppState, CompletionReward } from "@/types/appState";
import type { MoodPreset } from "@/types/idea";
import { DailyQuestTab } from "./DailyQuestTab";
import { FreeRandomTab } from "./FreeRandomTab";
import { JournalHistoryTab } from "./JournalHistoryTab";
import { LibraryTab } from "./LibraryTab";
import { RewardModal } from "./RewardModal";
import { RpgDashboardTab } from "./RpgDashboardTab";
import { SettingsTab } from "./SettingsTab";
import { TopBar } from "./TopBar";

type TabId = "today" | "free" | "library" | "rpg" | "journal" | "settings";

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: typeof Sparkles }[] = [
  { id: "today", label: "Hôm nay", shortLabel: "Hôm nay", icon: Sparkles },
  { id: "free", label: "Random Tự Do", shortLabel: "Random", icon: Dices },
  { id: "library", label: "Thư viện 1.000+", shortLabel: "Thư viện", icon: Library },
  { id: "rpg", label: "Hành trình RPG", shortLabel: "RPG", icon: Trophy },
  { id: "journal", label: "Nhật ký & Lịch sử", shortLabel: "Nhật ký", icon: BookOpen },
  { id: "settings", label: "Cài đặt", shortLabel: "Cài đặt", icon: Settings },
];

export function AppShell({ initialState }: { initialState: AppState }) {
  const [state, setState] = useState<AppState>(initialState);
  const [activeTab, setActiveTab] = useState<TabId>("today");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reward, setReward] = useState<CompletionReward | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.settings.darkMode);
  }, [state.settings.darkMode]);

  // Browser reminder scheduler (checks every 30s)
  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    const checkReminders = () => {
      if (Notification.permission !== "granted") return;
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;
      const slots: [string, string, string][] = [
        ["morning", state.settings.morningReminder, "Chào buổi sáng! Rút thẻ ý tưởng hôm nay nhé."],
        ["noon", state.settings.noonReminder, "Nghỉ trưa một chút và kiểm tra tiến độ 3 bước hôm nay!"],
        ["evening", state.settings.eveningReminder, "Buổi tối rồi! Hoàn thành nhiệm vụ & ghi nhật ký biết ơn thôi."],
      ];
      for (const [slot, target, msg] of slots) {
        if (hhmm === target) {
          const storageKey = `odoi_notif_${state.dateInfo.dateKey}_${slot}`;
          if (!localStorage.getItem(storageKey)) {
            localStorage.setItem(storageKey, "1");
            new Notification("One Day One Idea", { body: msg });
          }
        }
      }
    };
    const id = setInterval(checkReminders, 30000);
    return () => clearInterval(id);
  }, [
    state.dateInfo.dateKey,
    state.settings.morningReminder,
    state.settings.noonReminder,
    state.settings.eveningReminder,
  ]);

  async function postApi<T = AppState>(url: string, body?: unknown): Promise<T | null> {
    setBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = (await res.json()) as T & { error?: string };
      if (!res.ok) {
        throw new Error(json.error || "Yêu cầu thất bại.");
      }
      return json;
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Không thể kết nối máy chủ."
      );
      return null;
    } finally {
      setBusy(false);
    }
  }

  const handleStateAction = async (url: string, body?: unknown) => {
    const next = await postApi<AppState>(url, body);
    if (next) setState(next);
  };

  const handleCompleteAction = async (url: string, body?: unknown) => {
    const res = await postApi<
      CompletionReward & { state: AppState }
    >(url, body);
    if (res) {
      setState(res.state);
      playSoundEffect("complete", res.state.settings.soundEnabled);
      triggerCelebrationConfetti(res.state.settings.effectsEnabled);
      setReward({
        xpAwarded: res.xpAwarded,
        leveledUp: res.leveledUp,
        newLevel: res.newLevel,
        newlyUnlockedIds: res.newlyUnlockedIds,
      });
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-12">
      <TopBar
        state={state}
        onToggleSetting={(key, value) =>
          handleStateAction("/api/settings", { [key]: value })
        }
      />

      {/* Desktop Navigation */}
      <nav className="mx-auto mt-5 hidden max-w-6xl px-4 md:block">
        <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-1.5 backdrop-blur-md shadow-sm">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Error Toast */}
      {errorMsg && (
        <div className="mx-auto mt-4 max-w-6xl px-4">
          <div className="flex items-center justify-between rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300">
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="text-xs font-bold underline"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto mt-5 max-w-6xl px-4">
        {activeTab === "today" && (
          <DailyQuestTab
            state={state}
            busy={busy}
            onDraw={() => handleStateAction("/api/daily/draw")}
            onReroll={() => handleStateAction("/api/daily/reroll")}
            onToggleEasier={(useEasier) =>
              handleStateAction("/api/daily/easier", { useEasier })
            }
            onStart={(moodBefore) =>
              handleStateAction("/api/daily/start", { moodBefore })
            }
            onToggleStep={(stepIndex) =>
              handleStateAction("/api/daily/step", { stepIndex })
            }
            onComplete={(payload) =>
              handleCompleteAction("/api/daily/complete", payload)
            }
            onToggleFavorite={(ideaId) =>
              handleStateAction("/api/ideas/preference", {
                ideaId,
                field: "isFavorite",
              })
            }
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === "free" && (
          <FreeRandomTab
            state={state}
            busy={busy}
            onSpin={(mood: MoodPreset | null) =>
              handleStateAction("/api/free-random", { mood })
            }
            onComplete={(logId) =>
              handleCompleteAction("/api/free-random/complete", { logId })
            }
          />
        )}

        {activeTab === "library" && (
          <LibraryTab
            state={state}
            onTogglePreference={(ideaId, field) =>
              handleStateAction("/api/ideas/preference", { ideaId, field })
            }
          />
        )}

        {activeTab === "rpg" && <RpgDashboardTab state={state} />}

        {activeTab === "journal" && (
          <JournalHistoryTab
            state={state}
            busy={busy}
            onSaveJournal={async (gratitude, lesson, dateKey) => {
              const res = await postApi<{
                state: AppState;
                newlyUnlockedIds: string[];
              }>("/api/journal", { gratitude, lesson, dateKey });
              if (res) {
                setState(res.state);
                if (res.newlyUnlockedIds.length > 0) {
                  playSoundEffect("complete", res.state.settings.soundEnabled);
                  triggerCelebrationConfetti(res.state.settings.effectsEnabled);
                  setReward({
                    xpAwarded: 0,
                    leveledUp: false,
                    newLevel: res.state.profile.levelInfo.level,
                    newlyUnlockedIds: res.newlyUnlockedIds,
                  });
                }
              }
            }}
          />
        )}

        {activeTab === "settings" && (
          <SettingsTab
            state={state}
            busy={busy}
            onUpdateSettings={(patch) =>
              handleStateAction("/api/settings", patch)
            }
            onSimulateDay={(action) =>
              handleStateAction("/api/dev/simulate-day", { action })
            }
            onImportBackup={(jsonData) =>
              handleStateAction("/api/dev/backup", jsonData)
            }
            onResetAll={() => handleStateAction("/api/dev/reset")}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg md:hidden">
        <div className="grid grid-cols-6 px-1 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                  active
                    ? "text-violet-600 dark:text-violet-400"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Quick Footer */}
      <footer className="mx-auto mt-10 hidden max-w-6xl px-4 text-center text-xs text-slate-400 md:block">
        <span className="inline-flex items-center gap-1">
          <Compass className="h-3.5 w-3.5" /> 1 NGÀY 1 IDEA — Cuộc đời thú vị hơn
          mỗi ngày • {state.profile.totalCatalogIdeas.toLocaleString("vi-VN")} ý
          tưởng thực tế
        </span>
      </footer>

      <RewardModal
        reward={reward}
        badges={state.badges}
        onClose={() => setReward(null)}
      />
    </div>
  );
}
