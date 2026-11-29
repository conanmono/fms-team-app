import { unstable_rethrow } from "next/navigation";
import { cache } from "react";
import { getCurrentUser } from "@/lib/auth";
import { toNavUser } from "@/lib/layout/nav-rules";
import { NavUserSection } from "./nav-user-section";

/** อ่าน session ครั้งเดียวต่อ request แม้ navbar จะแสดงส่วนผู้ใช้ทั้งบนเดสก์ท็อปและในเมนูมือถือ */
const readNavUser = cache(async () => {
  try {
    return toNavUser(await getCurrentUser());
  } catch (error) {
    // headers() โยน error ภายในของ Next ตอน prerender ต้องปล่อยให้ Next จัดการเอง
    unstable_rethrow(error);
    // AC12: อ่าน session ไม่สำเร็จให้แสดงแบบยังไม่เข้าสู่ระบบ หน้าต้องไม่พัง
    console.error("อ่าน session สำหรับ navbar ไม่สำเร็จ", error);
    return null;
  }
});

/** ส่วนผู้ใช้ที่อ่าน session ตอน request ต้องอยู่ใน <Suspense> */
export async function NavUser({
  orientation,
}: {
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <NavUserSection user={await readNavUser()} orientation={orientation} />
  );
}

/** fallback ขนาดคงที่ ไม่ใช่ลิงก์เข้าสู่ระบบ กันผู้ใช้ที่ login แล้วเห็นลิงก์แว่บ ๆ */
export function NavUserSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-11 w-48 animate-pulse rounded-lg bg-border/60"
    />
  );
}
