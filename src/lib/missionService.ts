import { IDEA_MAP } from "@/data/ideas";
import { addDaysToDateKey } from "@/lib/date";
import { prisma } from "@/lib/prisma";
import { computeLevelInfo } from "@/lib/rpg";
import { selectDailyIdea, selectFreeRandomIdea } from "@/lib/selector";
import {
  evaluateAndUnlockBadges,
  getFullAppState,
  processDayRollover,
} from "@/lib/stateService";
import type { CategoryId, Difficulty, MoodPreset } from "@/types/idea";

function parsePriorityCategories(raw: string): CategoryId[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CategoryId[]) : [];
  } catch {
    return [];
  }
}

async function buildSelectionSets(userId: string, todayKey: string) {
  const windowStart = addDaysToDateKey(todayKey, -180);
  const [recentMissions, completedMissions, markedDonePrefs] = await Promise.all([
    prisma.dailyMission.findMany({
      where: { userId, dateKey: { gte: windowStart } },
      select: { ideaId: true },
    }),
    prisma.dailyMission.findMany({
      where: { userId, status: "COMPLETED" },
      select: { ideaId: true },
    }),
    prisma.ideaPreference.findMany({
      where: { userId, isMarkedDone: true },
      select: { ideaId: true },
    }),
  ]);

  const recentIdeaIds180Days = new Set(recentMissions.map((m) => m.ideaId));
  const completedIdeaIdsEver = new Set([
    ...completedMissions.map((m) => m.ideaId),
    ...markedDonePrefs.map((p) => p.ideaId),
  ]);

  return { recentIdeaIds180Days, completedIdeaIdsEver };
}

export async function drawDailyMission(userId: string) {
  const { profile, settings, clock } = await processDayRollover(userId);

  const existing = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: clock.dateKey } },
  });
  if (existing) {
    return getFullAppState(userId);
  }

  const { recentIdeaIds180Days, completedIdeaIdsEver } =
    await buildSelectionSets(userId, clock.dateKey);

  const idea = selectDailyIdea({
    recentIdeaIds180Days,
    completedIdeaIdsEver,
    priorityCategories: parsePriorityCategories(settings.priorityCategories),
    maxDifficulty: settings.maxDifficulty as Difficulty,
    maxMinutes: settings.maxMinutes,
    isSunday: clock.isSunday,
    isRedemption: profile.redemptionPending,
  });

  const isBoss = clock.isSunday;
  const isRedemption = profile.redemptionPending;
  const xpPotential = idea.xp * (isBoss ? 2 : 1);

  await prisma.dailyMission.create({
    data: {
      userId,
      dateKey: clock.dateKey,
      ideaId: idea.id,
      isEasierVersion: false,
      isBoss,
      isRedemption,
      xpPotential,
      status: "PENDING",
      stepsCompleted: "[false,false,false]",
    },
  });

  return getFullAppState(userId);
}

export async function rerollDailyMission(userId: string) {
  const { profile, settings, clock } = await processDayRollover(userId);
  const existing = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: clock.dateKey } },
  });

  if (!existing) {
    throw new Error("Chưa rút nhiệm vụ hôm nay để đổi.");
  }
  if (existing.status === "COMPLETED") {
    throw new Error("Nhiệm vụ hôm nay đã hoàn thành, không thể đổi.");
  }
  if (profile.weeklyRerollTickets <= 0) {
    throw new Error("Bạn đã hết vé đổi nhiệm vụ trong tuần này.");
  }

  const { recentIdeaIds180Days, completedIdeaIdsEver } =
    await buildSelectionSets(userId, clock.dateKey);

  const newIdea = selectDailyIdea({
    recentIdeaIds180Days,
    completedIdeaIdsEver,
    priorityCategories: parsePriorityCategories(settings.priorityCategories),
    maxDifficulty: settings.maxDifficulty as Difficulty,
    maxMinutes: settings.maxMinutes,
    isSunday: existing.isBoss,
    isRedemption: existing.isRedemption,
    excludeIdeaId: existing.ideaId,
  });

  const xpPotential = newIdea.xp * (existing.isBoss ? 2 : 1);

  await prisma.$transaction([
    prisma.dailyMission.update({
      where: { id: existing.id },
      data: {
        ideaId: newIdea.id,
        isEasierVersion: false,
        xpPotential,
        stepsCompleted: "[false,false,false]",
        status: "PENDING",
        startedAt: null,
      },
    }),
    prisma.userProfile.update({
      where: { userId },
      data: { weeklyRerollTickets: { decrement: 1 } },
    }),
  ]);

  return getFullAppState(userId);
}

