import { CATEGORIES } from "@/data/categories";
import { ALL_IDEAS, IDEA_MAP } from "@/data/ideas";
import {
  addDaysToDateKey,
  diffDaysDateKey,
  formatBangkokDateKey,
  formatVietnameseDate,
  getBangkokClock,
} from "@/lib/date";
import { prisma } from "@/lib/prisma";
import {
  ALL_BADGES,
  type BadgeEvalContext,
  buildStreakChallenges,
  computeLevelInfo,
} from "@/lib/rpg";
import type { CategoryId, Difficulty } from "@/types/idea";

export async function ensureUserRecords(userId: string) {
  const clock = getBangkokClock();

  // Upsert so the first request for a user never fails on a race
  const profile = await prisma.userProfile.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      weeklyRerollTickets: 1,
      lastTicketWeek: clock.isoWeekKey,
      redemptionPending: false,
    },
  });

  const settings = await prisma.userSettings.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
      priorityCategories: "[]",
      maxDifficulty: "HuyenThoai",
      maxMinutes: 60,
      morningReminder: "08:00",
      noonReminder: "12:30",
      eveningReminder: "20:30",
      soundEnabled: true,
      effectsEnabled: true,
      darkMode: false,
    },
  });

  const existingStats = await prisma.categoryStat.findMany({
    where: { userId },
    select: { categoryId: true },
  });
  if (existingStats.length < CATEGORIES.length) {
    const existingIds = new Set(existingStats.map((s) => s.categoryId));
    for (const cat of CATEGORIES) {
      if (!existingIds.has(cat.id)) {
        await prisma.categoryStat.upsert({
          where: { userId_categoryId: { userId, categoryId: cat.id } },
          update: {},
          create: { userId, categoryId: cat.id, xp: 0, completedCount: 0 },
        });
      }
    }
  }

  return { profile, settings };
}

/**
 * Checks rollover when entering a new Asia/Bangkok day for one user:
 * - Any past PENDING/IN_PROGRESS daily mission becomes MISSED
 * - Streak breaks if yesterday wasn't COMPLETED (when user previously had a streak)
 * - Redemption flag activates if a past mission was MISSED or a day was skipped after starting
 * - Weekly reroll ticket resets to 1 at the start of each ISO week
 */
export async function processDayRollover(userId: string) {
  const { profile, settings } = await ensureUserRecords(userId);
  const clock = getBangkokClock(profile.simulatedDate);
  const todayKey = clock.dateKey;
  const yesterdayKey = addDaysToDateKey(todayKey, -1);

  // 1. Mark any past unfinished missions as MISSED
  const pastUnfinished = await prisma.dailyMission.findMany({
    where: {
      userId,
      dateKey: { lt: todayKey },
      status: { in: ["PENDING", "IN_PROGRESS"] },
    },
  });

  let missedDetected = false;
  if (pastUnfinished.length > 0) {
    missedDetected = true;
    await prisma.dailyMission.updateMany({
      where: {
        userId,
        id: { in: pastUnfinished.map((m) => m.id) },
      },
      data: {
        status: "MISSED",
      },
    });
  }

  // 2. Check streak continuity & weekly ticket reset
  const yesterdayMission = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: yesterdayKey } },
  });
  const todayMission = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: todayKey } },
  });

  let currentStreak = profile.currentStreak;
  let redemptionPending = profile.redemptionPending;

  if (currentStreak > 0) {
    const yesterdayCompleted = yesterdayMission?.status === "COMPLETED";
    const todayCompleted = todayMission?.status === "COMPLETED";
    if (!yesterdayCompleted && !todayCompleted) {
      // Check if lastActiveDate was earlier than yesterday
      if (profile.lastActiveDate && diffDaysDateKey(profile.lastActiveDate, todayKey) > 1) {
        currentStreak = 0;
        redemptionPending = true;
      } else if (missedDetected) {
        currentStreak = 0;
        redemptionPending = true;
      }
    }
  } else if (missedDetected && !todayMission) {
    redemptionPending = true;
  }

  let weeklyRerollTickets = profile.weeklyRerollTickets;
  let lastTicketWeek = profile.lastTicketWeek;
  if (lastTicketWeek !== clock.isoWeekKey) {
    weeklyRerollTickets = 1;
    lastTicketWeek = clock.isoWeekKey;
  }

  const needsUpdate =
    currentStreak !== profile.currentStreak ||
    redemptionPending !== profile.redemptionPending ||
    weeklyRerollTickets !== profile.weeklyRerollTickets ||
    lastTicketWeek !== profile.lastTicketWeek;

  const updatedProfile = needsUpdate
    ? await prisma.userProfile.update({
        where: { userId },
        data: {
          currentStreak,
          redemptionPending,
          weeklyRerollTickets,
          lastTicketWeek,
        },
      })
    : profile;

  return { profile: updatedProfile, settings, clock };
}

