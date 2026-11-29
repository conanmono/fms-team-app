import { DAY_MS, toDateKey } from "./clock";

/**
 * เวลา 00:00 ตามเวลาไทยของวันแรกในช่วง `days` วันที่นับรวมวันนี้ (pure)
 * เช่น now = 2026-11-29 (เวลาไทย), days = 30 → 2026-10-31T00:00:00+07:00
 * Asia/Bangkok ไม่มี DST จึงใช้ offset +07:00 คงที่ได้ (US-12 ใช้ตัวเดียวกัน)
 */
export function businessWindowStart(now: Date, days: number): Date {
  if (!Number.isInteger(days) || days < 1) {
    throw new RangeError(`days ต้องเป็นจำนวนเต็มตั้งแต่ 1 (ได้ ${days})`);
  }
  const firstDay = toDateKey(new Date(now.getTime() - (days - 1) * DAY_MS));
  return new Date(`${firstDay}T00:00:00+07:00`);
}