export async function toggleEasierDailyMission(userId: string, useEasier: boolean) {
  const { clock } = await processDayRollover(userId);
  const existing = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: clock.dateKey } },
  });

  if (!existing) {
    throw new Error("Chưa có nhiệm vụ hôm nay.");
  }
  if (existing.status === "COMPLETED") {
    throw new Error("Nhiệm vụ hôm nay đã hoàn thành.");
  }

  const idea = IDEA_MAP.get(existing.ideaId);
  if (!idea) {
    throw new Error("Không tìm thấy dữ liệu ý tưởng.");
  }

  const baseXp = useEasier ? idea.easierVersion.xp : idea.xp;
  const xpPotential = baseXp * (existing.isBoss ? 2 : 1);

  await prisma.dailyMission.update({
    where: { id: existing.id },
    data: {
      isEasierVersion: useEasier,
      xpPotential,
    },
  });

  return getFullAppState(userId);
}

export async function startDailyMission(userId: string, moodBefore?: number) {
  const { clock } = await processDayRollover(userId);
  const existing = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: clock.dateKey } },
  });

  if (!existing) {
    throw new Error("Chưa có nhiệm vụ hôm nay.");
  }
  if (existing.status === "COMPLETED") {
    return getFullAppState(userId);
  }

  await prisma.dailyMission.update({
    where: { id: existing.id },
    data: {
      status: "IN_PROGRESS",
      startedAt: existing.startedAt ?? new Date(),
      ...(typeof moodBefore === "number" && moodBefore >= 1 && moodBefore <= 5
        ? { moodBefore }
        : {}),
    },
  });

  return getFullAppState(userId);
}

export async function toggleDailyStep(userId: string, stepIndex: number) {
  if (![0, 1, 2].includes(stepIndex)) {
    throw new Error("Chỉ số bước không hợp lệ.");
  }

  const { clock } = await processDayRollover(userId);
  const existing = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: clock.dateKey } },
  });

  if (!existing) {
    throw new Error("Chưa có nhiệm vụ hôm nay.");
  }
  if (existing.status === "COMPLETED") {
    throw new Error("Nhiệm vụ đã hoàn thành.");
  }

  let steps: [boolean, boolean, boolean] = [false, false, false];
  try {
    const parsed = JSON.parse(existing.stepsCompleted);
    if (Array.isArray(parsed) && parsed.length === 3) {
      steps = [Boolean(parsed[0]), Boolean(parsed[1]), Boolean(parsed[2])];
    }
  } catch {
    // fallback default
  }

  steps[stepIndex] = !steps[stepIndex];

  await prisma.dailyMission.update({
    where: { id: existing.id },
    data: {
      stepsCompleted: JSON.stringify(steps),
      status: existing.status === "PENDING" ? "IN_PROGRESS" : existing.status,
      startedAt: existing.startedAt ?? new Date(),
    },
  });

  return getFullAppState(userId);
}

