import Link from "next/link";
import Works from "@/src/components/Works";
import { servicesContent } from "@/src/constants/content";

const workSteps = [
  { title: "Scope the project", text: "Tell us who you serve, what you need and when you want to launch. We agree on the deliverables before starting." },
  { title: "Design and build", text: "Review the direction early, then test the site or app on the devices your customers use." },
  { title: "Launch and measure", text: "Check the key journeys, publish the project and agree on the metrics that matter after launch." },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-black/10 bg-[#faf9f7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-8 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <p className="mb-4 text-sm font-bold text-[#8c2929]">Jaipur, Rajasthan · Remote projects welcome</p>
            <h1 className="max-w-3xl text-[clamp(2.45rem,7vw,5.9rem)] font-black leading-[1.02] tracking-[-0.06em] text-black">
              Freelance digital agency in Jaipur
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-black/75 md:text-lg">
              THESSK builds websites and mobile apps, designs interfaces and helps businesses reach customers through SEO and digital marketing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-12 items-center rounded-md bg-black px-5 py-3 text-sm font-bold text-white hover:bg-[#a42e2e]">
                Free consultation
              </Link>
              <Link href="/services" className="inline-flex min-h-12 items-center rounded-md border border-black/20 bg-white px-5 py-3 text-sm font-bold text-black hover:bg-black/5">
                Explore services
              </Link>
            </div>
          </div>
          <div className="relative isolate overflow-hidden rounded-2xl bg-[#211c1b] px-6 py-8 text-white md:p-9">
            <div aria-hidden="true" className="agency-grid absolute inset-0 -z-10" />
            <h2 className="max-w-xs text-2xl font-black leading-tight tracking-tight md:text-3xl">What are you working on?</h2>
            <ul className="mt-7 grid gap-2">
              {[
                ["Build or redesign a website", "/services/web-development"],
                ["Launch an Android or iOS app", "/services/app-development"],
                ["Improve visibility on Google", "/services/seo"],
              ].map(([label, href]) => (
                <li key={href}><Link href={href} className="flex min-h-12 items-center justify-between gap-4 rounded-lg border border-white/20 bg-[#272221] px-4 py-3 text-sm font-semibold hover:border-white/60">
                  {label}<span aria-hidden="true" className="text-[#ffaaaa]">↗</span>
                </Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <h2 className="text-3xl font-black tracking-tight md:text-5xl">Services</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicesContent.map(({ slug, titleFull, desc }) => (
            <article key={slug} className="min-w-0 rounded-xl border border-black/10 bg-white p-6">
              <h3 className="text-xl font-black tracking-tight">{titleFull}</h3>
              <p className="mt-3 leading-relaxed text-black/70">{desc}</p>
              <Link href={`/services/${slug}`} className="mt-4 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">
                Explore {titleFull.toLowerCase()}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Works />

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <h2 className="text-3xl font-black tracking-tight md:text-5xl">How we work</h2>
        <ol className="mt-8 grid gap-7 md:grid-cols-3">
          {workSteps.map(({title, text}) => (
            <li key={title} className="border-t border-black/15 pt-5">
              <h3 className="text-xl font-bold tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-black/70">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
