import { Suspense } from "react";
import { MAIN_NAV_LINKS, SITE_TAGLINE } from "@/lib/layout/layout-types";
import { MobileMenu } from "./mobile-menu";
import { NavCartLink } from "./nav-cart-link";
import { NavLinkList } from "./nav-link-list";
import { NavLinks } from "./nav-links";
import { NavSearch } from "./nav-search";
import { NavUser, NavUserSkeleton } from "./nav-user";
import { SiteLogo } from "./site-logo";

// ตะกร้ายังไม่มี store (US-03) จึงแสดง 0 ไปก่อน (AC14)
const CART_COUNT_PLACEHOLDER = 0;

/** navbar ของส่วนหน้าร้าน (FR-02–FR-05) */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-topbar text-xs text-white/90">
        <p className="mx-auto max-w-6xl truncate px-4 py-1.5">{SITE_TAGLINE}</p>
      </div>
      <div className="relative border-b border-border bg-surface/95 backdrop-blur">
        <nav
          aria-label="เมนูหลัก"
          className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4"
        >
          <SiteLogo />

          <div className="ml-4 hidden md:block">
            <Suspense
              fallback={
                <NavLinkList links={MAIN_NAV_LINKS} activeHref={null} />
              }
            >
              <NavLinks />
            </Suspense>
          </div>

          <div className="ml-auto hidden min-w-0 flex-1 md:block lg:max-w-72">
            <NavSearch id="nav-search-desktop" />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0">
            <NavCartLink count={CART_COUNT_PLACEHOLDER} />
            <div className="hidden md:block">
              <Suspense fallback={<NavUserSkeleton />}>
                <NavUser />
              </Suspense>
            </div>
            <div className="md:hidden">
              <MobileMenu>
                <div className="flex flex-col gap-4">
                  <NavSearch id="nav-search-mobile" />
                  <Suspense
                    fallback={
                      <NavLinkList
                        links={MAIN_NAV_LINKS}
                        activeHref={null}
                        orientation="vertical"
                      />
                    }
                  >
                    <NavLinks orientation="vertical" />
                  </Suspense>
                  <div className="border-t border-border pt-4">
                    <Suspense fallback={<NavUserSkeleton />}>
                      <NavUser orientation="vertical" />
                    </Suspense>
                  </div>
                </div>
              </MobileMenu>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
