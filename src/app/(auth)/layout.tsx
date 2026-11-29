import { StorefrontShell } from "@/components/layout/storefront-shell";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <StorefrontShell>{children}</StorefrontShell>;
}