export async function evaluateAndUnlockBadges(userId: string) {
  const [profile, allMissions, journalCount, freeCompletedCount, catStats, unlockedRows] =
    await Promise.all([
      prisma.userProfile.findUnique({ where: { userId } }),
      prisma.dailyMission.findMany({ where: { userId, status: "COMPLETED" } }),
      prisma.journalEntry.count({
        where: {
          userId,
          OR: [{ gratitude: { not: "" } }, { lesson: { not: "" } }],
        },
      }),
      prisma.freeRandomLog.count({ where: { userId, status: "COMPLETED" } }),
      prisma.categoryStat.findMany({ where: { userId } }),
      prisma.unlockedBadge.findMany({ where: { userId } }),
    ]);

  const categoryCounts = Object.fromEntries(
    CATEGORIES.map((c) => [c.id, 0])
  ) as Record<CategoryId, number>;
  for (const st of catStats) {
    categoryCounts[st.categoryId as CategoryId] = st.completedCount;
  }

  let completedLegendCount = 0;
  let completedBossCount = 0;
  let completedRedemptionCount = 0;

  for (const m of allMissions) {
    const idea = IDEA_MAP.get(m.ideaId);
    if (idea?.difficulty === "HuyenThoai") completedLegendCount += 1;
    if (m.isBoss) completedBossCount += 1;
    if (m.isRedemption) completedRedemptionCount += 1;
  }

  const ctx: BadgeEvalContext = {
    totalCompleted: allMissions.length,
    currentStreak: profile?.currentStreak ?? 0,
    longestStreak: profile?.longestStreak ?? 0,
    completedLegendCount,
    completedBossCount,
    completedRedemptionCount,
    journalCount,
    freeCompletedCount,
    categoryCounts,
  };

  const unlockedMap = new Map(unlockedRows.map((u) => [u.badgeId, u.unlockedAt]));
  const newlyUnlockedIds: string[] = [];

  for (const badge of ALL_BADGES) {
    const prog = badge.getProgress(ctx);
    if (prog >= badge.target && !unlockedMap.has(badge.id)) {
      await prisma.unlockedBadge.upsert({
        where: { userId_badgeId: { userId, badgeId: badge.id } },
        update: {},
        create: { userId, badgeId: badge.id },
      });
      unlockedMap.set(badge.id, new Date());
      newlyUnlockedIds.push(badge.id);
    }
  }

  const badges = ALL_BADGES.map((b) => {
    const progress = b.getProgress(ctx);
    const unlockedAt = unlockedMap.get(b.id) ?? null;
    return {
      id: b.id,
      name: b.name,
      description: b.description,
      conditionText: b.conditionText,
      icon: b.icon,
      color: b.color,
      target: b.target,
      progress: Math.min(b.target, progress),
      unlocked: Boolean(unlockedAt),
      unlockedAt: unlockedAt ? unlockedAt.toISOString() : null,
    };
  });

  return { badges, newlyUnlockedIds };
}

