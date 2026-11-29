/**
 * ช่องค้นหาใน navbar แสดงอย่างเดียว (spec Q10, D5)
 * ไม่ห่อ <form> Enter จึงไม่ submit และไม่ต้องใช้ JS spec ถัดไปค่อยห่อด้วย next/form
 */
export function NavSearch({ id }: { id: string }) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        ค้นหาคอร์ส
      </label>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
      >
        <path
          fillRule="evenodd"
          d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.45 4.39l3.08 3.08a.75.75 0 1 1-1.06 1.06l-3.08-3.08A7 7 0 0 1 2 9Z"
          clipRule="evenodd"
        />
      </svg>
      <input
        id={id}
        type="search"
        placeholder="ค้นหาคอร์ส…"
        maxLength={100}
        className="h-11 w-full rounded-lg border border-border bg-surface pr-3 pl-9 text-sm text-foreground placeholder:text-muted focus-visible:border-brand-ring focus-visible:ring-2 focus-visible:ring-brand-ring/40 focus-visible:outline-none"
      />
    </div>
  );
}