export async function completeDailyMission(
  userId: string,
  input?: {
    evidence?: string;
    moodBefore?: number;
    moodAfter?: number;
  }
) {
  const { profile, clock } = await processDayRollover(userId);
  const existing = await prisma.dailyMission.findUnique({
    where: { userId_dateKey: { userId, dateKey: clock.dateKey } },
  });

  if (!existing) {
    throw new Error("Chưa rút nhiệm vụ hôm nay.");
  }
  if (existing.status === "COMPLETED") {
    throw new Error("Nhiệm vụ hôm nay đã được hoàn thành trước đó.");
  }

  const idea = IDEA_MAP.get(existing.ideaId);
  if (!idea) {
    throw new Error("Không tìm thấy ý tưởng của nhiệm vụ.");
  }

  let currentSteps: [boolean, boolean, boolean] = [false, false, false];
  try {
    const parsed = JSON.parse(existing.stepsCompleted);
    if (Array.isArray(parsed) && parsed.length === 3) {
      currentSteps = [Boolean(parsed[0]), Boolean(parsed[1]), Boolean(parsed[2])];
    }
  } catch {
    // default false
  }
  if (!currentSteps.every(Boolean)) {
    throw new Error("Vui lòng hoàn thành và đánh dấu đủ cả 3 bước thực hiện trước khi xác nhận.");
  }

  const finalEvidence = (input?.evidence ?? existing.evidence ?? "").trim();
  if (finalEvidence.length === 0) {
    throw new Error("Vui lòng viết ít nhất 1 dòng bằng chứng hoặc bài học trước khi hoàn thành.");
  }

  const xpAwarded = existing.xpPotential;
  const oldLevel = computeLevelInfo(profile.xp).level;
  let newLevelInfo = computeLevelInfo(profile.xp);

  const validMood = (m?: number) =>
    typeof m === "number" && m >= 1 && m <= 5 ? m : undefined;

  await prisma.$transaction(async (tx) => {
    // Claim the mission atomically so two requests cannot both award XP
    const claimed = await tx.dailyMission.updateMany({
      where: { id: existing.id, userId, status: { not: "COMPLETED" } },
      data: {
        status: "COMPLETED",
        xpEarned: xpAwarded,
        stepsCompleted: "[true,true,true]",
        startedAt: existing.startedAt ?? new Date(),
        completedAt: new Date(),
        evidence: finalEvidence,
        moodBefore: validMood(input?.moodBefore) ?? existing.moodBefore,
        moodAfter: validMood(input?.moodAfter) ?? existing.moodAfter,
      },
    });
    if (claimed.count === 0) {
      throw new Error("Nhiệm vụ hôm nay đã được hoàn thành trước đó.");
    }

    const freshProfile = await tx.userProfile.findUniqueOrThrow({
      where: { userId },
    });
    const newStreak = freshProfile.currentStreak + 1;
    const newLongestStreak = Math.max(freshProfile.longestStreak, newStreak);
    const newTotalXp = freshProfile.xp + xpAwarded;
    newLevelInfo = computeLevelInfo(newTotalXp);

    await tx.userProfile.update({
      where: { userId },
      data: {
        xp: newTotalXp,
        level: newLevelInfo.level,
        currentStreak: newStreak,
        longestStreak: newLongestStreak,
        lastActiveDate: clock.dateKey,
        redemptionPending: false,
      },
    });
    await tx.categoryStat.upsert({
      where: { userId_categoryId: { userId, categoryId: idea.categoryId } },
      create: {
        userId,
        categoryId: idea.categoryId,
        xp: xpAwarded,
        completedCount: 1,
      },
      update: {
        xp: { increment: xpAwarded },
        completedCount: { increment: 1 },
      },
    });
  });

  const { newlyUnlockedIds } = await evaluateAndUnlockBadges(userId);
  const state = await getFullAppState(userId);

  return {
    state,
    xpAwarded,
    leveledUp: newLevelInfo.level > oldLevel,
    newLevel: newLevelInfo.level,
    newlyUnlockedIds,
  };
}

export async function spinFreeRandom(userId: string, mood?: MoodPreset | null) {
  await processDayRollover(userId);

  const currentActive = await prisma.freeRandomLog.findFirst({
    where: { userId, status: "ACTIVE" },
    orderBy: { createdAt: "desc" },
  });

  if (currentActive) {
    await prisma.freeRandomLog.deleteMany({
      where: { userId, status: "ACTIVE" },
    });
  }

  const idea = selectFreeRandomIdea(mood, currentActive?.ideaId);

  await prisma.freeRandomLog.create({
    data: {
      userId,
      ideaId: idea.id,
      moodFilter: mood ?? null,
      status: "ACTIVE",
    },
  });

  return getFullAppState(userId);
}

