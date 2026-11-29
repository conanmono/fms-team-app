import Link from "next/link";
import type { NavLink } from "@/lib/layout/layout-types";
import { FOCUS_RING } from "./focus-ring";

type NavLinkListProps = {
  links: readonly NavLink[];
  activeHref: string | null;
  orientation?: "horizontal" | "vertical";
};

export function NavLinkList({
  links,
  activeHref,
  orientation = "horizontal",
}: NavLinkListProps) {
  const vertical = orientation === "vertical";
  return (
    <ul className={vertical ? "flex flex-col gap-1" : "flex items-center gap-1"}>
      {links.map((link) => {
        const active = link.href === activeHref;
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-lg px-3 font-medium transition-colors ${FOCUS_RING} ${
                active
                  ? "bg-brand-soft text-brand-text"
                  : "text-foreground hover:bg-brand-soft hover:text-brand-text"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
