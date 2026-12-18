const BANGKOK_TZ = "Asia/Bangkok";

/**
 * Format a Date object into YYYY-MM-DD in Asia/Bangkok timezone
 */
export function formatBangkokDateKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BANGKOK_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

/**
 * Get current Bangkok wall clock time components
 */
export function getBangkokClock(
  simulatedDateKey?: string | null,
  now: Date = new Date()
): {
  dateKey: string;
  hour: number;
  minute: number;
  second: number;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  isSunday: boolean;
  secondsUntilMidnight: number;
  isoWeekKey: string;
} {
  const realParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: BANGKOK_TZ,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(realParts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const minute = Number(realParts.find((p) => p.type === "minute")?.value ?? 0);
  const second = Number(realParts.find((p) => p.type === "second")?.value ?? 0);

  const dateKey =
    simulatedDateKey && /^\d{4}-\d{2}-\d{2}$/.test(simulatedDateKey)
      ? simulatedDateKey
      : formatBangkokDateKey(now);

  const [y, m, d] = dateKey.split("-").map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const dayOfWeek = utcDate.getUTCDay();
  const isSunday = dayOfWeek === 0;

  const secondsPassed = hour * 3600 + minute * 60 + second;
  const secondsUntilMidnight = Math.max(0, 86400 - secondsPassed);

  return {
    dateKey,
    hour,
    minute,
    second,
    dayOfWeek,
    isSunday,
    secondsUntilMidnight,
    isoWeekKey: getIsoWeekKey(dateKey),
  };
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days, 12, 0, 0));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function diffDaysDateKey(fromKey: string, toKey: string): number {
  const [y1, m1, d1] = fromKey.split("-").map(Number);
  const [y2, m2, d2] = toKey.split("-").map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86400000);
}

/**
 * Computes ISO week key e.g. "2026-W51" (Monday-based)
 */
export function getIsoWeekKey(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

export function formatVietnameseDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const days = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  return `${days[dt.getUTCDay()]}, ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}
