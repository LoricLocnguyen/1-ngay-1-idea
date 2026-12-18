import { auth } from "@/auth";
import { AppShell } from "@/components/AppShell";
import { getAnonymousAppState, getFullAppState } from "@/lib/stateService";
import type { AppState } from "@/types/appState";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await auth();
  const userId = session?.user?.id ?? null;

  const initialState: AppState = userId
    ? await getFullAppState(userId)
    : getAnonymousAppState();

  const user = userId
    ? {
        name: session?.user?.name ?? null,
        email: session?.user?.email ?? null,
        image: session?.user?.image ?? null,
      }
    : null;

  return (
    <AppShell
      key={userId ?? "anonymous"}
      initialState={initialState}
      user={user}
    />
  );
}
