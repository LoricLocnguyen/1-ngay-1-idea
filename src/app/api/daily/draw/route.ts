import { handleAuthedApi } from "@/lib/apiUtils";
import { drawDailyMission } from "@/lib/missionService";

export async function POST() {
  return handleAuthedApi((userId) => drawDailyMission(userId));
}
