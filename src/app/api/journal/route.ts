import { handleAuthedApi } from "@/lib/apiUtils";
import { saveJournalEntry } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as {
      dateKey?: string;
      gratitude?: string;
      lesson?: string;
    };
    return saveJournalEntry(userId, {
      dateKey: body.dateKey,
      gratitude: body.gratitude ?? "",
      lesson: body.lesson ?? "",
    });
  });
}
