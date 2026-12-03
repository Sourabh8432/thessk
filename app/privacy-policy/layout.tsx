import type { ReactNode } from "react";
import { staticPageMetadata } from "@/src/lib/seo";

export const metadata = staticPageMetadata("/privacy-policy");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
