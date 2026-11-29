import Link from "next/link";
import { SITE_NAME } from "@/lib/layout/layout-types";
import { FOCUS_RING } from "./focus-ring";

// แสดงชื่อเป็นสองบรรทัดแบบโลโก้คณะ: "CodingThailand" / "Academy"
const SITE_NAME_PARTS = [
  SITE_NAME.slice(0, SITE_NAME.lastIndexOf(" ")),
  SITE_NAME.slice(SITE_NAME.lastIndexOf(" ") + 1),
] as const;

/** โลโก้ข้อความ + สัญลักษณ์ กลับหน้าแรก (AC4) */
export function SiteLogo() {
  return (
    <Link
      href="/"
      className={`flex shrink-0 items-center gap-2.5 rounded-lg ${FOCUS_RING}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-10 items-center justify-center rounded-lg bg-brand font-mono text-sm font-bold text-on-brand shadow-sm"
      >
        {"</>"}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base font-bold text-brand-text">
          {SITE_NAME_PARTS[0]}
        </span>{" "}
        <span className="text-xs font-medium tracking-wide text-muted">
          {SITE_NAME_PARTS[1]}
        </span>
      </span>
    </Link>
  );
}
