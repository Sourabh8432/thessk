import EditorialPage, { RelatedLinks } from "@/src/components/EditorialPage";
import { addedPages, studio } from "@/src/constants/studio";
import { staticPageMetadata } from "@/src/lib/seo";

const path = "/pricing";
const page = addedPages[path];
const scope = [
  { title: "Websites", copy: "Price depends on page count, design, content migration, CMS, checkout and integrations. Use the Webora estimator to compare configurations in INR or USD." },
  { title: "Mobile apps", copy: "Share the first user journey, the number of screens, target platforms and any existing backend. Store release, device testing and handover belong in the scope." },
  { title: "WordPress and SEO", copy: "Share the site URL and the issue or goal. A one-time repair, an audit and a recurring maintenance plan cover different work. Agree on what gets implemented and verified." },
];

export const metadata = staticPageMetadata(path);

export default function Pricing() {
  return (
    <EditorialPage title={page.h1} description={page.description} path={path}>
      <section className="grid gap-4 md:grid-cols-3">
        {scope.map(({ title, copy }) => (
          <div key={title} className="rounded-xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-black tracking-tight">{title}</h2>
            <p className="mt-3 leading-relaxed text-black/70">{copy}</p>
          </div>
        ))}
      </section>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">What to compare in a quote</h2>
        <p className="leading-relaxed text-black/75">Check the deliverables, revisions and launch checks first. Ask which hosting, licences and maintenance costs recur. The website estimator gives an indicative starting price. Confirm your project scope before relying on a price or delivery date.</p>
        <a href={studio.estimator} className="inline-flex min-h-12 items-center rounded-md bg-black px-5 py-3 text-sm font-bold text-white hover:bg-[#a42e2e]">Open the INR and USD website estimator</a>
      </section>
      <RelatedLinks links={[{ href: "/guides/website-development-cost-jaipur", label: "Read the Jaipur website cost guide" }, { href: "/contact", label: "Discuss your project budget" }]} />
    </EditorialPage>
  );
}
