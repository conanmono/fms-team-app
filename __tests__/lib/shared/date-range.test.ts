import { describe, expect, test } from "vitest";
import { businessWindowStart } from "@/lib/shared/date-range";

describe("businessWindowStart", () => {
  test("TC-H-05 30 วันรวมวันนี้ ณ 2026-11-29 เริ่ม 2026-10-31 00:00 เวลาไทย", () => {
    expect(
      businessWindowStart(new Date("2026-11-29T05:00:00Z"), 30).toISOString(),
    ).toBe(new Date("2026-10-31T00:00:00+07:00").toISOString());
  });

  test("TC-H-06 00:30 เวลาไทย (ยังเป็นวันก่อนตาม UTC) ใช้วันไทย", () => {
    expect(
      businessWindowStart(new Date("2026-11-28T17:30:00Z"), 30).toISOString(),
    ).toBe(new Date("2026-10-31T00:00:00+07:00").toISOString());
  });

  test("TC-H-06 days = 1 ได้ 00:00 ของวันนี้ตามเวลาไทย", () => {
    expect(
      businessWindowStart(new Date("2026-11-29T05:00:00Z"), 1).toISOString(),
    ).toBe(new Date("2026-11-29T00:00:00+07:00").toISOString());
  });

  test("AC27a ขอบช่วง: 2026-10-30T23:59:59+07:00 อยู่ก่อนวันเริ่ม 2026-10-31T00:30+07:00 อยู่ในช่วง", () => {
    const since = businessWindowStart(new Date("2026-11-29T05:00:00Z"), 30);
    expect(new Date("2026-10-30T23:59:59+07:00") < since).toBe(true);
    expect(new Date("2026-10-30T17:30:00Z") >= since).toBe(true);
  });

  test.each([0, -1, 1.5])("days = %d ไม่ถูกต้อง", (days) => {
    expect(() => businessWindowStart(new Date("2026-11-29T05:00:00Z"), days)).toThrow(RangeError);
  });
});