export async function completeFreeRandom(userId: string, logId?: string) {
  const { profile } = await processDayRollover(userId);

  const activeLog = logId
    ? await prisma.freeRandomLog.findFirst({ where: { id: logId, userId } })
    : await prisma.freeRandomLog.findFirst({
        where: { userId, status: "ACTIVE" },
        orderBy: { createdAt: "desc" },
      });

  if (!activeLog || activeLog.status !== "ACTIVE") {
    throw new Error("Không có thử thách Random tự do nào đang hoạt động.");
  }

  const idea = IDEA_MAP.get(activeLog.ideaId);
  if (!idea) {
    throw new Error("Không tìm thấy dữ liệu thử thách.");
  }

  const xpAwarded = Math.max(20, Math.round(idea.xp * 0.5));
  const oldLevel = computeLevelInfo(profile.xp).level;
  let newLevelInfo = computeLevelInfo(profile.xp);

  await prisma.$transaction(async (tx) => {
    // Claim the free random log atomically so it can only be completed once
    const claimed = await tx.freeRandomLog.updateMany({
      where: { id: activeLog.id, userId, status: "ACTIVE" },
      data: {
        status: "COMPLETED",
        xpEarned: xpAwarded,
        completedAt: new Date(),
      },
    });
    if (claimed.count === 0) {
      throw new Error("Thử thách Random tự do này đã được hoàn thành trước đó.");
    }

    const freshProfile = await tx.userProfile.findUniqueOrThrow({
      where: { userId },
    });
    const newTotalXp = freshProfile.xp + xpAwarded;
    newLevelInfo = computeLevelInfo(newTotalXp);

    await tx.userProfile.update({
      where: { userId },
      data: {
        xp: newTotalXp,
        level: newLevelInfo.level,
      },
    });
    await tx.categoryStat.upsert({
      where: { userId_categoryId: { userId, categoryId: idea.categoryId } },
      create: {
        userId,
        categoryId: idea.categoryId,
        xp: xpAwarded,
        completedCount: 1,
      },
      update: {
        xp: { increment: xpAwarded },
        completedCount: { increment: 1 },
      },
    });
  });

  const { newlyUnlockedIds } = await evaluateAndUnlockBadges(userId);
  const state = await getFullAppState(userId);

  return {
    state,
    xpAwarded,
    leveledUp: newLevelInfo.level > oldLevel,
    newLevel: newLevelInfo.level,
    newlyUnlockedIds,
  };
}

export async function saveJournalEntry(
  userId: string,
  input: {
    dateKey?: string;
    gratitude: string;
    lesson: string;
  }
) {
  const { clock } = await processDayRollover(userId);
  const targetDateKey =
    input.dateKey && /^\d{4}-\d{2}-\d{2}$/.test(input.dateKey)
      ? input.dateKey
      : clock.dateKey;

  await prisma.journalEntry.upsert({
    where: { userId_dateKey: { userId, dateKey: targetDateKey } },
    create: {
      userId,
      dateKey: targetDateKey,
      gratitude: input.gratitude.trim(),
      lesson: input.lesson.trim(),
    },
    update: {
      gratitude: input.gratitude.trim(),
      lesson: input.lesson.trim(),
    },
  });

  const { newlyUnlockedIds } = await evaluateAndUnlockBadges(userId);
  const state = await getFullAppState(userId);

  return { state, newlyUnlockedIds };
}

export async function toggleIdeaPreference(
  userId: string,
  ideaId: string,
  field: "isFavorite" | "isMarkedDone"
) {
  if (!IDEA_MAP.has(ideaId)) {
    throw new Error("Không tìm thấy ý tưởng.");
  }

  const existing = await prisma.ideaPreference.findUnique({
    where: { userId_ideaId: { userId, ideaId } },
  });

  if (!existing) {
    await prisma.ideaPreference.create({
      data: {
        userId,
        ideaId,
        isFavorite: field === "isFavorite",
        isMarkedDone: field === "isMarkedDone",
      },
    });
  } else {
    await prisma.ideaPreference.update({
      where: { userId_ideaId: { userId, ideaId } },
      data: {
        [field]: !existing[field],
      },
    });
  }

  return getFullAppState(userId);
}

export async function updateUserSettings(
  userId: string,
  patch: {
    priorityCategories?: CategoryId[];
    maxDifficulty?: Difficulty;
    maxMinutes?: number;
    morningReminder?: string;
    noonReminder?: string;
    eveningReminder?: string;
    soundEnabled?: boolean;
    effectsEnabled?: boolean;
    darkMode?: boolean;
  }
) {
  await processDayRollover(userId);

  const data: Record<string, unknown> = {};
  if (Array.isArray(patch.priorityCategories)) {
    data.priorityCategories = JSON.stringify(patch.priorityCategories.slice(0, 3));
  }
  if (patch.maxDifficulty) data.maxDifficulty = patch.maxDifficulty;
  if (typeof patch.maxMinutes === "number") data.maxMinutes = patch.maxMinutes;
  if (typeof patch.morningReminder === "string") data.morningReminder = patch.morningReminder;
  if (typeof patch.noonReminder === "string") data.noonReminder = patch.noonReminder;
  if (typeof patch.eveningReminder === "string") data.eveningReminder = patch.eveningReminder;
  if (typeof patch.soundEnabled === "boolean") data.soundEnabled = patch.soundEnabled;
  if (typeof patch.effectsEnabled === "boolean") data.effectsEnabled = patch.effectsEnabled;
  if (typeof patch.darkMode === "boolean") data.darkMode = patch.darkMode;

  await prisma.userSettings.update({
    where: { userId },
    data,
  });

  return getFullAppState(userId);
}

