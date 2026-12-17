import { AppShell } from "@/components/AppShell";
import { getFullAppState } from "@/lib/stateService";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialState = await getFullAppState();
  return <AppShell initialState={initialState} />;
}
