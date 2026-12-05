import Link from "next/link";
import EditorialPage from "@/src/components/EditorialPage";
import { addedPages, studio } from "@/src/constants/studio";
import { staticPageMetadata } from "@/src/lib/seo";

const path = "/work";
const page = addedPages[path];

export const metadata = staticPageMetadata(path);

export default function Work() {
  return (
    <EditorialPage title={page.h1} description={page.description} path={path}>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black tracking-tight"><Link href="/work/thessk-website-rebuild" className="underline underline-offset-4">THESSK website rebuild</Link></h2>
          <p className="mt-3 leading-relaxed text-black/70">See how changes to the homepage, crawl paths and mobile layout affected the studio site in measured tests.</p>
        </section>
        <section className="rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black tracking-tight"><Link href="/work/emiify" className="underline underline-offset-4">EmiIfy Android app</Link></h2>
          <p className="mt-3 leading-relaxed text-black/70">See the published SSKGames app and the screens available in its Google Play listing.</p>
        </section>
        <section className="rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black tracking-tight"><a href={studio.playStore.brainburst} className="underline underline-offset-4">BrainBurst on Google Play</a></h2>
          <p className="mt-3 leading-relaxed text-black/70">Browse the live listing and screenshots for this puzzle and riddle app.</p>
        </section>
        <section className="rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black tracking-tight"><a href={studio.estimator} className="underline underline-offset-4">Webora project estimator</a></h2>
          <p className="mt-3 leading-relaxed text-black/70">Use our live estimator to compare website scopes and prepare a project enquiry.</p>
        </section>
      </div>
      <Link href="/#work" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">More client websites and apps on the homepage</Link>
    </EditorialPage>
  );
}