export async function simulateDayAction(
  userId: string,
  action: "next_day" | "next_sunday" | "skip_day" | "reset_today"
) {
  const { profile, clock } = await processDayRollover(userId);

  let newSimulatedDate: string | null = profile.simulatedDate ?? null;
  if (action === "next_day") {
    newSimulatedDate = addDaysToDateKey(clock.dateKey, 1);
  } else if (action === "next_sunday") {
    const daysUntilSunday = clock.dayOfWeek === 0 ? 7 : 7 - clock.dayOfWeek;
    newSimulatedDate = addDaysToDateKey(clock.dateKey, daysUntilSunday);
  } else if (action === "skip_day") {
    newSimulatedDate = addDaysToDateKey(clock.dateKey, 2);
  } else if (action === "reset_today") {
    newSimulatedDate = null;
  }

  await prisma.userProfile.update({
    where: { userId },
    data: { simulatedDate: newSimulatedDate },
  });

  return getFullAppState(userId);
}

export async function resetAllProgress(userId: string) {
  await prisma.$transaction([
    prisma.dailyMission.deleteMany({ where: { userId } }),
    prisma.freeRandomLog.deleteMany({ where: { userId } }),
    prisma.ideaPreference.deleteMany({ where: { userId } }),
    prisma.journalEntry.deleteMany({ where: { userId } }),
    prisma.unlockedBadge.deleteMany({ where: { userId } }),
    prisma.categoryStat.deleteMany({ where: { userId } }),
    prisma.userProfile.deleteMany({ where: { userId } }),
    prisma.userSettings.deleteMany({ where: { userId } }),
  ]);

  return getFullAppState(userId);
}

export async function exportBackupData(userId: string) {
  await processDayRollover(userId);
  const [
    profile,
    settings,
    dailyMissions,
    freeRandomLogs,
    ideaPreferences,
    journalEntries,
    unlockedBadges,
    categoryStats,
  ] = await Promise.all([
    prisma.userProfile.findUnique({ where: { userId } }),
    prisma.userSettings.findUnique({ where: { userId } }),
    prisma.dailyMission.findMany({ where: { userId }, orderBy: { dateKey: "asc" } }),
    prisma.freeRandomLog.findMany({ where: { userId }, orderBy: { createdAt: "asc" } }),
    prisma.ideaPreference.findMany({ where: { userId } }),
    prisma.journalEntry.findMany({ where: { userId }, orderBy: { dateKey: "asc" } }),
    prisma.unlockedBadge.findMany({ where: { userId } }),
    prisma.categoryStat.findMany({ where: { userId } }),
  ]);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
    settings,
    dailyMissions,
    freeRandomLogs,
    ideaPreferences,
    journalEntries,
    unlockedBadges,
    categoryStats,
  };
}

