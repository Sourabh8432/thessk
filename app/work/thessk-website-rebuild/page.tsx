import Image from "next/image";
import EditorialPage, { RelatedLinks } from "@/src/components/EditorialPage";
import { addedPages } from "@/src/constants/studio";
import { staticPageMetadata } from "@/src/lib/seo";

const path = "/work/thessk-website-rebuild";
const page = addedPages[path];
const measurements = [
  { metric: "Lighthouse mobile performance", before: "65", after: "99" },
  { metric: "Largest Contentful Paint", before: "2.65 s", after: "2.13 s" },
  { metric: "Total Blocking Time", before: "1,562 ms", after: "72 ms" },
  { metric: "Total transfer", before: "680 KiB", after: "278 KiB" },
];

export const metadata = staticPageMetadata(path);

export default function Rebuild() {
  return (
    <EditorialPage title={page.h1} description={page.description} path={path} parent={{ href: "/work", label: "Published work" }}>
      <section className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-4 leading-relaxed text-black/75">
          <h2 className="text-2xl font-black tracking-tight text-black">The problem and the change</h2>
          <p>The studio homepage already served text in its initial HTML. A full-screen loading overlay still covered the offer and consultation button during startup. Without JavaScript, that overlay stayed in front of the page. Distinct URLs reused the same metadata, and the sitemap returned a 404.</p>
          <p>We removed the intro, replaced heavy decorative rendering and rebuilt the homepage as a static layout. The heading, navigation and consultation button became usable immediately. We published a sitemap, gave each page its own title and canonical, and used clear service links.</p>
          <p>To check the release, we tested the navigation and consultation paths at four widths, fetched the published sitemap and verified that the homepage content and primary link worked with JavaScript switched off.</p>
        </div>
        <figure className="mx-auto w-full max-w-sm">
          <Image src="/work/thessk-mobile.png" alt="THESSK mobile homepage with the Jaipur headline, consultation button and service links visible" width={390} height={850} sizes="(max-width: 640px) 85vw, 352px" className="h-auto w-full rounded-xl border border-black/15" />
          <figcaption className="mt-2 text-sm text-black/70">Production homepage at a 390 px viewport, captured after the layout refresh.</figcaption>
        </figure>
      </section>
      <section className="max-w-3xl">
        <h2 className="mb-3 text-2xl font-black tracking-tight">Before and after in the mobile lab</h2>
        <div className="overflow-x-auto rounded-lg border border-black/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-black/10"><th scope="col" className="p-3">Metric</th><th scope="col" className="p-3">Before</th><th scope="col" className="p-3">After</th></tr></thead>
            <tbody>{measurements.map(({ metric, before, after }) => (
              <tr key={metric} className="border-b border-black/10 last:border-0"><th scope="row" className="p-3 font-semibold">{metric}</th><td className="p-3">{before}</td><td className="p-3">{after}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-3 leading-relaxed text-black/75">Matched Lighthouse 13.5 mobile preset and same homepage on 4 December 2026. Each column is one lab run. Organic traffic and lead impact were unmeasured in this comparison.</p>
      </section>
      <RelatedLinks links={[{ href: "/services/web-development", label: "Website development in Jaipur" }, { href: "/services/seo", label: "Discuss a technical SEO audit" }]} />
    </EditorialPage>
  );
}
