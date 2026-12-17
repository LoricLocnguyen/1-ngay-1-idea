import { handleApi } from "@/lib/apiUtils";
import { updateUserSettings } from "@/lib/missionService";
import type { CategoryId, Difficulty } from "@/types/idea";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as {
      priorityCategories?: CategoryId[];
      maxDifficulty?: Difficulty;
      maxMinutes?: number;
      morningReminder?: string;
      noonReminder?: string;
      eveningReminder?: string;
      soundEnabled?: boolean;
      effectsEnabled?: boolean;
      darkMode?: boolean;
    };
    return updateUserSettings(body);
  });
}
