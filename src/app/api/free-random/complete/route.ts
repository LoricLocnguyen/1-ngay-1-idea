import { handleAuthedApi } from "@/lib/apiUtils";
import { completeFreeRandom } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as { logId?: string };
    return completeFreeRandom(userId, body.logId);
  });
}
