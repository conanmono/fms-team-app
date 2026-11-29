"use client";

import { usePathname } from "next/navigation";
import { MAIN_NAV_LINKS } from "@/lib/layout/layout-types";
import { activeNavHref } from "@/lib/layout/nav-rules";
import { NavLinkList } from "./nav-link-list";

/** เมนูหลักที่ไฮไลต์ตาม path ปัจจุบัน ต้องอยู่ใน <Suspense> (usePathname + Cache Components) */
export function NavLinks({
  orientation,
}: {
  orientation?: "horizontal" | "vertical";
}) {
  const pathname = usePathname();
  return (
    <NavLinkList
      links={MAIN_NAV_LINKS}
      activeHref={activeNavHref(pathname, MAIN_NAV_LINKS)}
      orientation={orientation}
    />
  );
}
