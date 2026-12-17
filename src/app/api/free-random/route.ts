import { handleApi } from "@/lib/apiUtils";
import { spinFreeRandom } from "@/lib/missionService";
import type { MoodPreset } from "@/types/idea";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as {
      mood?: MoodPreset | null;
    };
    return spinFreeRandom(body.mood ?? null);
  });
}
