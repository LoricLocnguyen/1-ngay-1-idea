import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function handleApi<T>(fn: () => Promise<T>) {
  try {
    const data = await fn();
    return NextResponse.json(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function getSessionUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}

/**
 * Runs an API handler only for a signed-in Google user.
 * Returns HTTP 401 when there is no valid session.
 */
export async function handleAuthedApi<T>(fn: (userId: string) => Promise<T>) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json(
      { error: "Bạn cần đăng nhập bằng Google để tiếp tục." },
      { status: 401 }
    );
  }
  return handleApi(() => fn(userId));
}
