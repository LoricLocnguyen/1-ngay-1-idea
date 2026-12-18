"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Feather,
  Heart,
  Search,
  X,
} from "lucide-react";
import { CATEGORIES, CATEGORY_MAP, DIFFICULTY_META } from "@/data/categories";
import { ALL_IDEAS } from "@/data/ideas";
import type { AppState } from "@/types/appState";
import type { CategoryId, Difficulty, IdeaItem } from "@/types/idea";
import { DynamicIcon } from "./CategoryIcon";

const PAGE_SIZE = 24;

interface LibraryTabProps {
  state: AppState;
  onTogglePreference: (
    ideaId: string,
    field: "isFavorite" | "isMarkedDone"
  ) => Promise<void>;
}

export function LibraryTab({ state, onTogglePreference }: LibraryTabProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | "ALL">(
    "ALL"
  );
  const [diffFilter, setDiffFilter] = useState<Difficulty | "ALL">("ALL");
  const [minuteFilter, setMinuteFilter] = useState<number | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "FAVORITE" | "DONE" | "TODO"
  >("ALL");
  const [sortBy, setSortBy] = useState<
    "DEFAULT" | "XP_DESC" | "XP_ASC" | "TIME_ASC" | "TITLE_ASC"
  >("DEFAULT");
  const [page, setPage] = useState(1);
  const [selectedIdea, setSelectedIdea] = useState<IdeaItem | null>(null);

  const favSet = useMemo(() => new Set(state.favoriteIds), [state.favoriteIds]);
  const doneSet = useMemo(() => {
    const ids = new Set(state.markedDoneIds);
    state.history.forEach((m) => {
      if (m.status === "COMPLETED") ids.add(m.ideaId);
    });
    return ids;
  }, [state.markedDoneIds, state.history]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_IDEAS.filter((idea) => {
      if (categoryFilter !== "ALL" && idea.categoryId !== categoryFilter) {
        return false;
      }
      if (diffFilter !== "ALL" && idea.difficulty !== diffFilter) {
        return false;
      }
      if (minuteFilter !== "ALL" && idea.estimatedMinutes !== minuteFilter) {
        return false;
      }
      if (statusFilter === "FAVORITE" && !favSet.has(idea.id)) return false;
      if (statusFilter === "DONE" && !doneSet.has(idea.id)) return false;
      if (statusFilter === "TODO" && doneSet.has(idea.id)) return false;

      if (q) {
        const hay = `${idea.title} ${idea.description} ${idea.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "XP_DESC") {
      return [...list].sort((a, b) => b.xp - a.xp);
    }
    if (sortBy === "XP_ASC") {
      return [...list].sort((a, b) => a.xp - b.xp);
    }
    if (sortBy === "TIME_ASC") {
      return [...list].sort((a, b) => a.estimatedMinutes - b.estimatedMinutes);
    }
    if (sortBy === "TITLE_ASC") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, "vi"));
    }
    return list;
  }, [
    query,
    categoryFilter,
    diffFilter,
    minuteFilter,
    statusFilter,
    sortBy,
    favSet,
    doneSet,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetPage = () => setPage(1);

  return (
    <div className="space-y-5">
      {/* Header & Search */}
      <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              Thư Viện {ALL_IDEAS.length.toLocaleString("vi-VN")} Ý Tưởng
            </h2>
            <p className="text-[15px] text-slate-500 dark:text-slate-400 sm:text-sm">
              Tìm thấy{" "}
              <strong className="text-violet-600 dark:text-violet-400">
                {filtered.length}
              </strong>{" "}
              ý tưởng phù hợp • Đã đánh dấu xong {doneSet.size} • Yêu thích{" "}
              {favSet.size}
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
            placeholder="Tìm theo từ khoá, tiêu đề, kỹ năng hoặc tag (vd: thiền, ngủ, giao tiếp, tài chính)..."
            aria-label="Tìm ý tưởng"
            className="min-h-[48px] w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-10 pr-4 text-base outline-none focus:border-violet-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("ALL");
              resetPage();
            }}
            className={`inline-flex min-h-[44px] items-center rounded-xl px-3 py-1.5 text-[13px] font-semibold transition ${
              categoryFilter === "ALL"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            Tất cả (10)
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategoryFilter(cat.id);
                resetPage();
              }}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold transition ${
                categoryFilter === cat.id
                  ? "bg-violet-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sub-filters */}
        <div className="grid grid-cols-1 gap-2 pt-1 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <select
            aria-label="Lọc theo độ khó"
            value={diffFilter}
            onChange={(e) => {
              setDiffFilter(e.target.value as Difficulty | "ALL");
              resetPage();
            }}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-base font-medium outline-none sm:w-auto sm:text-xs"
          >
            <option value="ALL">Độ khó: Tất cả</option>
            <option value="De">Dễ (50 XP)</option>
            <option value="Vua">Vừa (100 XP)</option>
            <option value="Kho">Khó (180 XP)</option>
            <option value="HuyenThoai">Huyền thoại (300 XP)</option>
          </select>

          <select
            aria-label="Lọc theo thời gian"
            value={String(minuteFilter)}
            onChange={(e) => {
              setMinuteFilter(
                e.target.value === "ALL" ? "ALL" : Number(e.target.value)
              );
              resetPage();
            }}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-base font-medium outline-none sm:w-auto sm:text-xs"
          >
            <option value="ALL">Thời gian: Tất cả</option>
            <option value="5">5 phút</option>
            <option value="15">15 phút</option>
            <option value="30">30 phút</option>
            <option value="60">60+ phút</option>
          </select>

          <select
            aria-label="Lọc theo trạng thái"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(
                e.target.value as "ALL" | "FAVORITE" | "DONE" | "TODO"
              );
              resetPage();
            }}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-base font-medium outline-none sm:w-auto sm:text-xs"
          >
            <option value="ALL">Trạng thái: Tất cả</option>
            <option value="FAVORITE">Yêu thích ❤️</option>
            <option value="DONE">Đã hoàn thành ✅</option>
            <option value="TODO">Chưa thực hiện</option>
          </select>

          <select
            aria-label="Sắp xếp ý tưởng"
            value={sortBy}
            onChange={(e) => {
              setSortBy(
                e.target.value as
                  | "DEFAULT"
                  | "XP_DESC"
                  | "XP_ASC"
                  | "TIME_ASC"
                  | "TITLE_ASC"
              );
              resetPage();
            }}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-base font-medium outline-none sm:w-auto sm:text-xs"
          >
            <option value="DEFAULT">Sắp xếp: Mặc định</option>
            <option value="XP_DESC">XP: Cao → Thấp</option>
            <option value="XP_ASC">XP: Thấp → Cao</option>
            <option value="TIME_ASC">Thời gian: Ngắn → Dài</option>
            <option value="TITLE_ASC">Tiêu đề: A → Z</option>
          </select>
        </div>
      </div>

      {/* Ideas Grid */}
      {visible.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-500 dark:text-slate-400">
          Không có ý tưởng nào khớp bộ lọc hiện tại. Hãy thử thay đổi từ khoá
          hoặc bộ lọc nhé!
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((idea) => {
            const cat = CATEGORY_MAP[idea.categoryId];
            const diff = DIFFICULTY_META[idea.difficulty];
            const isFav = favSet.has(idea.id);
            const isDone = doneSet.has(idea.id);

            return (
              <div
                key={idea.id}
                onClick={() => setSelectedIdea(idea)}
                className="glass-card group cursor-pointer rounded-2xl p-4 hover:border-violet-400 dark:hover:border-violet-500 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${cat.badgeBg}`}
                    >
                      <DynamicIcon name={cat.icon} className="h-3 w-3" />
                      {cat.name}
                    </span>

                    <div
                      className="flex items-center gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onTogglePreference(idea.id, "isFavorite")}
                        aria-label="Yêu thích"
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition ${
                          isFav
                            ? "text-rose-500 bg-rose-500/10"
                            : "text-slate-400 hover:text-rose-500"
                        }`}
                        title="Yêu thích"
                      >
                        <Heart
                          className={`h-4 w-4 ${isFav ? "fill-current" : ""}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onTogglePreference(idea.id, "isMarkedDone")
                        }
                        aria-label="Đánh dấu đã làm"
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition ${
                          isDone
                            ? "text-emerald-500 bg-emerald-500/10"
                            : "text-slate-400 hover:text-emerald-500"
                        }`}
                        title="Đánh dấu đã làm"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition line-clamp-2">
                    {idea.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed sm:text-sm">
                    {idea.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${diff.badgeClass}`}
                    >
                      {diff.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3 w-3" />
                      {idea.estimatedMinutes >= 60 ? "60+p" : `${idea.estimatedMinutes}p`}
                    </span>
                  </div>
                  <span className="font-display font-bold text-amber-600 dark:text-amber-400">
                    +{idea.xp} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-[13px] font-semibold disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" /> Trước
          </button>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Trang {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-[13px] font-semibold disabled:opacity-40"
          >
            Sau <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Detail Modal */}
      {selectedIdea && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setSelectedIdea(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 pb-5 shadow-2xl sm:rounded-3xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdea(null)}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Đóng chi tiết"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-12">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  CATEGORY_MAP[selectedIdea.categoryId].badgeBg
                }`}
              >
                <DynamicIcon
                  name={CATEGORY_MAP[selectedIdea.categoryId].icon}
                  className="h-3.5 w-3.5"
                />
                {CATEGORY_MAP[selectedIdea.categoryId].name}
              </span>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  DIFFICULTY_META[selectedIdea.difficulty].badgeClass
                }`}
              >
                {DIFFICULTY_META[selectedIdea.difficulty].label}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {selectedIdea.estimatedMinutes >= 60
                  ? "60+ phút"
                  : `${selectedIdea.estimatedMinutes} phút`}{" "}
                • +{selectedIdea.xp} XP
              </span>
            </div>

            <h3 className="mt-4 break-words font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              {selectedIdea.title}
            </h3>
            <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedIdea.description}
            </p>

            <div className="mt-4 rounded-2xl bg-violet-500/10 border border-violet-500/20 p-4 text-[15px]">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Vì sao tốt?
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-200">
                {selectedIdea.whyGood}
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                3 bước gợi ý
              </p>
              {selectedIdea.steps.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-sm"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-violet-500/15 text-xs font-bold text-violet-600 dark:text-violet-400">
                    {idx + 1}
                  </span>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <Feather className="h-3.5 w-3.5" /> Phiên bản nhẹ hơn (
                {selectedIdea.easierVersion.estimatedMinutes}p • +
                {selectedIdea.easierVersion.xp} XP)
              </p>
              <p className="mt-1 font-semibold text-sm">
                {selectedIdea.easierVersion.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {selectedIdea.easierVersion.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedIdea.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] text-slate-500 dark:text-slate-400"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <div className="flex w-full gap-2 sm:w-auto">
                <button
                  type="button"
                  onClick={() =>
                    onTogglePreference(selectedIdea.id, "isFavorite")
                  }
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition sm:flex-none ${
                    favSet.has(selectedIdea.id)
                      ? "border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-400"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      favSet.has(selectedIdea.id) ? "fill-current" : ""
                    }`}
                  />
                  Yêu thích
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onTogglePreference(selectedIdea.id, "isMarkedDone")
                  }
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition sm:flex-none ${
                    doneSet.has(selectedIdea.id)
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Đã làm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
