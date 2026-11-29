import { toBusinessYear, type Clock } from "@/lib/shared/clock";
import { isOneOf, USER_ROLES } from "@/lib/shared/status";
import type { NavLink, NavUser } from "./layout-types";

/**
 * หา href ของเมนูที่ต้องไฮไลต์ (pure, AC6, AC7)
 * ตรงตัว หรือเป็นหน้าลูก (`/courses/xxx`) เท่านั้น `/courses-old` ไม่นับ
 * search params ไม่อยู่ใน pathname อยู่แล้ว หน้าแรกและ null ไม่มีเมนูไหน active
 */
export function activeNavHref(
  pathname: string | null,
  links: readonly NavLink[],
): string | null {
  if (!pathname || pathname === "/") return null;
  const match = links.find(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
  );
  return match?.href ?? null;
}

export const MAX_CART_BADGE = 99;

/** ตัวเลขบน badge ตะกร้า (pure, AC13–AC15) ค่าที่ไม่ใช่จำนวนเต็มบวกเป็น "0" */
export function formatCartCount(count: number): string {
  if (!Number.isInteger(count) || count < 0) return "0";
  return count > MAX_CART_BADGE ? `${MAX_CART_BADGE}+` : String(count);
}

/** ปี ค.ศ. ในข้อความลิขสิทธิ์ ตามเวลาไทย (pure, AC37) */
export function copyrightYear(clock: Clock): number {
  return toBusinessYear(clock());
}

/**
 * ตัดข้อมูลผู้ใช้จาก session ให้เหลือแค่ที่ navbar ใช้ (pure, spec ข้อ 4)
 * role ที่ไม่รู้จักถือเป็น "user" เพื่อไม่ให้เห็นลิงก์หลังบ้านโดยไม่ตั้งใจ
 */
export function toNavUser(
  user: { name: string; role: string } | null,
): NavUser | null {
  if (!user) return null;
  return {
    name: user.name,
    role: isOneOf(USER_ROLES, user.role) ? user.role : "user",
  };
}
