import { handleAuthedApi } from "@/lib/apiUtils";
import { resetAllProgress } from "@/lib/missionService";

export async function POST() {
  return handleAuthedApi((userId) => resetAllProgress(userId));
}
