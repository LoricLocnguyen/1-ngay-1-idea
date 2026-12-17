import { DIFFICULTY_META } from "@/data/categories";
import { ALL_IDEAS } from "@/data/ideas";
import type { CategoryId, Difficulty, IdeaItem, MoodPreset } from "@/types/idea";

export interface DailySelectOptions {
  recentIdeaIds180Days: Set<string>;
  completedIdeaIdsEver: Set<string>;
  priorityCategories: CategoryId[];
  maxDifficulty: Difficulty;
  maxMinutes: number;
  isSunday: boolean;
  isRedemption: boolean;
  excludeIdeaId?: string;
}

function pickWeightedRandom(
  pool: IdeaItem[],
  priorityCategories: CategoryId[]
): IdeaItem {
  const prioritySet = new Set(priorityCategories);
  const weights = pool.map((idea) => (prioritySet.has(idea.categoryId) ? 3 : 1));
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  let r = Math.random() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

export function selectDailyIdea(opts: DailySelectOptions): IdeaItem {
  const maxRank = DIFFICULTY_META[opts.maxDifficulty]?.rank ?? 4;

  // Base pool excluding last 180 days + explicit exclude (for reroll)
  let pool = ALL_IDEAS.filter(
    (i) =>
      !opts.recentIdeaIds180Days.has(i.id) &&
      i.id !== opts.excludeIdeaId
  );

  // Fallback only if all 1050+ ideas were somehow exhausted in 180 days
  if (pool.length === 0) {
    pool = ALL_IDEAS.filter((i) => i.id !== opts.excludeIdeaId);
  }

  // Prefer never-completed ideas
  const uncompleted = pool.filter((i) => !opts.completedIdeaIdsEver.has(i.id));
  if (uncompleted.length > 0) {
    pool = uncompleted;
  }

  // Sunday Boss: prioritize Kho or HuyenThoai (respecting maxMinutes if possible)
  if (opts.isSunday) {
    const bossPool = pool.filter(
      (i) => i.difficulty === "Kho" || i.difficulty === "HuyenThoai"
    );
    const bossWithTime = bossPool.filter(
      (i) => i.estimatedMinutes <= opts.maxMinutes
    );
    if (bossWithTime.length > 0) {
      return pickWeightedRandom(bossWithTime, opts.priorityCategories);
    }
    if (bossPool.length > 0) {
      return pickWeightedRandom(bossPool, opts.priorityCategories);
    }
  }

  // Redemption day after missed day: gentle, light task to rebuild momentum
  if (opts.isRedemption) {
    const gentlePool = pool.filter(
      (i) => i.difficulty === "De" && i.estimatedMinutes <= 15
    );
    if (gentlePool.length > 0) {
      return pickWeightedRandom(gentlePool, opts.priorityCategories);
    }
  }

  // Normal day: respect maxDifficulty and maxMinutes
  const strictFiltered = pool.filter(
    (i) =>
      DIFFICULTY_META[i.difficulty].rank <= maxRank &&
      i.estimatedMinutes <= opts.maxMinutes
  );
  if (strictFiltered.length > 0) {
    return pickWeightedRandom(strictFiltered, opts.priorityCategories);
  }

  const diffOnly = pool.filter(
    (i) => DIFFICULTY_META[i.difficulty].rank <= maxRank
  );
  if (diffOnly.length > 0) {
    return pickWeightedRandom(diffOnly, opts.priorityCategories);
  }

  return pickWeightedRandom(pool, opts.priorityCategories);
}

export function selectFreeRandomIdea(
  mood?: MoodPreset | null,
  excludeId?: string | null
): IdeaItem {
  let pool = ALL_IDEAS.filter((i) => i.id !== excludeId);

  if (mood === "tired") {
    const tiredPool = pool.filter(
      (i) =>
        (i.categoryId === "healthy" || i.categoryId === "thuc-tinh") &&
        i.difficulty === "De" &&
        i.estimatedMinutes <= 15
    );
    if (tiredPool.length > 0) pool = tiredPool;
  } else if (mood === "bored") {
    const boredPool = pool.filter(
      (i) =>
        (i.categoryId === "vui-ve" || i.categoryId === "sang-tao") &&
        (i.difficulty === "De" || i.difficulty === "Vua")
    );
    if (boredPool.length > 0) pool = boredPool;
  } else if (mood === "breakthrough") {
    const breakPool = pool.filter(
      (i) =>
        (i.difficulty === "Kho" || i.difficulty === "HuyenThoai") &&
        (i.categoryId === "tot-hon" ||
          i.categoryId === "gioi-hon" ||
          i.categoryId === "gym" ||
          i.categoryId === "tien-bac")
    );
    if (breakPool.length > 0) pool = breakPool;
  }

  return pool[Math.floor(Math.random() * pool.length)];
}