export async function importBackupData(
  userId: string,
  payload: Record<string, unknown>
) {
  if (!payload || typeof payload !== "object" || payload.version !== 1) {
    throw new Error("Định dạng file sao lưu JSON không hợp lệ.");
  }

  const profile = payload.profile as Record<string, unknown> | null | undefined;
  const settings = payload.settings as Record<string, unknown> | null | undefined;
  const dailyMissions = Array.isArray(payload.dailyMissions)
    ? (payload.dailyMissions as Record<string, unknown>[])
    : [];
  const freeRandomLogs = Array.isArray(payload.freeRandomLogs)
    ? (payload.freeRandomLogs as Record<string, unknown>[])
    : [];
  const ideaPreferences = Array.isArray(payload.ideaPreferences)
    ? (payload.ideaPreferences as Record<string, unknown>[])
    : [];
  const journalEntries = Array.isArray(payload.journalEntries)
    ? (payload.journalEntries as Record<string, unknown>[])
    : [];
  const unlockedBadges = Array.isArray(payload.unlockedBadges)
    ? (payload.unlockedBadges as Record<string, unknown>[])
    : [];
  const categoryStats = Array.isArray(payload.categoryStats)
    ? (payload.categoryStats as Record<string, unknown>[])
    : [];

  await prisma.$transaction(async (tx) => {
    await tx.dailyMission.deleteMany({ where: { userId } });
    await tx.freeRandomLog.deleteMany({ where: { userId } });
    await tx.ideaPreference.deleteMany({ where: { userId } });
    await tx.journalEntry.deleteMany({ where: { userId } });
    await tx.unlockedBadge.deleteMany({ where: { userId } });
    await tx.categoryStat.deleteMany({ where: { userId } });
    await tx.userProfile.deleteMany({ where: { userId } });
    await tx.userSettings.deleteMany({ where: { userId } });

    if (profile) {
      await tx.userProfile.create({
        data: {
          userId,
          xp: Number(profile.xp ?? 0),
          level: Number(profile.level ?? 1),
          currentStreak: Number(profile.currentStreak ?? 0),
          longestStreak: Number(profile.longestStreak ?? 0),
          weeklyRerollTickets: Number(profile.weeklyRerollTickets ?? 1),
          lastTicketWeek: String(profile.lastTicketWeek ?? ""),
          redemptionPending: Boolean(profile.redemptionPending),
          lastActiveDate: profile.lastActiveDate ? String(profile.lastActiveDate) : null,
          simulatedDate: profile.simulatedDate ? String(profile.simulatedDate) : null,
        },
      });
    }

    if (settings) {
      await tx.userSettings.create({
        data: {
          userId,
          priorityCategories: String(settings.priorityCategories ?? "[]"),
          maxDifficulty: String(settings.maxDifficulty ?? "HuyenThoai"),
          maxMinutes: Number(settings.maxMinutes ?? 60),
          morningReminder: String(settings.morningReminder ?? "08:00"),
          noonReminder: String(settings.noonReminder ?? "12:30"),
          eveningReminder: String(settings.eveningReminder ?? "20:30"),
          soundEnabled: Boolean(settings.soundEnabled ?? true),
          effectsEnabled: Boolean(settings.effectsEnabled ?? true),
          darkMode: Boolean(settings.darkMode ?? false),
        },
      });
    }

    for (const m of dailyMissions) {
      if (!m.dateKey || !m.ideaId) continue;
      await tx.dailyMission.create({
        data: {
          userId,
          dateKey: String(m.dateKey),
          ideaId: String(m.ideaId),
          isEasierVersion: Boolean(m.isEasierVersion),
          isBoss: Boolean(m.isBoss),
          isRedemption: Boolean(m.isRedemption),
          xpPotential: Number(m.xpPotential ?? 50),
          xpEarned: Number(m.xpEarned ?? 0),
          status: String(m.status ?? "PENDING"),
          stepsCompleted: String(m.stepsCompleted ?? "[false,false,false]"),
          startedAt: m.startedAt ? new Date(String(m.startedAt)) : null,
          completedAt: m.completedAt ? new Date(String(m.completedAt)) : null,
          evidence: String(m.evidence ?? ""),
          moodBefore: typeof m.moodBefore === "number" ? m.moodBefore : null,
          moodAfter: typeof m.moodAfter === "number" ? m.moodAfter : null,
        },
      });
    }

    for (const f of freeRandomLogs) {
      if (!f.ideaId) continue;
      await tx.freeRandomLog.create({
        data: {
          userId,
          ideaId: String(f.ideaId),
          moodFilter: f.moodFilter ? String(f.moodFilter) : null,
          status: String(f.status ?? "ACTIVE"),
          xpEarned: Number(f.xpEarned ?? 0),
          completedAt: f.completedAt ? new Date(String(f.completedAt)) : null,
        },
      });
    }

    for (const p of ideaPreferences) {
      if (!p.ideaId) continue;
      await tx.ideaPreference.create({
        data: {
          userId,
          ideaId: String(p.ideaId),
          isFavorite: Boolean(p.isFavorite),
          isMarkedDone: Boolean(p.isMarkedDone),
        },
      });
    }

    for (const j of journalEntries) {
      if (!j.dateKey) continue;
      await tx.journalEntry.create({
        data: {
          userId,
          dateKey: String(j.dateKey),
          gratitude: String(j.gratitude ?? ""),
          lesson: String(j.lesson ?? ""),
        },
      });
    }

    for (const b of unlockedBadges) {
      if (!b.badgeId) continue;
      await tx.unlockedBadge.create({
        data: {
          userId,
          badgeId: String(b.badgeId),
          unlockedAt: b.unlockedAt ? new Date(String(b.unlockedAt)) : new Date(),
        },
      });
    }

    for (const s of categoryStats) {
      if (!s.categoryId) continue;
      await tx.categoryStat.create({
        data: {
          userId,
          categoryId: String(s.categoryId),
          xp: Number(s.xp ?? 0),
          completedCount: Number(s.completedCount ?? 0),
        },
      });
    }
  });

  return getFullAppState(userId);
}
