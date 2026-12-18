import { handleAuthedApi } from "@/lib/apiUtils";
import { toggleIdeaPreference } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as {
      ideaId?: string;
      field?: "isFavorite" | "isMarkedDone";
    };
    if (!body.ideaId || (body.field !== "isFavorite" && body.field !== "isMarkedDone")) {
      throw new Error("Thiếu thông tin ideaId hoặc field hợp lệ.");
    }
    return toggleIdeaPreference(userId, body.ideaId, body.field);
  });
}
