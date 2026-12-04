import Link from "next/link";

export default function ContactPanel() {
  return (
    <details className="th-project-help fixed bottom-4 right-4 z-30 w-max max-w-[calc(100%-2rem)] sm:bottom-6 sm:right-6">
      <summary className="ml-auto flex min-h-11 w-fit cursor-pointer list-none items-center rounded-full bg-[#a42e2e] px-4 text-sm font-bold text-white shadow-md hover:bg-[#852424] [&::-webkit-details-marker]:hidden">
        Project help
      </summary>
      <nav aria-label="Project help" className="absolute bottom-full right-0 mb-2 grid w-60 max-w-[calc(100vw-2rem)] gap-1 rounded-lg border border-black/15 bg-white p-3 shadow-lg">
        <Link href="/contact" className="rounded-md p-2 text-sm font-bold hover:bg-black/5">Contact THESSK</Link>
        <a href="https://wa.me/918302648076" className="rounded-md p-2 text-sm font-bold hover:bg-black/5">Chat on WhatsApp</a>
        <Link href="/services/seo" className="rounded-md p-2 text-sm font-bold hover:bg-black/5">Explore an SEO audit</Link>
      </nav>
    </details>
  );
}
