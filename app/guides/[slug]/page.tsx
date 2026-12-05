import { notFound } from "next/navigation";
import EditorialPage, { RelatedLinks } from "@/src/components/EditorialPage";
import { guides } from "@/src/constants/guides";
import { addedPages } from "@/src/constants/studio";
import { pageMetadata, siteUrl, socialPreviewKey } from "@/src/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Params["params"]) {
  const { slug } = await params;
  const guide = guides.find((entry) => entry.slug === slug);
  const path = `/guides/${slug}` as keyof typeof addedPages;
  const page = addedPages[path];
  if (!guide || !page) notFound();
  return { guide, path, page };
}

export async function generateMetadata({ params }: Params) {
  const { path, page } = await getGuide(params);
  return pageMetadata(path, page.title, page.description, "article");
}

export default async function Guide({ params }: Params) {
  const { guide, path, page } = await getGuide(params);

  return (
    <EditorialPage title={page.h1} description={page.description} path={path} parent={{ href: "/guides", label: "Guides" }} graph={[{
      "@type": "BlogPosting",
      headline: page.h1,
      description: page.description,
      url: siteUrl + path,
      mainEntityOfPage: siteUrl + path,
      image: `${siteUrl}/social-preview/${socialPreviewKey(path)}`,
      author: { "@id": `${siteUrl}/#organization` },
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
      datePublished: "2026-12-05",
    }]}>
      <p className="text-sm text-black/70">Published by THESSK on <time dateTime="2026-12-05">5 December 2026</time></p>
      {guide.sections.map(({ title, paragraphs, checklist }) => (
        <section key={title} className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-black tracking-tight">{title}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-black/75">{paragraph}</p>)}
          {checklist && <ul className="list-disc space-y-1 pl-5 leading-relaxed text-black/75">
            {checklist.map((item) => <li key={item}>{item}</li>)}
          </ul>}
        </section>
      ))}
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">References</h2>
        <ul className="space-y-2">
          {guide.sources.map(({ href, label }) => <li key={href}><a href={href} className="underline underline-offset-4">{label}</a></li>)}
        </ul>
      </section>
      <RelatedLinks links={guide.related} />
    </EditorialPage>
  );
}
