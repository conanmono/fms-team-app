import { connection } from "next/server";
import { SITE_NAME } from "@/lib/layout/layout-types";
import { copyrightYear } from "@/lib/layout/nav-rules";
import { systemClock } from "@/lib/shared/clock";

/** ปีลิขสิทธิ์ตามเวลาไทยของ request นี้ (AC37, D4) ต้องอยู่ใน <Suspense> */
export async function FooterCopyright() {
  await connection();
  return <CopyrightText year={copyrightYear(systemClock)} />;
}

export function CopyrightText({ year }: { year?: number }) {
  return (
    <p>
      © {year ? `${year} ` : ""}
      {SITE_NAME} สงวนลิขสิทธิ์
    </p>
  );
}
