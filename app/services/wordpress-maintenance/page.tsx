import Link from "next/link";
import StructuredData from "@/src/components/StructuredData";
import { serviceResources } from "@/src/constants/service-resources";
import { siteUrl, staticPageMetadata } from "@/src/lib/seo";

const path = "/services/wordpress-maintenance";
const url = siteUrl + path;
const resources = serviceResources["wordpress-maintenance"];
export const metadata = staticPageMetadata(path);

const scope = [
  ["Mobile layout and enquiry fixes", "Fix overlapping elements, awkward spacing, hard-to-tap controls and enquiry forms that are not behaving as expected. Retest the affected journey on phone and desktop."],
  ["Technical SEO cleanup", "Review the affected URLs for broken links, redirect mistakes, duplicate or missing titles, and mismatched canonicals. Agree on the pages to fix and document what changed."],
  ["WordPress maintenance", "Scope specific theme, plugin and content updates. Use a backup or staging copy when access permits, and check the pages the change could affect before handover."],
];

export default function WordPressMaintenance() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
      <StructuredData data={{ "@context": "https://schema.org", "@graph": [
        {"@type":"Service","@id":url+"#service","url":url,"name":"WordPress fixes and technical SEO","serviceType":"WordPress maintenance and technical SEO","description":"Scoped WordPress repairs, enquiry flow fixes and on-page technical SEO for existing websites.","provider":{"@id":siteUrl+"/#organization"}},
        {"@type":"BreadcrumbList","itemListElement":[["Home","/"],["Services","/services"],["WordPress fixes",path]].map(([name,item],index)=>({"@type":"ListItem",position:index+1,name,item:siteUrl+item}))}
      ] }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-black/70"><Link href="/" className="underline">Home</Link> / <Link href="/services" className="underline">Services</Link> / WordPress fixes</nav>
      <p className="text-sm font-bold text-[#8c2929]">Remote support for existing sites</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl">WordPress fixes and technical SEO</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/75">Something broken or making it harder for people to contact you? Start with one page and one problem. We agree on the fix, price and test checklist before work begins.</p>
      <Link href="/contact#enquiry" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-black px-5 py-3 font-bold text-white">Send your website URL</Link>
      <section className="mt-14" aria-labelledby="wordpress-scope">
        <h2 id="wordpress-scope" className="text-3xl font-black tracking-tight">What I can help with</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {scope.map(([title, detail]) => <article key={title} className="rounded-xl border border-black/10 bg-white p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-black/75">{detail}</p></article>)}
        </div>
      </section>
      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-black tracking-tight">What you get back</h2>
        <p className="mt-3 leading-relaxed text-black/75">A short list of changes, the URLs tested, and any remaining issues I found outside the agreed scope. For SEO, I explain how to verify the change rather than promise rankings.</p>
        <Link href="/services/seo" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">See what a wider SEO audit covers</Link>
      </section>
      <section className="mt-14 max-w-3xl space-y-3">
        <h2 className="text-3xl font-black tracking-tight">{resources.title}</h2>
        {resources.paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-black/75">{paragraph}</p>)}
        <ul className="flex flex-wrap gap-x-5">
          {resources.links.map(({ href, label }) => (
            <li key={href}><Link href={href} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">{label}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
