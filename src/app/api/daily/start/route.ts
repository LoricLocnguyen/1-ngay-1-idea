import { handleAuthedApi } from "@/lib/apiUtils";
import { startDailyMission } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as { moodBefore?: number };
    return startDailyMission(userId, body.moodBefore);
  });
}
