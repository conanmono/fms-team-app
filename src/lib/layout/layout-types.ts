import type { UserRole } from "@/lib/shared/status";

/** ชื่อแพลตฟอร์มที่ใช้ในโลโก้, title และ footer (spec Q2) */
export const SITE_NAME = "CodingThailand Academy";

/** คำอธิบายสั้น 1 บรรทัด ใช้ใน footer และ metadata */
export const SITE_TAGLINE = "เรียนเขียนโปรแกรมออนไลน์ จากพื้นฐานถึงใช้งานจริง";

export type NavLink = { href: string; label: string };

/** เมนูหลักของ navbar (spec Q3, AC5) */
export const MAIN_NAV_LINKS: readonly NavLink[] = [
  { href: "/courses", label: "คอร์สทั้งหมด" },
  { href: "/free-courses", label: "คอร์สฟรี" },
];

/** ลิงก์ใน footer (spec Q8, AC36) */
export const FOOTER_LINKS: readonly NavLink[] = [
  { href: "/courses", label: "คอร์สทั้งหมด" },
  { href: "/free-courses", label: "คอร์สฟรี" },
  { href: "/cart", label: "ตะกร้า" },
  { href: "/my-courses", label: "คอร์สของฉัน" },
];

/** ข้อมูลผู้ใช้ที่ navbar รับได้ ห้ามเพิ่ม email, id หรือ token (spec ข้อ 4) */
export type NavUser = { name: string; role: UserRole };
