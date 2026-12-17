import { handleApi } from "@/lib/apiUtils";
import { toggleIdeaPreference } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as {
      ideaId?: string;
      field?: "isFavorite" | "isMarkedDone";
    };
    if (!body.ideaId || (body.field !== "isFavorite" && body.field !== "isMarkedDone")) {
      throw new Error("Thiếu thông tin ideaId hoặc field hợp lệ.");
    }
    return toggleIdeaPreference(body.ideaId, body.field);
  });
}
