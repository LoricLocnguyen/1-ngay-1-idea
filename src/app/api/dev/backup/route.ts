import { NextRequest } from "next/server";
import { handleAuthedApi } from "@/lib/apiUtils";
import { exportBackupData, importBackupData } from "@/lib/missionService";

export const dynamic = "force-dynamic";

export async function GET() {
  return handleAuthedApi((userId) => exportBackupData(userId));
}

export async function POST(req: NextRequest) {
  return handleAuthedApi(async (userId) => {
    const body = await req.json();
    return importBackupData(userId, body);
  });
}
