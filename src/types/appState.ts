import type { getFullAppState } from "@/lib/stateService";

export type AppState = Awaited<ReturnType<typeof getFullAppState>>;
export type HydratedDailyMission = NonNullable<AppState["todayMission"]>;
export type BadgeItem = AppState["badges"][number];
export type JournalItem = AppState["journals"][number];

export interface CompletionReward {
  xpAwarded: number;
  leveledUp: boolean;
  newLevel: number;
  newlyUnlockedIds: string[];
}
