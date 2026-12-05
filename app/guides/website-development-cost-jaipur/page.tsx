import Link from "next/link";
import StructuredData from "@/src/components/StructuredData";
import { pageMetadata, pages, siteUrl, socialPreviewKey } from "@/src/lib/seo";

const path = "/guides/website-development-cost-jaipur";
const heading = "What affects website development cost in Jaipur?";
const page = pages[path];

export const metadata = pageMetadata(path, page.title, page.description, "article");

const projectTypes = [
  { name: "Landing page", description: "Scope one offer, one page and one conversion action. Ask whether copy, a contact form and analytics are included." },
  { name: "Business website", description: "List service pages, about, contact and any content you want to edit after launch. Ask whether the quote includes content migration and redirects." },
  { name: "Online store", description: "Count products and variants, then specify checkout, payment, shipping and catalog requirements. Include ongoing platform and payment costs in the comparison." },
];

export default function WebsiteCostGuide() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-20">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
              { "@type": "ListItem", position: 2, name: "Guides", item: siteUrl + "/guides" },
              { "@type": "ListItem", position: 3, name: "Website cost guide", item: siteUrl + path },
            ],
          },
          {
            "@type": "BlogPosting",
            headline: heading,
            description: page.description,
            url: siteUrl + path,
            mainEntityOfPage: siteUrl + path,
            image: `${siteUrl}/social-preview/${socialPreviewKey(path)}`,
            author: { "@id": `${siteUrl}/#organization` },
            publisher: { "@id": `${siteUrl}/#organization` },
            inLanguage: "en-IN",
          },
        ],
      }} />
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-sm text-black/70">
        <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
        <Link href="/guides" className="hover:underline">Guides</Link><span aria-hidden="true">/</span>
        <span aria-current="page">Website cost guide</span>
      </nav>
      <h1 className="text-[clamp(2.35rem,7vw,4.2rem)] font-black leading-[1.08] tracking-[-0.055em]">{heading}</h1>
      <p className="mt-5 text-lg leading-relaxed text-black/75">
        Website cost depends on the pages, degree of custom design, integrations and work needed to launch. Hosting, domains and maintenance can recur after launch. Ask for those costs separately so the quotes you compare cover the same work.
      </p>
      <section className="mt-9">
        <h2 className="text-2xl font-black tracking-tight">Match the quote to the type of site</h2>
        <div className="mt-4 grid gap-3">
          {projectTypes.map(({name, description}) => (
            <div key={name} className="rounded-lg border border-black/10 bg-white p-5">
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="mt-2 leading-relaxed text-black/75">{description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="text-2xl font-black tracking-tight">Example brief for a local service business</h2>
        <p className="mt-3 leading-relaxed text-black/75">
          A Jaipur service business might need a homepage, three service pages and a contact page with an enquiry form. Add quote lines for writing, photography, call tracking or a CMS only where the business needs them. If a site already exists, share the current URLs and contact integrations so migration can be included in the scope.
        </p>
        <p className="mt-3 leading-relaxed text-black/75">
          Ask who will own the domain and code, what launch testing covers and what happens when you need updates. Use the same brief when requesting each quote.
        </p>
      </section>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href="https://web.thessk.in/#contact" className="inline-flex min-h-12 items-center rounded-md bg-black px-5 py-3 text-sm font-bold text-white hover:bg-[#a42e2e]">Try the project estimator</a>
        <Link href="/services/web-development" className="inline-flex min-h-12 items-center font-bold underline underline-offset-4">Explore website development</Link>
      </div>
    </article>
  );
}
