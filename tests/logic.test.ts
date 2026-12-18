import assert from "node:assert/strict";
import { ALL_IDEAS } from "../src/data/ideas";
import { claimLegacyData, LEGACY_USER_ID } from "../src/lib/authService";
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
  resetAllProgress,
  rerollDailyMission,
  saveJournalEntry,
  simulateDayAction,
  spinFreeRandom,
  toggleDailyStep,
  toggleEasierDailyMission,
  toggleIdeaPreference,
  updateUserSettings,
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

const TEST_USER_IDS = ["test-user-a", "test-user-b", "test-user-c", "test-user-d"];

async function cleanupUsers() {
  await prisma.user.deleteMany({
    where: { id: { in: [...TEST_USER_IDS, LEGACY_USER_ID] } },
  });
}

async function createTestUser(id: string, name: string) {
  return prisma.user.create({
    data: { id, name, email: `${id}@test.local` },
  });
}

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

  // 4. Per-user DB workflow, isolation, and legacy claim (test database only)
  await cleanupUsers();
  try {
    const userA = await createTestUser("test-user-a", "Người dùng A");
    const userB = await createTestUser("test-user-b", "Người dùng B");

    // First run for A on an empty account creates default records for A only
    const freshA = await getFullAppState(userA.id);
    assert.equal(freshA.profile.xp, 0);
    assert.equal(freshA.profile.level, 1);
    assert.equal(freshA.profile.currentStreak, 0);
    assert.equal(freshA.profile.longestStreak, 0);
    assert.equal(freshA.profile.weeklyRerollTickets, 1);
    assert.equal(freshA.todayMission, null);

    // B must still have nothing created/shared by A
    const bProfilesBefore = await prisma.userProfile.count({ where: { userId: userB.id } });
    assert.equal(bProfilesBefore, 0, "Đăng nhập/xem của A không được tạo hồ sơ cho B");
    const freshB = await getFullAppState(userB.id);
    assert.equal(freshB.profile.xp, 0);
    assert.equal(freshB.todayMission, null);

    // Draw daily mission for A
    const s1 = await drawDailyMission(userA.id);
    assert.ok(s1.todayMission, "Phải rút được nhiệm vụ hôm nay");
    const firstIdeaId = s1.todayMission.ideaId;

    // Reroll using weekly ticket
    const s2 = await rerollDailyMission(userA.id);
    assert.equal(s2.profile.weeklyRerollTickets, 0);
    assert.notEqual(s2.todayMission?.ideaId, firstIdeaId);
    await assert.rejects(() => rerollDailyMission(userA.id));

    // Easier version & step rules
    const s3 = await toggleEasierDailyMission(userA.id, true);
    assert.equal(s3.todayMission?.isEasierVersion, true);

    const s4 = await toggleDailyStep(userA.id, 0);
    assert.equal(s4.todayMission?.stepsCompleted[0], true);
    assert.equal(s4.todayMission?.status, "IN_PROGRESS");
    await assert.rejects(() =>
      completeDailyMission(userA.id, { evidence: "Chưa tick đủ bước" })
    );

    await toggleDailyStep(userA.id, 1);
    await toggleDailyStep(userA.id, 2);
    await assert.rejects(() =>
      completeDailyMission(userA.id, { evidence: "   " })
    );

    const comp = await completeDailyMission(userA.id, {
      evidence: "Test hoàn thành",
      moodBefore: 3,
      moodAfter: 5,
    });
    assert.ok(comp.xpAwarded > 0);
    assert.equal(comp.state.profile.currentStreak, 1);
    assert.ok(comp.newlyUnlockedIds.includes("first-quest"));

    // Cannot complete twice (no double XP)
    await assert.rejects(() =>
      completeDailyMission(userA.id, { evidence: "Bấm lại lần hai" })
    );
    const afterDouble = await getFullAppState(userA.id);
    assert.equal(afterDouble.profile.xp, comp.state.profile.xp);
    assert.equal(afterDouble.profile.currentStreak, 1);

    // ----- Isolation: A and B never see or edit each other's data -----
    const stateBAfterA = await getFullAppState(userB.id);
    assert.equal(stateBAfterA.profile.xp, 0, "B không được thấy XP của A");
    assert.equal(stateBAfterA.profile.currentStreak, 0);
    assert.equal(stateBAfterA.todayMission, null, "B không được thấy nhiệm vụ của A");
    assert.equal(stateBAfterA.history.length, 0);
    assert.equal(stateBAfterA.badges.filter((b) => b.unlocked).length, 0);

    // B draws its own mission; A's mission must stay intact
    const bDraw = await drawDailyMission(userB.id);
    assert.ok(bDraw.todayMission);
    const aAfterBDraw = await getFullAppState(userA.id);
    assert.equal(aAfterBDraw.todayMission?.status, "COMPLETED");
    assert.equal(aAfterBDraw.todayMission?.ideaId, s2.todayMission?.ideaId);
    assert.equal(aAfterBDraw.profile.xp, comp.state.profile.xp);

    // Same idea can be favorited by both users (composite key per user)
    const favIdeaId = ALL_IDEAS[0].id;
    const aFav = await toggleIdeaPreference(userA.id, favIdeaId, "isFavorite");
    const bFav = await toggleIdeaPreference(userB.id, favIdeaId, "isFavorite");
    assert.deepEqual(aFav.favoriteIds, [favIdeaId]);
    assert.deepEqual(bFav.favoriteIds, [favIdeaId]);
    await toggleIdeaPreference(userA.id, favIdeaId, "isFavorite");
    const bAfterAUnfav = await getFullAppState(userB.id);
    assert.deepEqual(bAfterAUnfav.favoriteIds, [favIdeaId], "A bỏ yêu thích không được ảnh hưởng B");

    // Settings isolation
    await updateUserSettings(userA.id, { maxMinutes: 15, darkMode: true });
    const aSettings = await getFullAppState(userA.id);
    const bSettings = await getFullAppState(userB.id);
    assert.equal(aSettings.settings.maxMinutes, 15);
    assert.equal(aSettings.settings.darkMode, true);
    assert.equal(bSettings.settings.maxMinutes, 60, "Cài đặt của B phải giữ mặc định");
    assert.equal(bSettings.settings.darkMode, false);
    await updateUserSettings(userA.id, { maxMinutes: 60, darkMode: false });

    // Journal isolation + same day allowed for both users
    const aJournal = await saveJournalEntry(userA.id, {
      gratitude: "Biết ơn ngày mới",
      lesson: "Kỷ luật tạo tự do",
    });
    assert.equal(aJournal.state.journals.length, 1);
    const bJournalBefore = await getFullAppState(userB.id);
    assert.equal(bJournalBefore.journals.length, 0, "B không được thấy nhật ký của A");
    const bJournal = await saveJournalEntry(userB.id, {
      gratitude: "Cảm ơn B",
      lesson: "Bài học B",
    });
    assert.equal(bJournal.state.journals.length, 1);
    assert.equal(bJournal.state.journals[0].gratitude, "Cảm ơn B");
    const aJournalAfterB = await getFullAppState(userA.id);
    assert.equal(aJournalAfterB.journals[0].gratitude, "Biết ơn ngày mới");

    // Free Random: B cannot complete A's log by id
    const aFree = await spinFreeRandom(userA.id, "tired");
    assert.ok(aFree.activeFreeRandom?.idea);
    await assert.rejects(
      () => completeFreeRandom(userB.id, aFree.activeFreeRandom!.id),
      "B không được hoàn thành thử thách Random của A"
    );
    const bFreeState = await getFullAppState(userB.id);
    assert.equal(bFreeState.activeFreeRandom, null);
    assert.equal(bFreeState.profile.freeCompletedCount, 0);
    const compFree = await completeFreeRandom(userA.id, aFree.activeFreeRandom!.id);
    assert.ok(compFree.xpAwarded >= 20);
    assert.equal(compFree.state.profile.freeCompletedCount, 1);

    // Backup export/import roundtrip stays inside A's account
    const bBeforeImport = await getFullAppState(userB.id);
    const backup = await exportBackupData(userA.id);
    const aXpBefore = compFree.state.profile.xp;
    await resetAllProgress(userA.id);
    const afterResetA = await getFullAppState(userA.id);
    assert.equal(afterResetA.profile.xp, 0);
    const bAfterAReset = await getFullAppState(userB.id);
    assert.equal(bAfterAReset.profile.xp, bBeforeImport.profile.xp, "Reset của A không được xóa B");
    assert.ok(bAfterAReset.todayMission, "Nhiệm vụ của B phải còn sau khi A reset");
    const restored = await importBackupData(userA.id, backup as unknown as Record<string, unknown>);
    assert.equal(restored.profile.xp, aXpBefore);
    assert.equal(restored.profile.currentStreak, 1);

    // Simulate skipping a day for A -> streak breaks, redemptionPending true, B not affected
    const skipped = await simulateDayAction(userA.id, "skip_day");
    assert.equal(skipped.profile.currentStreak, 0);
    assert.equal(skipped.profile.redemptionPending, true);
    assert.ok(skipped.history.some((m) => m.status === "MISSED"));
    const bAfterASkip = await getFullAppState(userB.id);
    assert.equal(bAfterASkip.dateInfo.isSimulated, false, "Mô phỏng ngày của A không được ảnh hưởng B");
    assert.equal(bAfterASkip.profile.redemptionPending, false);

    // Simulate jumping to Sunday -> Boss day
    const sunday = await simulateDayAction(userA.id, "next_sunday");
    assert.equal(sunday.dateInfo.isSunday, true);
    const sundayDraw = await drawDailyMission(userA.id);
    assert.equal(sundayDraw.todayMission?.isBoss, true);
    assert.equal(
      sundayDraw.todayMission?.xpPotential,
      (sundayDraw.todayMission?.idea?.xp ?? 0) * 2
    );

    // ----- Claim legacy "default" profile: exactly once -----
    const clock = getBangkokClock();
    await prisma.user.create({
      data: { id: LEGACY_USER_ID, name: "Hồ sơ dùng chung cũ", email: null },
    });
    await prisma.userProfile.create({
      data: {
        userId: LEGACY_USER_ID,
        xp: 275,
        level: 3,
        currentStreak: 4,
        longestStreak: 6,
        weeklyRerollTickets: 1,
        lastTicketWeek: clock.isoWeekKey,
        lastActiveDate: clock.dateKey,
        redemptionPending: false,
      },
    });
    await prisma.userSettings.create({
      data: {
        userId: LEGACY_USER_ID,
        priorityCategories: JSON.stringify(["healthy"]),
        maxDifficulty: "Kho",
        maxMinutes: 30,
        darkMode: true,
      },
    });
    await prisma.dailyMission.create({
      data: {
        userId: LEGACY_USER_ID,
        dateKey: clock.dateKey,
        ideaId: ALL_IDEAS[0].id,
        xpPotential: 100,
        xpEarned: 100,
        status: "COMPLETED",
        stepsCompleted: "[true,true,true]",
        evidence: "Thành tích cũ cần giữ nguyên",
        completedAt: new Date(),
      },
    });
    await prisma.unlockedBadge.create({
      data: { userId: LEGACY_USER_ID, badgeId: "first-quest" },
    });
    await prisma.categoryStat.create({
      data: { userId: LEGACY_USER_ID, categoryId: ALL_IDEAS[0].categoryId, xp: 100, completedCount: 1 },
    });

    const userC = await createTestUser("test-user-c", "Chủ dự án");
    const userD = await createTestUser("test-user-d", "Người đến sau");

    // Second user (D) tries to claim first -> takes it only if it is still there.
    // Simulate real order: owner (C) logs in first.
    const claimedByC = await claimLegacyData(userC.id);
    assert.equal(claimedByC, true, "Lần đăng nhập đầu của chủ hồ sơ phải claim được dữ liệu default");
    const stateC = await getFullAppState(userC.id);
    assert.equal(stateC.profile.xp, 275, "XP cũ phải được giữ nguyên");
    assert.equal(stateC.profile.currentStreak, 4, "Streak cũ phải được giữ nguyên");
    assert.equal(stateC.profile.longestStreak, 6);
    assert.equal(stateC.todayMission?.status, "COMPLETED", "Nhiệm vụ hôm nay phải còn nguyên");
    assert.equal(stateC.todayMission?.evidence, "Thành tích cũ cần giữ nguyên");
    assert.equal(stateC.history.length, 1);
    assert.equal(stateC.settings.maxMinutes, 30);
    assert.equal(stateC.settings.darkMode, true);
    assert.ok(stateC.badges.find((b) => b.id === "first-quest")?.unlocked);

    // Legacy owner row is gone -> claiming again fails, second user gets nothing
    const claimedAgainByC = await claimLegacyData(userC.id);
    assert.equal(claimedAgainByC, false);
    const claimedByD = await claimLegacyData(userD.id);
    assert.equal(claimedByD, false, "Người dùng thứ hai không được cướp hồ sơ đã claim");
    const stateD = await getFullAppState(userD.id);
    assert.equal(stateD.profile.xp, 0, "Người dùng thứ hai bắt đầu từ 0");
    assert.equal(stateD.todayMission, null);
    assert.equal(stateD.journals.length, 0);
    const legacyRow = await prisma.user.findUnique({ where: { id: LEGACY_USER_ID } });
    assert.equal(legacyRow, null, "Hồ sơ default phải bị xoá sau khi claim");
    // Owner C still has the data untouched after D's login
    const stateCAfterD = await getFullAppState(userC.id);
    assert.equal(stateCAfterD.profile.xp, 275);
    assert.equal(stateCAfterD.todayMission?.evidence, "Thành tích cũ cần giữ nguyên");

    console.log("✅ TẤT CẢ KIỂM TRA LOGIC ĐỀU ĐẠT! (gồm cách ly 2 tài khoản + claim hồ sơ default 1 lần)");
  } finally {
    await cleanupUsers();
    await prisma.$disconnect();
  }
}

runTests().catch((err) => {
  console.error("❌ TEST THẤT BẠI:", err);
  process.exit(1);
});
