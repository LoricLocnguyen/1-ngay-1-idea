import { handleAuthedApi } from "@/lib/apiUtils";
import { simulateDayAction } from "@/lib/missionService";

export async function POST(req: Request) {
  return handleAuthedApi(async (userId) => {
    const body = (await req.json().catch(() => ({}))) as {
      action?: "next_day" | "next_sunday" | "skip_day" | "reset_today";
    };
    const valid = ["next_day", "next_sunday", "skip_day", "reset_today"];
    if (!body.action || !valid.includes(body.action)) {
      throw new Error("Hành động mô phỏng ngày không hợp lệ.");
    }
    return simulateDayAction(userId, body.action);
  });
}
