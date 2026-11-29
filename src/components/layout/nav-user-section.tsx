import Link from "next/link";
import { SignOutButton } from "@/components/sign-out-button";
import type { NavUser } from "@/lib/layout/layout-types";
import { FOCUS_RING } from "./focus-ring";

type NavUserSectionProps = {
  user: NavUser | null;
  orientation?: "horizontal" | "vertical";
};

const linkClass = `inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-foreground transition-colors hover:bg-brand-soft hover:text-brand-text ${FOCUS_RING}`;

const primaryClass = `inline-flex min-h-11 items-center justify-center rounded-lg bg-brand px-4 font-semibold text-on-brand shadow-sm transition-colors hover:bg-brand-strong ${FOCUS_RING}`;

/**
 * ส่วนผู้ใช้ของ navbar ตามสถานะ session (AC8–AC11)
 * การซ่อนลิงก์หลังบ้านเป็นแค่ความสะดวก สิทธิ์จริงตรวจที่ (admin) เอง
 */
export function NavUserSection({
  user,
  orientation = "horizontal",
}: NavUserSectionProps) {
  const layout =
    orientation === "vertical"
      ? "flex flex-col items-stretch gap-2"
      : "flex items-center gap-2";

  if (!user) {
    return (
      <div className={layout}>
        <Link href="/login" className={linkClass}>
          เข้าสู่ระบบ
        </Link>
        <Link href="/register" className={primaryClass}>
          สมัครสมาชิก
        </Link>
      </div>
    );
  }

  return (
    <div className={layout}>
      <span
        data-testid="nav-user-name"
        title={user.name}
        className={`truncate px-3 text-sm font-medium text-muted ${
          orientation === "vertical" ? "max-w-full" : "max-w-40"
        }`}
      >
        {user.name}
      </span>
      {user.role === "admin" && (
        <Link href="/admin" className={linkClass}>
          หลังบ้าน
        </Link>
      )}
      <Link href="/my-courses" className={linkClass}>
        คอร์สของฉัน
      </Link>
      <SignOutButton />
    </div>
  );
}
