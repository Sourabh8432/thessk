import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <h1 className="text-4xl font-black tracking-tight md:text-6xl">Page unavailable</h1>
      <p className="mt-4 max-w-lg text-lg text-black/75">Check the address or browse the current services.</p>
      <div className="mt-7 flex flex-wrap gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center rounded-md bg-black px-4 text-sm font-bold text-white">Go to homepage</Link>
        <Link href="/services" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Browse services</Link>
      </div>
    </div>
  );
}
