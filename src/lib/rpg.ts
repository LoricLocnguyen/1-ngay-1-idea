import { CATEGORIES } from "@/data/categories";
import type { CategoryId } from "@/types/idea";

export interface LevelInfo {
  level: number;
  title: string;
  totalXp: number;
  currentLevelFloorXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpNeededForLevel: number;
  progressPercent: number;
}

export function xpRequiredForStep(level: number): number {
  return 100 + (level - 1) * 75;
}

export function computeLevelInfo(totalXp: number): LevelInfo {
  let level = 1;
  let floor = 0;
  let step = xpRequiredForStep(level);

  while (totalXp >= floor + step) {
    floor += step;
    level += 1;
    step = xpRequiredForStep(level);
  }

  const xpIntoLevel = totalXp - floor;
  const progressPercent = Math.min(100, Math.round((xpIntoLevel / step) * 100));

  return {
    level,
    title: getTitleForLevel(level),
    totalXp,
    currentLevelFloorXp: floor,
    nextLevelXp: floor + step,
    xpIntoLevel,
    xpNeededForLevel: step,
    progressPercent,
  };
}

export function getTitleForLevel(level: number): string {
  if (level >= 50) return "Huyền thoại 1.000 ngày";
  if (level >= 30) return "Hiền triết tỉnh thức";
  if (level >= 20) return "Bậc thầy kỷ luật";
  if (level >= 12) return "Nhà thám hiểm";
  if (level >= 7) return "Chiến binh thói quen";
  if (level >= 4) return "Người giữ lửa";
  if (level >= 2) return "Người tập sự";
  return "Tân binh";
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  conditionText: string;
  icon: string;
  color: string;
  target: number;
  getProgress: (ctx: BadgeEvalContext) => number;
}

export interface BadgeEvalContext {
  totalCompleted: number;
  currentStreak: number;
  longestStreak: number;
  completedLegendCount: number;
  completedBossCount: number;
  completedRedemptionCount: number;
  journalCount: number;
  freeCompletedCount: number;
  categoryCounts: Record<CategoryId, number>;
}

const CORE_BADGES: BadgeDefinition[] = [
  {
    id: "first-quest",
    name: "Bước Chân Đầu Tiên",
    description: "Hoàn thành nhiệm vụ ngày đầu tiên trong hành trình.",
    conditionText: "Hoàn thành 1 nhiệm vụ ngày",
    icon: "Flag",
    color: "from-emerald-400 to-teal-600",
    target: 1,
    getProgress: (c) => c.totalCompleted,
  },
  {
    id: "streak-3",
    name: "Ngọn Lửa Nhỏ",
    description: "Duy trì kỷ luật không đứt quãng 3 ngày liên tiếp.",
    conditionText: "Đạt streak 3 ngày",
    icon: "Flame",
    color: "from-orange-400 to-amber-600",
    target: 3,
    getProgress: (c) => Math.max(c.currentStreak, c.longestStreak),
  },
  {
    id: "streak-7",
    name: "Tuần Lễ Vàng",
    description: "Hoàn thành trọn vẹn 7 ngày liên tiếp đầy tự hào.",
    conditionText: "Đạt streak 7 ngày",
    icon: "Zap",
    color: "from-amber-400 to-orange-600",
    target: 7,
    getProgress: (c) => Math.max(c.currentStreak, c.longestStreak),
  },
  {
    id: "streak-30",
    name: "Chiến Binh 30 Ngày",
    description: "Biến thói quen tốt thành bản năng qua 30 ngày liên tiếp.",
    conditionText: "Đạt streak 30 ngày",
    icon: "Crown",
    color: "from-violet-500 to-purple-700",
    target: 30,
    getProgress: (c) => Math.max(c.currentStreak, c.longestStreak),
  },
  {
    id: "streak-100",
    name: "Bất Khả Chiến Bại",
    description: "Kỳ tích 100 ngày kỷ luật liên tục không bỏ cuộc.",
    conditionText: "Đạt streak 100 ngày",
    icon: "Trophy",
    color: "from-yellow-400 to-rose-600",
    target: 100,
    getProgress: (c) => Math.max(c.currentStreak, c.longestStreak),
  },
  {
    id: "legend-quest",
    name: "Chạm Ngưỡng Huyền Thoại",
    description: "Dám nhận và chinh phục trọn vẹn một nhiệm vụ độ khó Huyền thoại.",
    conditionText: "Hoàn thành 1 idea Huyền thoại",
    icon: "Star",
    color: "from-fuchsia-500 to-pink-600",
    target: 1,
    getProgress: (c) => c.completedLegendCount,
  },
  {
    id: "sunday-boss",
    name: "Thợ Săn Boss Cuối Tuần",
    description: "Đánh bại thử thách Boss Chủ nhật nhận gấp đôi XP.",
    conditionText: "Hoàn thành 1 Boss Chủ nhật",
    icon: "Swords",
    color: "from-rose-500 to-red-700",
    target: 1,
    getProgress: (c) => c.completedBossCount,
  },
  {
    id: "redemption-hero",
    name: "Đứng Dậy Sau Vấp Ngã",
    description: "Không bỏ cuộc sau ngày bỏ lỡ và hoàn thành nhiệm vụ chuộc lỗi.",
    conditionText: "Hoàn thành 1 nhiệm vụ chuộc lỗi",
    icon: "RotateCcw",
    color: "from-sky-400 to-blue-600",
    target: 1,
    getProgress: (c) => c.completedRedemptionCount,
  },
  {
    id: "journal-7",
    name: "Người Viết Sử",
    description: "Lưu giữ 7 ngày nhật ký biết ơn và bài học cuộc sống.",
    conditionText: "Viết nhật ký 7 ngày",
    icon: "BookOpen",
    color: "from-cyan-400 to-teal-600",
    target: 7,
    getProgress: (c) => c.journalCount,
  },
  {
    id: "free-explorer",
    name: "Tâm Hồn Tự Do",
    description: "Chinh phục thêm 5 thử thách từ vòng quay Random tự do.",
    conditionText: "Hoàn thành 5 Random tự do",
    icon: "Compass",
    color: "from-pink-400 to-rose-600",
    target: 5,
    getProgress: (c) => c.freeCompletedCount,
  },
];

