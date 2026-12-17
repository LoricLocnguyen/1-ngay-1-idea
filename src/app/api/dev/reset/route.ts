import { handleApi } from "@/lib/apiUtils";
import { resetAllProgress } from "@/lib/missionService";

export async function POST() {
  return handleApi(() => resetAllProgress());
}