export async function getFullAppState(userId: string) {
  const { profile, settings, clock } = await processDayRollover(userId);

  const [
    missions,
    categoryStats,
    preferences,
    journals,
    activeFreeRandom,
    freeCompletedCount,
    badgeResult,
  ] = await Promise.all([
    prisma.dailyMission.findMany({ where: { userId }, orderBy: { dateKey: "desc" } }),
    prisma.categoryStat.findMany({ where: { userId } }),
    prisma.ideaPreference.findMany({ where: { userId } }),
    prisma.journalEntry.findMany({ where: { userId }, orderBy: { dateKey: "desc" } }),
    prisma.freeRandomLog.findFirst({
      where: { userId, status: "ACTIVE" },
      orderBy: { createdAt: "desc" },
    }),
    prisma.freeRandomLog.count({ where: { userId, status: "COMPLETED" } }),
    evaluateAndUnlockBadges(userId),
  ]);

  const todayRow = missions.find((m) => m.dateKey === clock.dateKey) ?? null;
  const hydrateMission = (m: (typeof missions)[number]) => {
    const idea = IDEA_MAP.get(m.ideaId) ?? null;
    let stepsCompleted: [boolean, boolean, boolean] = [false, false, false];
    try {
      const parsed = JSON.parse(m.stepsCompleted);
      if (Array.isArray(parsed) && parsed.length === 3) {
        stepsCompleted = [Boolean(parsed[0]), Boolean(parsed[1]), Boolean(parsed[2])];
      }
    } catch {
      // default false
    }
    return {
      ...m,
      stepsCompleted,
      idea,
    };
  };

  const todayMission = todayRow ? hydrateMission(todayRow) : null;
  const hydratedMissions = missions.map(hydrateMission);

  // Detect any skipped calendar days strictly between earliest mission and todayKey
  const earliestMissionDate =
    missions.length > 0 ? missions[missions.length - 1].dateKey : null;
  const missionByDate = new Map(hydratedMissions.map((m) => [m.dateKey, m]));

  const syntheticMissedHistory: typeof hydratedMissions = [];
  if (earliestMissionDate && earliestMissionDate < clock.dateKey) {
    let cursor = addDaysToDateKey(earliestMissionDate, 1);
    let safety = 0;
    while (cursor < clock.dateKey && safety < 365) {
      if (!missionByDate.has(cursor)) {
        const missedEntry: (typeof hydratedMissions)[number] = {
          id: `missed-${cursor}`,
          userId,
          dateKey: cursor,
          ideaId: "",
          isEasierVersion: false,
          isBoss: false,
          isRedemption: false,
          xpPotential: 0,
          xpEarned: 0,
          status: "MISSED",
          stepsCompleted: [false, false, false],
          startedAt: null,
          completedAt: null,
          evidence: "",
          moodBefore: null,
          moodAfter: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          idea: null,
        };
        missionByDate.set(cursor, missedEntry);
        syntheticMissedHistory.push(missedEntry);
      }
      cursor = addDaysToDateKey(cursor, 1);
      safety += 1;
    }
  }

  const history = [...hydratedMissions, ...syntheticMissedHistory].sort((a, b) =>
    b.dateKey.localeCompare(a.dateKey)
  );

  // XP Today & XP This Week
  const startOfWeekDaysBack = (clock.dayOfWeek + 6) % 7; // Monday = 0
  const weekStartKey = addDaysToDateKey(clock.dateKey, -startOfWeekDaysBack);

  const completedTodayXp = todayRow?.status === "COMPLETED" ? todayRow.xpEarned : 0;
  const weekMissionsXp = missions
    .filter((m) => m.status === "COMPLETED" && m.dateKey >= weekStartKey && m.dateKey <= clock.dateKey)
    .reduce((sum, m) => sum + m.xpEarned, 0);

  const freeLogsCompleted = await prisma.freeRandomLog.findMany({
    where: { userId, status: "COMPLETED" },
  });
  const todayFreeXp = freeLogsCompleted
    .filter((f) => f.completedAt && formatBangkokDateKey(f.completedAt) === clock.dateKey)
    .reduce((s, f) => s + f.xpEarned, 0);

  const weekFreeXp = freeLogsCompleted
    .filter((f) => {
      if (!f.completedAt) return false;
      const dk = formatBangkokDateKey(f.completedAt);
      return dk >= weekStartKey && dk <= clock.dateKey;
    })
    .reduce((s, f) => s + f.xpEarned, 0);

  const xpToday = completedTodayXp + todayFreeXp;
  const xpThisWeek = weekMissionsXp + weekFreeXp;

  // 30-day & 7-day charts + 84-day (12 weeks Mon-Sun) GitHub heatmap including "UPCOMING" (Chưa tới)
  const last30Days = Array.from({ length: 30 }, (_, idx) => {
    const dk = addDaysToDateKey(clock.dateKey, idx - 29);
    const m = missionByDate.get(dk);
    return {
      dateKey: dk,
      label: `${dk.slice(8, 10)}/${dk.slice(5, 7)}`,
      xp: m?.status === "COMPLETED" ? m.xpEarned : 0,
      completed: m?.status === "COMPLETED" ? 1 : 0,
      status: m?.status ?? "NONE",
    };
  });

  // Align grid end to Sunday so columns are Monday->Sunday; on Sunday include next week so "Chưa tới" is always visible
  const gridEndKey = clock.isSunday
    ? addDaysToDateKey(weekStartKey, 13)
    : addDaysToDateKey(weekStartKey, 6);

  const heatmapDays = Array.from({ length: 84 }, (_, idx) => {
    const dk = addDaysToDateKey(gridEndKey, idx - 83);
    const isFuture = dk > clock.dateKey;
    const m = isFuture ? undefined : missionByDate.get(dk);
    return {
      dateKey: dk,
      vietnameseDate: formatVietnameseDate(dk),
      status: isFuture ? "UPCOMING" : m?.status ?? "NONE",
      xpEarned: m?.xpEarned ?? 0,
      ideaTitle: m?.idea?.title ?? null,
    };
  });

  const completedTotalCount = missions.filter((m) => m.status === "COMPLETED").length;

  let priorityCategories: CategoryId[] = [];
  try {
    priorityCategories = JSON.parse(settings.priorityCategories);
  } catch {
    priorityCategories = [];
  }

  const levelInfo = computeLevelInfo(profile.xp);
  const challenges = buildStreakChallenges(profile.currentStreak, profile.longestStreak);

  const favoriteIds = preferences.filter((p) => p.isFavorite).map((p) => p.ideaId);
  const markedDoneIds = preferences.filter((p) => p.isMarkedDone).map((p) => p.ideaId);

  const hydratedFreeRandom = activeFreeRandom
    ? {
        ...activeFreeRandom,
        idea: IDEA_MAP.get(activeFreeRandom.ideaId) ?? null,
      }
    : null;

  return {
    dateInfo: {
      ...clock,
      vietnameseDate: formatVietnameseDate(clock.dateKey),
      isSimulated: Boolean(profile.simulatedDate),
    },
    profile: {
      ...profile,
      levelInfo,
      xpToday,
      xpThisWeek,
      completedTotalCount,
      totalCatalogIdeas: ALL_IDEAS.length,
      journeyPercent: Number(
        ((completedTotalCount / ALL_IDEAS.length) * 100).toFixed(2)
      ),
      freeCompletedCount,
    },
    settings: {
      priorityCategories,
      maxDifficulty: settings.maxDifficulty as Difficulty,
      maxMinutes: settings.maxMinutes,
      morningReminder: settings.morningReminder,
      noonReminder: settings.noonReminder,
      eveningReminder: settings.eveningReminder,
      soundEnabled: settings.soundEnabled,
      effectsEnabled: settings.effectsEnabled,
      darkMode: settings.darkMode,
    },
    todayMission,
    history,
    categoryStats,
    badges: badgeResult.badges,
    challenges,
    last30Days,
    heatmapDays,
    favoriteIds,
    markedDoneIds,
    journals,
    activeFreeRandom: hydratedFreeRandom,
  };
}

