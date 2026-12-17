import { handleApi } from "@/lib/apiUtils";
import { completeDailyMission } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as {
      evidence?: string;
      moodBefore?: number;
      moodAfter?: number;
    };
    return completeDailyMission(body);
  });
}
