/** 2026-12-14 → 2026.12.14 */
export function formatDate(iso: string): string {
  return iso.replace(/-/g, '.');
}

/** 基準時刻から days 日以内か */
export function isRecent(iso: string, days: number, now: number = Date.now()): boolean {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return false;
  const diff = now - time;
  return diff >= 0 && diff <= days * 24 * 60 * 60 * 1000;
}
