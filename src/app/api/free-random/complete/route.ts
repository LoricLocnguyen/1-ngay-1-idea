import { handleApi } from "@/lib/apiUtils";
import { completeFreeRandom } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as { logId?: string };
    return completeFreeRandom(body.logId);
  });
}
