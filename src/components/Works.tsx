import Link from "next/link";

export default function Works() {
  return (
    <section id="work" className="border-y border-black/10 bg-[#eeece7] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-3xl font-black tracking-tight md:text-5xl">Published work</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
            <p className="text-sm font-semibold text-[#8c2929]">Android app · SSKGames</p>
            <h3 className="mt-3 text-2xl font-black tracking-tight">BrainBurst</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-black/70">
              Explore the public Play Store listing for this puzzle and riddle app, including screenshots and developer support information.
            </p>
            <a className="mt-5 inline-flex min-h-11 items-center font-bold underline underline-offset-4"
              href="https://play.google.com/store/apps/details?id=com.sskgames.brainburst">View on Google Play</a>
          </article>
          <article className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
            <p className="text-sm font-semibold text-[#8c2929]">Web development · THESSK</p>
            <h3 className="mt-3 text-2xl font-black tracking-tight">Webora</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-black/70">
              Try the live project estimator to see how page count, design and features shape the scope of a website.
            </p>
            <Link className="mt-5 inline-flex min-h-11 items-center font-bold underline underline-offset-4"
              href="https://web.thessk.in/#contact">Try the website estimator</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
