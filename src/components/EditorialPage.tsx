import Link from "next/link";
import type { ReactNode } from "react";
import StructuredData from "@/src/components/StructuredData";
import { siteUrl } from "@/src/lib/seo";

type EditorialProps = {
  title: string;
  description: string;
  path: string;
  parent?: { href: string; label: string };
  graph?: Record<string, unknown>[];
  children: ReactNode;
};

export default function EditorialPage({ title, description, path, parent, graph = [], children }: EditorialProps) {
  const breadcrumb = [
    { name: "Home", item: siteUrl + "/" },
    ...(parent ? [{ name: parent.label, item: siteUrl + parent.href }] : []),
    { name: title, item: siteUrl + path },
  ];

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-20">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: breadcrumb.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
          },
          ...graph,
        ],
      }} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-black/70">
        <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
        {parent && <><Link href={parent.href} className="hover:underline">{parent.label}</Link><span aria-hidden="true">/</span></>}
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="max-w-4xl text-[clamp(2.35rem,7vw,4.7rem)] leading-[1.07] font-black tracking-[-0.055em]">{title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-black/75">{description}</p>
      <div className="mt-10 space-y-9">{children}</div>
    </article>
  );
}

export function RelatedLinks({ links }: { links: readonly { href: string; label: string }[] }) {
  return (
    <nav aria-label="Related pages" className="border-t border-black/15 pt-5">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map(({ href, label }) => (
          <li key={href}><Link href={href} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
