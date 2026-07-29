const usage = new Map<string, { day: string; count: number }>();
const DAILY_CAP = 30;

export function isValidCode(code: string): boolean {
  const codes = (process.env.ACCESS_CODES || "").split(",").map((c) => c.trim()).filter(Boolean);
  return codes.includes(code.trim());
}

// 서버리스라 인스턴스별 best-effort — API 원가 방어용 소프트 캡
export function checkAndCount(code: string): boolean {
  const day = new Date().toISOString().slice(0, 10);
  const u = usage.get(code);
  if (!u || u.day !== day) {
    usage.set(code, { day, count: 1 });
    return true;
  }
  if (u.count >= DAILY_CAP) return false;
  u.count += 1;
  return true;
}
