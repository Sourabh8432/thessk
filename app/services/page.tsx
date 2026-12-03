import Link from "next/link";
import { servicesContent } from "@/src/constants/content";

export default function Services() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
      <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">Digital services in Jaipur</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-black/70">
        Choose a service to see what we deliver, how the work is scoped and what to prepare before your consultation.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {servicesContent.map(({ slug, titleFull, desc, details }) => (
          <article key={slug} className="min-w-0 rounded-xl border border-black/10 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-black tracking-tight">{titleFull}</h2>
            <p className="mt-3 leading-relaxed text-black/70">{desc}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Deliverables">
              {details.map((detail) => <li key={detail} className="rounded-full bg-[#eeece7] px-3 py-1.5 text-sm text-black/75">{detail}</li>)}
            </ul>
            <Link href={`/services/${slug}`} className="mt-5 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">
              Explore {titleFull.toLowerCase()}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
