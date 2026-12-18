import { handleAuthedApi } from "@/lib/apiUtils";
import { rerollDailyMission } from "@/lib/missionService";

export async function POST() {
  return handleAuthedApi((userId) => rerollDailyMission(userId));
}
