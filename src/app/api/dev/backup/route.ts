import { NextRequest } from "next/server";
import { handleApi } from "@/lib/apiUtils";
import { exportBackupData, importBackupData } from "@/lib/missionService";

export const dynamic = "force-dynamic";

export async function GET() {
  return handleApi(() => exportBackupData());
}

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    const body = await req.json();
    return importBackupData(body);
  });
}
