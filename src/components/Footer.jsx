import Link from "next/link";
import { servicesContent } from "@/src/constants/content";
import { studio } from "@/src/constants/studio";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#eeece7] text-black">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-3xl font-black tracking-tight">THESSK<span className="text-[#bb3434]">.</span></Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-black/70">Freelance digital agency based in Jaipur, Rajasthan.</p>
            <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-md bg-black px-4 text-sm font-bold text-white hover:bg-[#a42e2e]">
              Book a consultation
            </Link>
          </div>
          <nav aria-label="Services" className="flex flex-col items-start gap-2 text-sm">
            <p className="mb-1 font-bold">Services</p>
            {servicesContent.map(({slug, titleFull}) => (
              <Link key={slug} href={`/services/${slug}`} className="py-1 text-black/70 hover:underline">{titleFull}</Link>
            ))}
          </nav>
          <nav aria-label="Business and contact" className="flex min-w-0 flex-col items-start gap-2 text-sm">
            <p className="mb-1 font-bold">Get in touch</p>
            <a href={`mailto:${studio.email}`} className="break-all py-1 text-black/70 hover:underline">Email THESSK</a>
            <a href="https://wa.me/918302648076" className="py-1 text-black/70 hover:underline">Chat on WhatsApp</a>
            <Link href="/about" className="py-1 text-black/70 hover:underline">About THESSK</Link>
            <Link href="/work" className="py-1 text-black/70 hover:underline">Published work</Link>
            <Link href="/guides" className="py-1 text-black/70 hover:underline">Guides</Link>
            <Link href="/pricing" className="py-1 text-black/70 hover:underline">Project pricing</Link>
            <Link href="/working-with-thessk" className="py-1 text-black/70 hover:underline">Working with THESSK remotely</Link>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-black/10 pt-6 text-xs text-black/70">
          <p>© {new Date().getFullYear()} THESSK</p>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:underline">Terms &amp; Conditions</Link>
            <Link href="/refund-and-cancellation" className="hover:underline">Refund &amp; Cancellation</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
