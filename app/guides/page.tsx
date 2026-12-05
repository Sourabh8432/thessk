import Link from "next/link";
import EditorialPage from "@/src/components/EditorialPage";
import { addedPages } from "@/src/constants/studio";
import { pages, staticPageMetadata } from "@/src/lib/seo";

const path = "/guides";
const page = addedPages[path];
const entries = [
  { href: "/guides/website-development-cost-jaipur", title: pages["/guides/website-development-cost-jaipur"].title, description: pages["/guides/website-development-cost-jaipur"].description },
  { href: "/guides/wordpress-maintenance-checklist", ...addedPages["/guides/wordpress-maintenance-checklist"] },
  { href: "/guides/sitemap-submitted-page-not-indexed", ...addedPages["/guides/sitemap-submitted-page-not-indexed"] },
  { href: "/guides/flutter-mvp-planning", ...addedPages["/guides/flutter-mvp-planning"] },
];

export const metadata = staticPageMetadata(path);

export default function Guides() {
  return (
    <EditorialPage title={page.h1} description={page.description} path={path}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {entries.map(({ href, title, description }) => (
          <li key={href} className="rounded-xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-black tracking-tight"><Link href={href} className="underline underline-offset-4">{title}</Link></h2>
            <p className="mt-3 leading-relaxed text-black/70">{description}</p>
          </li>
        ))}
      </ul>
    </EditorialPage>
  );
}
