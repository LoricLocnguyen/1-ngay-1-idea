import { handleApi } from "@/lib/apiUtils";
import { toggleEasierDailyMission } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as { useEasier?: boolean };
    return toggleEasierDailyMission(body.useEasier !== false);
  });
}
