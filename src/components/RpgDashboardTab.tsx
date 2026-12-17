"use client";

import { useState } from "react";
import { Award, Check, Copy, Flame, Lock, Shield, Sparkles, Trophy } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import type { AppState, HydratedDailyMission } from "@/types/appState";
import { DynamicIcon } from "./CategoryIcon";
import { MissionDetailModal } from "./MissionDetailModal";

interface RpgDashboardTabProps {
  state: AppState;
}

export function RpgDashboardTab({ state }: RpgDashboardTabProps) {
  const {
    profile,
    categoryStats,
    badges,
    challenges,
    last30Days,
    heatmapDays,
    history,
    todayMission,
    dateInfo,
  } = state;
  const { levelInfo } = profile;
  const [hoveredDay, setHoveredDay] = useState<(typeof heatmapDays)[number] | null>(
    null
  );
  const [selectedMission, setSelectedMission] =
    useState<HydratedDailyMission | null>(null);
  const [chartRange, setChartRange] = useState<7 | 30>(30);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const historyByDate = new Map(history.map((m) => [m.dateKey, m]));

  const visibleChartDays = chartRange === 7 ? last30Days.slice(-7) : last30Days;

  const handleCopySummary = async () => {
    const missionTitle = todayMission?.idea
      ? todayMission.isEasierVersion
        ? todayMission.idea.easierVersion.title
        : todayMission.idea.title
      : null;
    const text = [
      `🎮 1 NGÀY 1 IDEA — ${dateInfo.vietnameseDate}`,
      `⚔️ Cấp ${levelInfo.level}: ${levelInfo.title} (${profile.xp} XP)`,
      `🔥 Chuỗi kỷ luật: ${profile.currentStreak} ngày (Kỷ lục: ${profile.longestStreak} ngày)`,
      `📊 Tiến độ: ${profile.completedTotalCount}/${profile.totalCatalogIdeas} ý tưởng (${profile.journeyPercent}%)`,
      missionTitle
        ? `🎯 Nhiệm vụ hôm nay: ${missionTitle} (${todayMission?.status === "COMPLETED" ? "Đã hoàn thành ✅" : "Đang thực hiện"})`
        : "",
      `#1Ngay1Idea #CuocDoiThuViHonMoiNgay`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // ignore
    }
  };

  const statMap = new Map(categoryStats.map((s) => [s.categoryId, s]));
  const maxCatXp = Math.max(
    100,
    ...categoryStats.map((s) => s.xp)
  );
  const maxBarXp = Math.max(50, ...visibleChartDays.map((d) => d.xp));

  // Build 10-point SVG Radar polygon
  const cx = 150;
  const cy = 150;
  const radius = 104;
  const count = CATEGORIES.length;
  const radarPoints = CATEGORIES.map((cat, idx) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    const catXp = statMap.get(cat.id)?.xp ?? 0;
    const ratio = Math.max(0.12, Math.min(1, catXp / maxCatXp));
    const x = cx + Math.cos(angle) * radius * ratio;
    const y = cy + Math.sin(angle) * radius * ratio;
    const lx = cx + Math.cos(angle) * (radius + 24);
    const ly = cy + Math.sin(angle) * (radius + 24);
    return { cat, catXp, x, y, lx, ly, angle };
  });

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Character RPG Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 font-display text-2xl font-extrabold shadow-lg shadow-violet-500/30">
              {levelInfo.level}
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-violet-200">
                <Shield className="h-3.5 w-3.5" /> Cấp {levelInfo.level}
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold">
                {levelInfo.title}
              </h2>
              <p className="text-xs text-slate-300">
                Tổng {profile.xp.toLocaleString("vi-VN")} XP • Hành trình{" "}
                {profile.completedTotalCount}/{profile.totalCatalogIdeas} ý
                tưởng ({profile.journeyPercent}%)
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/10 px-4 py-2.5">
                <p className="text-[11px] text-slate-300">Hôm nay</p>
                <p className="font-display text-lg font-bold text-amber-300">
                  +{profile.xpToday} XP
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-2.5">
                <p className="text-[11px] text-slate-300">Tuần này</p>
                <p className="font-display text-lg font-bold text-emerald-300">
                  +{profile.xpThisWeek} XP
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-2.5">
                <p className="text-[11px] text-slate-300">Kỷ lục Streak</p>
                <p className="font-display text-lg font-bold text-orange-300">
                  {profile.longestStreak} ngày
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition"
            >
              {copiedSummary ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedSummary ? "Đã copy thẻ thành tích!" : "Copy thẻ thành tích hôm nay"}
            </button>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-slate-300 mb-1.5">
            <span>Tiến độ lên Cấp {levelInfo.level + 1}</span>
            <span className="font-semibold tabular-nums">
              {levelInfo.xpIntoLevel} / {levelInfo.xpNeededForLevel} XP (
              {levelInfo.progressPercent}%)
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300 transition-all duration-700"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 10 RPG Stats Radar + Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card rounded-3xl p-6 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-2">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Biểu Đồ 10 Chỉ Số Nhân Vật
            </h3>
            <span className="text-xs text-slate-500">Theo XP từng nhóm</span>
          </div>

          <svg viewBox="0 0 300 300" className="w-full max-w-[300px]">
            {[0.25, 0.5, 0.75, 1].map((scale) => (
              <polygon
                key={scale}
                points={CATEGORIES.map((_, idx) => {
                  const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
                  return `${cx + Math.cos(angle) * radius * scale},${
                    cy + Math.sin(angle) * radius * scale
                  }`;
                }).join(" ")}
                fill="none"
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
            ))}

            {radarPoints.map((pt) => (
              <line
                key={pt.cat.id}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(pt.angle) * radius}
                y2={cy + Math.sin(pt.angle) * radius}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
            ))}

            <polygon
              points={radarPoints.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="rgba(139, 92, 246, 0.28)"
              stroke="#8B5CF6"
              strokeWidth="2.5"
            />

            {radarPoints.map((p) => (
              <g key={p.cat.id}>
                <circle cx={p.x} cy={p.y} r="4" fill={p.cat.color} />
                <text
                  x={p.lx}
                  y={p.ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[9px] font-semibold"
                >
                  {p.cat.statName}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
            Chi Tiết 10 Lĩnh Vực
          </h3>
          <div className="space-y-3">
            {CATEGORIES.map((cat) => {
              const st = statMap.get(cat.id);
              const xp = st?.xp ?? 0;
              const completed = st?.completedCount ?? 0;
              const pct = Math.min(100, Math.round((xp / maxCatXp) * 100));
              return (
                <div key={cat.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                      <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                      {cat.statName}{" "}
                      <span className="font-normal text-slate-400">
                        ({cat.name})
                      </span>
                    </span>
                    <span className="font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                      {completed} bài • {xp} XP
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${cat.gradient} transition-all duration-500`}
                      style={{ width: `${Math.max(xp > 0 ? 6 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 84-Day Heatmap & 30-Day XP Chart */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Bản Đồ Nhiệt 12 Tuần (84 Ngày)
            </h3>
            <span className="text-xs text-slate-500">Bấm ô để xem chi tiết</span>
          </div>

          <div className="flex gap-2 items-stretch">
            <div className="grid grid-rows-7 gap-1.5 text-[10px] font-semibold text-slate-400 py-0.5">
              {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
                <span key={d} className="flex items-center justify-end pr-0.5">
                  {d}
                </span>
              ))}
            </div>
            <div className="grid flex-1 grid-flow-col grid-rows-7 gap-1.5">
              {heatmapDays.map((day) => {
                let colorClass = "bg-slate-100 dark:bg-slate-800";
                if (day.status === "COMPLETED") {
                  colorClass =
                    day.xpEarned >= 200
                      ? "bg-emerald-600"
                      : day.xpEarned >= 100
                      ? "bg-emerald-500"
                      : "bg-emerald-400";
                } else if (day.status === "MISSED") {
                  colorClass = "bg-rose-400/75 dark:bg-rose-500/55";
                } else if (day.status === "IN_PROGRESS" || day.status === "PENDING") {
                  colorClass = "bg-amber-400/80";
                } else if (day.status === "UPCOMING") {
                  colorClass =
                    "border border-dashed border-slate-300 dark:border-slate-700 bg-transparent";
                }

                const matchedMission = historyByDate.get(day.dateKey) ?? null;

                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    onMouseEnter={() => setHoveredDay(day)}
                    onClick={() => {
                      setHoveredDay(day);
                      if (matchedMission) {
                        setSelectedMission(matchedMission);
                      }
                    }}
                    className={`aspect-square w-full rounded-md ${colorClass} hover:ring-2 hover:ring-violet-500 transition`}
                    title={`${day.vietnameseDate}: ${
                      day.status === "UPCOMING" ? "Chưa tới" : day.status
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-3 min-h-[36px] rounded-xl bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
            {hoveredDay ? (
              <span>
                <strong>{hoveredDay.vietnameseDate}:</strong>{" "}
                {hoveredDay.status === "COMPLETED"
                  ? `Hoàn thành "${hoveredDay.ideaTitle}" (+${hoveredDay.xpEarned} XP) — Bấm để xem lại`
                  : hoveredDay.status === "MISSED"
                  ? "Bỏ lỡ nhiệm vụ"
                  : hoveredDay.status === "UPCOMING"
                  ? "Chưa tới"
                  : hoveredDay.ideaTitle
                  ? `Đang mở: ${hoveredDay.ideaTitle}`
                  : "Chưa có nhiệm vụ"}
              </span>
            ) : (
              <span className="text-slate-400">
                Xanh lá: Hoàn thành • Vàng: Đang làm • Đỏ: Bỏ lỡ • Viền nét đứt: Chưa tới
              </span>
            )}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Biểu Đồ XP {chartRange} Ngày Gần Nhất
            </h3>
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs">
              <button
                type="button"
                onClick={() => setChartRange(7)}
                className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                  chartRange === 7
                    ? "bg-violet-600 text-white"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                7 ngày
              </button>
              <button
                type="button"
                onClick={() => setChartRange(30)}
                className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                  chartRange === 30
                    ? "bg-violet-600 text-white"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                30 ngày
              </button>
            </div>
          </div>

          <div className="flex h-44 items-end gap-1 pt-4">
            {visibleChartDays.map((d) => {
              const hPct =
                d.xp > 0 ? Math.max(10, Math.round((d.xp / maxBarXp) * 100)) : 4;
              return (
                <div
                  key={d.dateKey}
                  className="group relative flex flex-1 flex-col items-center justify-end h-full"
                  title={`${d.label}: ${d.xp} XP (${d.completed ? "Hoàn thành" : "Chưa xong"})`}
                >
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      d.xp > 0
                        ? "bg-gradient-to-t from-violet-600 to-fuchsia-400 group-hover:brightness-110"
                        : "bg-slate-200 dark:bg-slate-800"
                    }`}
                    style={{ height: `${hPct}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-slate-400">
            <span>{visibleChartDays[0]?.label}</span>
            <span>{visibleChartDays[Math.floor(visibleChartDays.length / 2)]?.label}</span>
            <span>{visibleChartDays[visibleChartDays.length - 1]?.label}</span>
          </div>
        </div>
      </div>

      {/* Streak Challenges */}
      <div className="glass-card rounded-3xl p-6">
        <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
          <Flame className="h-5 w-5 text-orange-500" /> Thử Thách Chuỗi Ngày
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {challenges.map((ch) => {
            const pct = Math.round((ch.currentProgress / ch.targetDays) * 100);
            return (
              <div
                key={ch.id}
                className={`rounded-2xl border p-4 ${
                  ch.completed
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-slate-900 dark:text-white">
                    {ch.title}
                  </span>
                  {ch.completed ? (
                    <Trophy className="h-5 w-5 text-amber-500" />
                  ) : (
                    <Sparkles className="h-4 w-4 text-slate-400" />
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {ch.subtitle}
                </p>
                <div className="mt-3 flex justify-between text-xs font-semibold">
                  <span>
                    {ch.currentProgress}/{ch.targetDays} ngày
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] font-medium text-violet-600 dark:text-violet-400">
                  Phần thưởng: {ch.rewardTitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 20 Badges Showcase */}
      <div className="glass-card rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Award className="h-5 w-5 text-violet-500" /> Bộ Sưu Tập Huy Hiệu (
            {unlockedCount}/{badges.length})
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b) => {
            const pct = Math.min(100, Math.round((b.progress / b.target) * 100));
            return (
              <div
                key={b.id}
                className={`rounded-2xl border p-4 transition ${
                  b.unlocked
                    ? "border-amber-400/50 bg-gradient-to-br from-amber-500/10 to-violet-500/10 shadow-sm"
                    : "border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 opacity-75"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      b.unlocked
                        ? `bg-gradient-to-br ${b.color} text-white shadow-md`
                        : "bg-slate-200 dark:bg-slate-800 text-slate-400"
                    }`}
                  >
                    {b.unlocked ? (
                      <DynamicIcon name={b.icon} className="h-5 w-5" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                      {b.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {b.conditionText}
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                  {b.description}
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>
                    {b.progress}/{b.target}
                  </span>
                  <span>{b.unlocked ? "Đã mở khoá ✓" : `${pct}%`}</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      b.unlocked
                        ? `bg-gradient-to-r ${b.color}`
                        : "bg-slate-400 dark:bg-slate-600"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <MissionDetailModal
        mission={selectedMission}
        onClose={() => setSelectedMission(null)}
      />
    </div>
  );
}
