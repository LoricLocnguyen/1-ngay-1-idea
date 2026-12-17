import { handleApi } from "@/lib/apiUtils";
import { toggleDailyStep } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as { stepIndex?: number };
    return toggleDailyStep(Number(body.stepIndex));
  });
}
