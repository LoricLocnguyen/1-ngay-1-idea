import { handleApi } from "@/lib/apiUtils";
import { drawDailyMission } from "@/lib/missionService";

export async function POST() {
  return handleApi(() => drawDailyMission());
}
