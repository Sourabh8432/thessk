import type { ReactNode } from "react";
import { staticPageMetadata } from "@/src/lib/seo";

export const metadata = staticPageMetadata("/terms-and-conditions");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
