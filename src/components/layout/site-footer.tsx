import Link from "next/link";
import { Suspense } from "react";
import {
  FOOTER_LINKS,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/layout/layout-types";
import { CopyrightText, FooterCopyright } from "./footer-copyright";

// focus ring บนพื้นชมพูต้องเป็นสีขาวจึงจะมองเห็น (AC38)
const footerLinkClass =
  "inline-flex min-h-11 items-center rounded-lg text-white/90 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-footer";

/** footer ของส่วนหน้าร้าน (FR-09, AC36–AC38) */
export function SiteFooter() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-xl font-bold">{SITE_NAME}</p>
          <p className="mt-2 text-sm text-white/80">{SITE_TAGLINE}</p>
        </div>
        <nav aria-labelledby="footer-links-title">
          <h2 id="footer-links-title" className="text-base font-semibold">
            ลิงก์หลัก
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <div className="mx-auto max-w-6xl px-4 py-4 text-sm text-white/80">
          <Suspense fallback={<CopyrightText />}>
            <FooterCopyright />
          </Suspense>
        </div>
      </div>
    </footer>
  );
}
