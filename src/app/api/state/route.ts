import { handleApi } from "@/lib/apiUtils";
import { getFullAppState } from "@/lib/stateService";

export const dynamic = "force-dynamic";

export async function GET() {
  return handleApi(() => getFullAppState());
}
