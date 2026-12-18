import { handleAuthedApi } from "@/lib/apiUtils";
import { toggleEasierDailyMission } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as { useEasier?: boolean };
    return toggleEasierDailyMission(userId, body.useEasier !== false);
  });
}
