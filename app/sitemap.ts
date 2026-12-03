import type { MetadataRoute } from "next";
import { servicesContent } from "@/src/constants/content";
import { pages, siteUrl } from "@/src/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.keys(pages),
    ...servicesContent.map(({ slug }) => `/services/${slug}`),
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
