import { handleAuthedApi } from "@/lib/apiUtils";
import { spinFreeRandom } from "@/lib/missionService";
import type { MoodPreset } from "@/types/idea";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as {
      mood?: MoodPreset | null;
    };
    return spinFreeRandom(userId, body.mood ?? null);
  });
}
