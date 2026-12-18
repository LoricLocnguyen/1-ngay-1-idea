import { handleAuthedApi } from "@/lib/apiUtils";
import { completeDailyMission } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as {
      evidence?: string;
      moodBefore?: number;
      moodAfter?: number;
    };
    return completeDailyMission(userId, body);
  });
}
