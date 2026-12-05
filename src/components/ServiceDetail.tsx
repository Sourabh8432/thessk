import Link from "next/link";
import type { servicesContent } from "@/src/constants/content";
import { serviceResources } from "@/src/constants/service-resources";

type Service = (typeof servicesContent)[number];

export default function ServiceDetail({service}: {service: Service}) {
  const resource = serviceResources[service.slug];
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-black/70">
        <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
        <Link href="/services" className="hover:underline">Services</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{service.titleFull}</span>
      </nav>
      <div className="mt-7 grid items-start gap-7 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h1 className="text-[clamp(2.45rem,7.5vw,5rem)] font-black leading-[1.05] tracking-[-0.055em]">
            {service.titleFull} in Jaipur
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/75">{service.desc}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-12 items-center rounded-md bg-black px-5 py-3 text-sm font-bold text-white hover:bg-[#a42e2e]">
              Discuss your project
            </Link>
            {service.externalLink && (
              <a href={`${service.externalLink}#contact`} className="inline-flex min-h-12 items-center rounded-md border border-black/20 bg-white px-5 py-3 text-sm font-bold hover:bg-black/5">
                Estimate website cost
              </a>
            )}
          </div>
        </div>
        <section className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight">What we deliver</h2>
          <ul className="mt-4 grid gap-3 text-sm font-medium text-black/75 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-bold text-[#a42e2e]">✓</span>{feature}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="mt-8 max-w-3xl text-base leading-relaxed text-black/75 md:text-lg">{service.fullDesc}</p>
      {service.slug === "digital-marketing" && (
        <Link href="/services/seo" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Explore technical SEO and keyword research</Link>
      )}
      {service.slug === "seo" && (
        <Link href="/services/digital-marketing" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Explore digital marketing and Google Ads</Link>
      )}
      {service.slug === "app-development" && (
        <a href="https://play.google.com/store/apps/details?id=com.sskgames.brainburst" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">View BrainBurst on Google Play</a>
      )}
      {service.slug === "web-development" && (
        <Link href="/guides/website-development-cost-jaipur" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Read the Jaipur website cost guide</Link>
      )}
      {resource && (
        <section className="mt-10 max-w-3xl space-y-3">
          <h2 className="text-2xl font-black tracking-tight">{resource.title}</h2>
          {resource.paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-black/75">{paragraph}</p>)}
          <ul className="flex flex-wrap gap-x-5">
            {resource.links.map(({ href, label }) => (
              <li key={href}><Link href={href} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">{label}</Link></li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-12 border-t border-black/10 pt-8">
        <h2 className="text-3xl font-black tracking-tight">How the project works</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map(({step, name, text}) => (
            <li key={step} className="min-w-0 rounded-lg border border-black/10 bg-white p-5">
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="mt-2 leading-relaxed text-black/70">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-12 max-w-3xl">
        <h2 className="mb-4 text-3xl font-black tracking-tight">Common questions</h2>
        {service.questions.map(({question, answer}) => (
          <div key={question} className="border-t border-black/15 py-5">
            <h3 className="text-lg font-bold">{question}</h3>
            <p className="mt-2 leading-relaxed text-black/75">{answer}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
