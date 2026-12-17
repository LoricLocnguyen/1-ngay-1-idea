import { handleApi } from "@/lib/apiUtils";
import { saveJournalEntry } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleApi(async () => {
    const body = (await req.json().catch(() => ({}))) as {
      dateKey?: string;
      gratitude?: string;
      lesson?: string;
    };
    return saveJournalEntry({
      dateKey: body.dateKey,
      gratitude: body.gratitude ?? "",
      lesson: body.lesson ?? "",
    });
  });
}
