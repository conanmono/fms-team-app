"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FOCUS_RING } from "@/components/layout/focus-ring";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSignOut() {
    setPending(true);
    await authClient.signOut();
    router.refresh();
    setPending(false);
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={pending}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-4 font-medium text-foreground transition-colors hover:bg-brand-soft hover:text-brand-text disabled:opacity-60 ${FOCUS_RING}`}
    >
      ออกจากระบบ
    </button>
  );
}
