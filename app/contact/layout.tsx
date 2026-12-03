import type { ReactNode } from "react";
import { staticPageMetadata } from "@/src/lib/seo";

export const metadata = staticPageMetadata("/contact");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
