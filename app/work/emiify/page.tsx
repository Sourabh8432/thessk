import EditorialPage, { RelatedLinks } from "@/src/components/EditorialPage";
import { addedPages, studio } from "@/src/constants/studio";
import { staticPageMetadata } from "@/src/lib/seo";

const path = "/work/emiify";
const page = addedPages[path];

export const metadata = staticPageMetadata(path);

export default function EmiIfy() {
  return (
    <EditorialPage title={page.h1} description={page.description} path={path} parent={{ href: "/work", label: "Published work" }}>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">What the app does</h2>
        <p className="leading-relaxed text-black/75">EmiIfy helps Android users calculate monthly instalments and keep track of existing loans. The public listing identifies SSKGames as the publisher and Sourabh Sharma as the developer.</p>
        <p className="leading-relaxed text-black/75">A user can enter a principal, interest rate and term to produce an estimate. A separate tracking flow groups active loans. The store listing also shows payment schedules and reminder features.</p>
        <a href={studio.playStore.emiify} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">View EmiIfy screenshots and details on Google Play</a>
      </section>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">Planning a similar app</h2>
        <p className="leading-relaxed text-black/75">Start with the core task a user must finish. For a calculator, that might mean entering valid inputs, reading a result and understanding the assumptions. Scope any saved records, reminders and account features separately because each adds testing and support work.</p>
      </section>
      <RelatedLinks links={[{ href: "/services/app-development", label: "Mobile app development in Jaipur" }, { href: "/guides/flutter-mvp-planning", label: "Read the Flutter MVP planning guide" }]} />
    </EditorialPage>
  );
}
