import type { Metadata } from "next";
import { Geist_Mono, Kanit } from "next/font/google";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/layout/layout-types";
import "./globals.css";

// Kanit ไม่ใช่ variable font จึงต้องระบุน้ำหนักที่ใช้ (ปกติ, medium, semibold, bold)
const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_TAGLINE,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${kanit.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
