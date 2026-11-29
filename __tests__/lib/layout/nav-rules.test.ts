import { describe, expect, test } from "vitest";
import { MAIN_NAV_LINKS } from "@/lib/layout/layout-types";
import {
  activeNavHref,
  copyrightYear,
  formatCartCount,
  toNavUser,
} from "@/lib/layout/nav-rules";
import { fixedClock } from "@/lib/shared/clock";

describe("activeNavHref", () => {
  test.each(["/courses", "/courses/react-fundamentals"])(
    "TC-H-01 %s ไฮไลต์เมนูคอร์สทั้งหมด",
    (pathname) => {
      expect(activeNavHref(pathname, MAIN_NAV_LINKS)).toBe("/courses");
    },
  );

  test("หน้าลูกของคอร์สฟรีไฮไลต์เมนูคอร์สฟรี", () => {
    expect(activeNavHref("/free-courses/x", MAIN_NAV_LINKS)).toBe(
      "/free-courses",
    );
  });

  test.each([["/"], [null], ["/courses-old"], ["/cart"]])(
    "TC-H-02 %s ไม่มีเมนูไหนถูกไฮไลต์",
    (pathname) => {
      expect(activeNavHref(pathname, MAIN_NAV_LINKS)).toBeNull();
    },
  );
});

describe("formatCartCount", () => {
  test.each([
    [0, "0"],
    [1, "1"],
    [99, "99"],
    [100, "99+"],
    [150, "99+"],
  ])("TC-H-03 %d รายการแสดง %s", (count, expected) => {
    expect(formatCartCount(count)).toBe(expected);
  });

  test.each([-1, 1.5, Number.NaN])("ค่าผิดรูปแบบ %d แสดง 0", (count) => {
    expect(formatCartCount(count)).toBe("0");
  });
});

describe("copyrightYear", () => {
  test("TC-H-04 1 ม.ค. 2027 00:30 เวลาไทย (ยังเป็นปี 2026 ตาม UTC) ได้ปี 2027", () => {
    expect(copyrightYear(fixedClock("2026-12-31T17:30:00Z"))).toBe(2027);
  });

  test("TC-H-04 31 ธ.ค. 2026 23:59:59 เวลาไทย ยังเป็นปี 2026", () => {
    expect(copyrightYear(fixedClock("2026-12-31T16:59:59Z"))).toBe(2026);
  });
});

describe("toNavUser", () => {
  test("เหลือแค่ชื่อและบทบาท ไม่มีอีเมลหรือ id", () => {
    expect(
      toNavUser({
        id: "u1",
        email: "user@example.com",
        name: "ผู้เรียน",
        role: "admin",
      } as { name: string; role: string }),
    ).toEqual({ name: "ผู้เรียน", role: "admin" });
  });

  test("role ที่ไม่รู้จักถือเป็น user", () => {
    expect(toNavUser({ name: "a", role: "superadmin" })).toEqual({
      name: "a",
      role: "user",
    });
  });

  test("ไม่ได้ login คืน null", () => {
    expect(toNavUser(null)).toBeNull();
  });
});
