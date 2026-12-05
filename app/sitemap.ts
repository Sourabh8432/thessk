import type { MetadataRoute } from "next";
import { indexedPaths, siteUrl } from "@/src/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPaths.map((path) => ({ url: `${siteUrl}${path}` }));
}
