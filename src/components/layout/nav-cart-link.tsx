import Link from "next/link";
import { formatCartCount } from "@/lib/layout/nav-rules";
import { FOCUS_RING } from "./focus-ring";

/** ลิงก์ตะกร้าพร้อมตัวนับ (AC13–AC16) badge กว้างคงที่เพื่อไม่ให้ layout ขยับเมื่อตัวเลขเปลี่ยน */
export function NavCartLink({ count }: { count: number }) {
  const label = formatCartCount(count);
  return (
    <Link
      href="/cart"
      data-testid="nav-cart"
      className={`relative inline-flex size-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-brand-soft hover:text-brand-text ${FOCUS_RING}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
      >
        <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.76L20 8H6.2" />
        <circle cx="9.5" cy="19" r="1.25" />
        <circle cx="17" cy="19" r="1.25" />
      </svg>
      <span
        aria-hidden="true"
        className="absolute top-0.5 right-0.5 inline-flex h-5 min-w-7 items-center justify-center rounded-full bg-brand px-1 text-xs font-semibold text-on-brand tabular-nums"
      >
        {label}
      </span>
      <span className="sr-only">{`ตะกร้า ${label} รายการ`}</span>
    </Link>
  );
}
