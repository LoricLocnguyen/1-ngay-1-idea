import { handleAuthedApi } from "@/lib/apiUtils";
import { toggleDailyStep } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as { stepIndex?: number };
    return toggleDailyStep(userId, Number(body.stepIndex));
  });
}