/**
 * Read-only state for visitors who are not signed in.
 * It never creates database rows and never exposes another user's data.
 */
export function getAnonymousAppState() {
  const clock = getBangkokClock();
  const levelInfo = computeLevelInfo(0);
  const challenges = buildStreakChallenges(0, 0);
  const startOfWeekDaysBack = (clock.dayOfWeek + 6) % 7;
  const weekStartKey = addDaysToDateKey(clock.dateKey, -startOfWeekDaysBack);
  const gridEndKey = clock.isSunday
    ? addDaysToDateKey(weekStartKey, 13)
    : addDaysToDateKey(weekStartKey, 6);
  const now = new Date();

  return {
    dateInfo: {
      ...clock,
      vietnameseDate: formatVietnameseDate(clock.dateKey),
      isSimulated: false,
    },
    profile: {
      userId: "",
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      weeklyRerollTickets: 0,
      lastTicketWeek: "",
      redemptionPending: false,
      lastActiveDate: null,
      simulatedDate: null,
      createdAt: now,
      updatedAt: now,
      levelInfo,
      xpToday: 0,
      xpThisWeek: 0,
      completedTotalCount: 0,
      totalCatalogIdeas: ALL_IDEAS.length,
      journeyPercent: 0,
      freeCompletedCount: 0,
    },
    settings: {
      priorityCategories: [] as CategoryId[],
      maxDifficulty: "HuyenThoai" as Difficulty,
      maxMinutes: 60,
      morningReminder: "08:00",
      noonReminder: "12:30",
      eveningReminder: "20:30",
      soundEnabled: true,
      effectsEnabled: true,
      darkMode: false,
    },
    todayMission: null,
    history: [],
    categoryStats: CATEGORIES.map((c) => ({
      userId: "",
      categoryId: c.id,
      xp: 0,
      completedCount: 0,
    })),
    badges: ALL_BADGES.map((b) => ({
      id: b.id,
      name: b.name,
      description: b.description,
      conditionText: b.conditionText,
      icon: b.icon,
      color: b.color,
      target: b.target,
      progress: 0,
      unlocked: false,
      unlockedAt: null,
    })),
    challenges,
    last30Days: Array.from({ length: 30 }, (_, idx) => {
      const dk = addDaysToDateKey(clock.dateKey, idx - 29);
      return {
        dateKey: dk,
        label: `${dk.slice(8, 10)}/${dk.slice(5, 7)}`,
        xp: 0,
        completed: 0,
        status: "NONE",
      };
    }),
    heatmapDays: Array.from({ length: 84 }, (_, idx) => {
      const dk = addDaysToDateKey(gridEndKey, idx - 83);
      const isFuture = dk > clock.dateKey;
      return {
        dateKey: dk,
        vietnameseDate: formatVietnameseDate(dk),
        status: isFuture ? "UPCOMING" : "NONE",
        xpEarned: 0,
        ideaTitle: null,
      };
    }),
    favoriteIds: [] as string[],
    markedDoneIds: [] as string[],
    journals: [],
    activeFreeRandom: null,
  };
}
