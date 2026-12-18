import { prisma } from "@/lib/prisma";

export const LEGACY_USER_ID = "default";

/**
 * Moves the legacy shared "default" progress to a Google user's account.
 * Runs once: the legacy User row is deleted in the same transaction, so a
 * second user can never claim the same data. Returns true only when claimed.
 */
export async function claimLegacyData(userId: string): Promise<boolean> {
  if (!userId || userId === LEGACY_USER_ID) return false;

  try {
    return await prisma.$transaction(async (tx) => {
      // Lock the legacy owner row to make the claim atomic under concurrent logins
      const locked = await tx.$queryRaw<{ id: string }[]>`
        SELECT "id" FROM "User" WHERE "id" = ${LEGACY_USER_ID} FOR UPDATE
      `;
      if (locked.length === 0) return false;

      // Never merge into an account that already has its own progress
      const [existingProfile, existingMissions, existingJournals] = await Promise.all([
        tx.userProfile.findUnique({ where: { userId } }),
        tx.dailyMission.count({ where: { userId } }),
        tx.journalEntry.count({ where: { userId } }),
      ]);
      if (existingProfile || existingMissions > 0 || existingJournals > 0) {
        return false;
      }

      await tx.userProfile.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.userSettings.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.dailyMission.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.freeRandomLog.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.ideaPreference.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.journalEntry.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.unlockedBadge.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });
      await tx.categoryStat.updateMany({
        where: { userId: LEGACY_USER_ID },
        data: { userId },
      });

      // Deleting the legacy owner row marks the claim as done
      await tx.user.delete({ where: { id: LEGACY_USER_ID } });
      return true;
    });
  } catch {
    return false;
  }
}
