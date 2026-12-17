import { handleApi } from "@/lib/apiUtils";
import { startDailyMission } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as { moodBefore?: number };
    return startDailyMission(body.moodBefore);
  });
}
