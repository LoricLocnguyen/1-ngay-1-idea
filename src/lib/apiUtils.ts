import { NextResponse } from "next/server";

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
