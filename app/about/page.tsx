import Link from "next/link";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
      <p className="text-sm font-bold text-[#8c2929]">Jaipur, Rajasthan</p>
      <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight md:text-6xl">About THESSK</h1>
      <div className="mt-8 grid items-start gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-black/75">
          <p>THESSK is a freelance digital agency for businesses that need a website, mobile app, design or digital marketing support. We work from Jaipur and collaborate remotely.</p>
          <p>Start by sharing what the project needs to achieve. We use that brief to agree on the scope, choose a suitable stack and define what to test before launch.</p>
          <Link href="/services" className="inline-flex min-h-11 items-center text-base font-bold text-black underline underline-offset-4">See what we offer</Link>
        </div>
        <aside className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight">Development and publishing</h2>
          <p className="mt-3 leading-relaxed text-black/70">
            Sourabh Sharma is listed as the developer for BrainBurst on Google Play. The listing links back to THESSK and includes public support information.
          </p>
          <a href="https://play.google.com/store/apps/details?id=com.sskgames.brainburst"
            className="mt-4 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">View app and developer details</a>
        </aside>
      </div>
    </div>
  );
}