const CATEGORY_BADGES: BadgeDefinition[] = CATEGORIES.map((cat) => ({
  id: `cat-${cat.id}-10`,
  name: `Tinh Thông ${cat.statName}`,
  description: `Hoàn thành 10 nhiệm vụ thuộc danh mục ${cat.name}.`,
  conditionText: `Hoàn thành 10 nhiệm vụ ${cat.name}`,
  icon: cat.icon,
  color: cat.gradient,
  target: 10,
  getProgress: (c) => c.categoryCounts[cat.id] ?? 0,
}));

export const ALL_BADGES: BadgeDefinition[] = [...CORE_BADGES, ...CATEGORY_BADGES];

export interface StreakChallenge {
  id: string;
  title: string;
  subtitle: string;
  targetDays: number;
  currentProgress: number;
  completed: boolean;
  rewardTitle: string;
}

export function buildStreakChallenges(
  currentStreak: number,
  longestStreak: number
): StreakChallenge[] {
  const best = Math.max(currentStreak, longestStreak);
  return [
    {
      id: "challenge-7",
      title: "7 Ngày Khởi Động",
      subtitle: "Phá vỡ sức ì ban đầu và đánh thức nhịp kỷ luật đầu tiên.",
      targetDays: 7,
      currentProgress: Math.min(7, best),
      completed: best >= 7,
      rewardTitle: "Huy hiệu Tuần Lễ Vàng",
    },
    {
      id: "challenge-30",
      title: "30 Ngày Lột Xác",
      subtitle: "Cài đặt hệ thói quen mới vững chắc qua một tháng liên tục.",
      targetDays: 30,
      currentProgress: Math.min(30, best),
      completed: best >= 30,
      rewardTitle: "Huy hiệu Chiến Binh 30 Ngày",
    },
    {
      id: "challenge-100",
      title: "100 Ngày Thức Tỉnh",
      subtitle: "Thử thách tối thượng biến kỷ luật thành bản sắc sống.",
      targetDays: 100,
      currentProgress: Math.min(100, best),
      completed: best >= 100,
      rewardTitle: "Huy hiệu Bất Khả Chiến Bại",
    },
  ];
}
