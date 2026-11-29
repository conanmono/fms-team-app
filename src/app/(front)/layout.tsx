import { StorefrontShell } from "@/components/layout/storefront-shell";

export default function FrontLayout({ children }: LayoutProps<"/">) {
  return <StorefrontShell>{children}</StorefrontShell>;
}
