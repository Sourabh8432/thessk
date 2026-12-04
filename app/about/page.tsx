import Link from "next/link";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
      <p className="text-sm font-bold text-[#8c2929]">Jaipur, Rajasthan</p>
      <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight md:text-6xl">About THESSK</h1>
      <div className="mt-8 grid items-start gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-black/75">
          <p>THESSK is the independent studio of Sourabh Sharma, based in Jaipur, India. I work remotely on WordPress fixes, technical SEO and mobile apps.</p>
          <p>You work directly with me. Start with a website URL, a specific issue or a short app brief. We agree on what I will deliver and how we will test it before work begins.</p>
          <Link href="/services" className="inline-flex min-h-11 items-center text-base font-bold text-black underline underline-offset-4">See what we offer</Link>
        </div>
        <aside className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight">Development and publishing</h2>
          <p className="mt-3 leading-relaxed text-black/70">
            I publish Android apps under SSKGames, including EmiIfy, a loan calculator with offline Key Fact Statement PDF parsing, and the BrainBurst puzzle app.
          </p>
          <a href="https://play.google.com/store/apps/details?id=com.emiify"
            className="mt-4 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">View EmiIfy on Google Play</a>
        </aside>
      </div>
    </div>
  );
}
