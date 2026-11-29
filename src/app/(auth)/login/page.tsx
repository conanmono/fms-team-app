import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ",
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-foreground">เข้าสู่ระบบ</h1>
        {/* useSearchParams อ่านค่า ?next= ตอน request จึงต้องอยู่ใน Suspense */}
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
