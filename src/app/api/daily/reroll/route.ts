import { handleApi } from "@/lib/apiUtils";
import { rerollDailyMission } from "@/lib/missionService";

export async function POST() {
  return handleApi(() => rerollDailyMission());
}
