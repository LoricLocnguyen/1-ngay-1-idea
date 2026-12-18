import assert from "node:assert/strict";
import { ALL_IDEAS } from "../src/data/ideas";
import {
  addDaysToDateKey,
  diffDaysDateKey,
  formatBangkokDateKey,
  formatVietnameseDate,
  getBangkokClock,
  getIsoWeekKey,
} from "../src/lib/date";
import {
  completeDailyMission,
  completeFreeRandom,
  drawDailyMission,
  exportBackupData,
  importBackupData,
  rerollDailyMission,
  resetAllProgress,
  saveJournalEntry,
  simulateDayAction,
  spinFreeRandom,
  toggleDailyStep,
  toggleEasierDailyMission,
} from "../src/lib/missionService";
import { prisma } from "../src/lib/prisma";
import {
  ALL_BADGES,
  buildStreakChallenges,
  computeLevelInfo,
  getTitleForLevel,
  xpRequiredForStep,
} from "../src/lib/rpg";
import { selectDailyIdea, selectFreeRandomIdea } from "../src/lib/selector";
import { getFullAppState } from "../src/lib/stateService";

async function runTests() {
  console.log("=== KIỂM TRA LOGIC HỆ THỐNG ===");

  // 0. Database test must be Postgres, never SQLite
  const dbUrl = process.env.DATABASE_URL ?? "";
  if (!/^postgres(ql)?:\/\//.test(dbUrl)) {
    throw new Error(
      "DATABASE_URL phải là chuỗi kết nối Postgres của database test (không dùng SQLite)."
    );
  }
  try {
    const parsed = new URL(dbUrl);
    console.log(`Database test: ${parsed.hostname}:${parsed.port || 5432}${parsed.pathname}`);
  } catch {
    // ignore parse error; Prisma will report it
  }

  // 1. Date helpers
  assert.equal(addDaysToDateKey("2026-12-17", 1), "2026-12-18");
  assert.equal(addDaysToDateKey("2026-12-31", 1), "2027-01-01");
  assert.equal(diffDaysDateKey("2026-12-10", "2026-12-17"), 7);
  assert.equal(getIsoWeekKey("2026-12-17"), "2026-W51");
  assert.equal(formatVietnameseDate("2026-12-20").startsWith("Chủ nhật"), true);

  const sundayClock = getBangkokClock("2026-12-20");
  assert.equal(sundayClock.isSunday, true);
  assert.equal(sundayClock.dayOfWeek, 0);

  // 1b. Timezone: server chạy UTC (Vercel) nhưng ngày nhiệm vụ phải theo giờ Việt Nam (Asia/Bangkok, UTC+7)
  assert.equal(formatBangkokDateKey(new Date("2026-12-17T16:59:59Z")), "2026-12-17");
  assert.equal(formatBangkokDateKey(new Date("2026-12-17T17:00:00Z")), "2026-12-18");
  const bkkMidnight = getBangkokClock(null, new Date("2026-12-17T17:00:00Z"));
  assert.equal(bkkMidnight.dateKey, "2026-12-18");
  assert.equal(bkkMidnight.hour, 0);
  assert.equal(bkkMidnight.minute, 0);
  assert.equal(bkkMidnight.secondsUntilMidnight, 86400);
  // Boss Chủ nhật theo đúng ngày Việt Nam
  const sundayStartInUtc = getBangkokClock(null, new Date("2026-12-19T17:00:00Z"));
  assert.equal(sundayStartInUtc.dateKey, "2026-12-20");
  assert.equal(sundayStartInUtc.isSunday, true);
  const stillSunday = getBangkokClock(null, new Date("2026-12-20T16:59:59Z"));
  assert.equal(stillSunday.dateKey, "2026-12-20");
  assert.equal(stillSunday.isSunday, true);
  const mondayInBangkok = getBangkokClock(null, new Date("2026-12-20T17:00:00Z"));
  assert.equal(mondayInBangkok.dateKey, "2026-12-21");
  assert.equal(mondayInBangkok.isSunday, false);

  // 2. RPG helpers
  assert.equal(xpRequiredForStep(1), 100);
  assert.equal(xpRequiredForStep(2), 175);
  const lv1 = computeLevelInfo(0);
  assert.equal(lv1.level, 1);
  assert.equal(lv1.title, "Tân binh");
  const lv2 = computeLevelInfo(100);
  assert.equal(lv2.level, 2);
  assert.equal(lv2.xpIntoLevel, 0);
  assert.equal(getTitleForLevel(50), "Huyền thoại 1.000 ngày");
  assert.equal(ALL_BADGES.length, 20);
  const challenges = buildStreakChallenges(5, 8);
  assert.equal(challenges[0].completed, true);
  assert.equal(challenges[1].completed, false);

  // 3. Selector logic
  const recentSet = new Set(ALL_IDEAS.slice(0, 50).map((i) => i.id));
  const pickedNormal = selectDailyIdea({
    recentIdeaIds180Days: recentSet,
    completedIdeaIdsEver: new Set(),
    priorityCategories: ["tot-hon"],
    maxDifficulty: "Vua",
    maxMinutes: 15,
    isSunday: false,
    isRedemption: false,
  });
  assert.equal(recentSet.has(pickedNormal.id), false);
  assert.ok(pickedNormal.difficulty === "De" || pickedNormal.difficulty === "Vua");
  assert.ok(pickedNormal.estimatedMinutes <= 15);

  const pickedBoss = selectDailyIdea({
    recentIdeaIds180Days: new Set(),
    completedIdeaIdsEver: new Set(),
    priorityCategories: [],
    maxDifficulty: "De",
    maxMinutes: 60,
    isSunday: true,
    isRedemption: false,
  });
  assert.ok(
    pickedBoss.difficulty === "Kho" || pickedBoss.difficulty === "HuyenThoai",
    "Boss Chủ nhật phải chọn Khó hoặc Huyền thoại"
  );

  const pickedRedemption = selectDailyIdea({
    recentIdeaIds180Days: new Set(),
    completedIdeaIdsEver: new Set(),
    priorityCategories: [],
    maxDifficulty: "HuyenThoai",
    maxMinutes: 60,
    isSunday: false,
    isRedemption: true,
  });
  assert.equal(pickedRedemption.difficulty, "De");
  assert.ok(pickedRedemption.estimatedMinutes <= 15);

  const tiredIdea = selectFreeRandomIdea("tired");
  assert.ok(
    (tiredIdea.categoryId === "healthy" || tiredIdea.categoryId === "thuc-tinh") &&
      tiredIdea.difficulty === "De" &&
      tiredIdea.estimatedMinutes <= 15
  );
  const boredIdea = selectFreeRandomIdea("bored");
  assert.ok(
    (boredIdea.categoryId === "vui-ve" || boredIdea.categoryId === "sang-tao") &&
      (boredIdea.difficulty === "De" || boredIdea.difficulty === "Vua")
  );
  const breakIdea = selectFreeRandomIdea("breakthrough");
  assert.ok(
    breakIdea.difficulty === "Kho" || breakIdea.difficulty === "HuyenThoai"
  );

  // 4. End-to-end DB & mission workflow (preserves & restores pre-existing DB data in finally)
  const preTestSnapshot = await exportBackupData();
  try {
    await resetAllProgress();

    // First run on an empty database must create default records (XP=0, Level=1, Streak=0, 1 ticket)
    const freshState = await getFullAppState();
    assert.equal(freshState.profile.xp, 0);
    assert.equal(freshState.profile.level, 1);
    assert.equal(freshState.profile.currentStreak, 0);
    assert.equal(freshState.profile.longestStreak, 0);
    assert.equal(freshState.profile.weeklyRerollTickets, 1);
    assert.equal(freshState.todayMission, null);

    // Draw daily mission
    const s1 = await drawDailyMission();
    assert.ok(s1.todayMission, "Phải rút được nhiệm vụ hôm nay");
    const firstIdeaId = s1.todayMission.ideaId;

    // Reroll using weekly ticket
    const s2 = await rerollDailyMission();
    assert.equal(s2.profile.weeklyRerollTickets, 0);
    assert.notEqual(s2.todayMission?.ideaId, firstIdeaId);

    // Cannot reroll again when tickets = 0
    await assert.rejects(() => rerollDailyMission());

    // Switch to easier version
    const s3 = await toggleEasierDailyMission(true);
    assert.equal(s3.todayMission?.isEasierVersion, true);

    // Toggle step 0 only -> cannot complete without all 3 steps
    const s4 = await toggleDailyStep(0);
    assert.equal(s4.todayMission?.stepsCompleted[0], true);
    assert.equal(s4.todayMission?.status, "IN_PROGRESS");
    await assert.rejects(() =>
      completeDailyMission({ evidence: "Chưa tick đủ bước" })
    );

    // Tick remaining steps 1 & 2 -> cannot complete without evidence
    await toggleDailyStep(1);
    await toggleDailyStep(2);
    await assert.rejects(() =>
      completeDailyMission({ evidence: "   " })
    );

    // Complete daily mission properly
    const comp = await completeDailyMission({
      evidence: "Test hoàn thành",
      moodBefore: 3,
      moodAfter: 5,
    });
    assert.ok(comp.xpAwarded > 0);
    assert.equal(comp.state.profile.currentStreak, 1);
    assert.ok(comp.newlyUnlockedIds.includes("first-quest"));

    // Cannot complete twice (no double XP)
    await assert.rejects(() =>
      completeDailyMission({ evidence: "Bấm lại lần hai" })
    );
    const afterDouble = await getFullAppState();
    assert.equal(afterDouble.profile.xp, comp.state.profile.xp);
    assert.equal(afterDouble.profile.currentStreak, 1);

    // Backup export/import roundtrip
    const backup = await exportBackupData();
    await resetAllProgress();
    const restored = await importBackupData(backup);
    assert.equal(restored.profile.xp, comp.state.profile.xp);
    assert.equal(restored.profile.currentStreak, 1);

    // Spin & complete Free Random
    const sFree = await spinFreeRandom("tired");
    assert.ok(sFree.activeFreeRandom?.idea);
    const compFree = await completeFreeRandom(sFree.activeFreeRandom?.id);
    assert.ok(compFree.xpAwarded >= 20);
    assert.equal(compFree.state.profile.freeCompletedCount, 1);

    // Save Journal
    const jRes = await saveJournalEntry({
      gratitude: "Biết ơn ngày mới",
      lesson: "Kỷ luật tạo tự do",
    });
    assert.equal(jRes.state.journals.length, 1);

    // Simulate skipping a day -> streak breaks, redemptionPending becomes true, missed day recorded
    const skipped = await simulateDayAction("skip_day");
    assert.equal(skipped.profile.currentStreak, 0);
    assert.equal(skipped.profile.redemptionPending, true);
    assert.ok(
      skipped.history.some((m) => m.status === "MISSED"),
      "Ngày bỏ lỡ phải được ghi nhận trong lịch sử"
    );
    assert.ok(
      skipped.heatmapDays.some((d) => d.status === "MISSED") &&
        skipped.heatmapDays.some((d) => d.status === "UPCOMING"),
      "Heatmap phải thể hiện cả ngày bỏ lỡ và ngày chưa tới"
    );

    // Simulate jumping to Sunday -> Boss day
    const sunday = await simulateDayAction("next_sunday");
    assert.equal(sunday.dateInfo.isSunday, true);
    const sundayDraw = await drawDailyMission();
    assert.equal(sundayDraw.todayMission?.isBoss, true);
    assert.equal(
      sundayDraw.todayMission?.xpPotential,
      (sundayDraw.todayMission?.idea?.xp ?? 0) * 2
    );

    console.log("✅ TẤT CẢ KIỂM TRA LOGIC ĐỀU ĐẠT!");
  } finally {
    await importBackupData(preTestSnapshot as unknown as Record<string, unknown>);
    await prisma.$disconnect();
  }
}

runTests().catch((err) => {
  console.error("❌ TEST THẤT BẠI:", err);
  process.exit(1);
});
