import Link from "next/link";
import EnquiryDraft from "@/src/components/EnquiryDraft";
import { studio } from "@/src/constants/studio";

const email = studio.email;
const whatsapp = "https://wa.me/918302648076?text=Hi%20THESSK%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
      <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">Contact THESSK</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-black/70">
        Tell us what you want to build or improve. Share what success looks like and when you need it, and we can discuss the scope.
      </p>
      <section id="enquiry" className="mt-8 max-w-2xl rounded-xl border border-black/10 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-black">Prepare a project enquiry</h2>
        <p className="mt-2 text-black/70">The form prepares a draft on this device. Nothing is sent until you send it yourself.</p>
        <noscript><style>{".enquiry-interactive { display: none }"}</style></noscript>
        <EnquiryDraft email={email} />
      </section>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <section className="min-w-0 rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black">Email</h2>
          <p className="mt-2 text-black/70">Send your project brief, existing website or relevant links.</p>
          <a href={`mailto:${email}`} className="mt-4 inline-flex min-h-11 items-center break-all font-bold underline underline-offset-4">Email THESSK</a>
          <p className="break-all text-sm text-black/70">{email}</p>
        </section>
        <section className="min-w-0 rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black">WhatsApp</h2>
          <p className="mt-2 text-black/70">Start with a short message about your project.</p>
          <a href={whatsapp} className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Chat on WhatsApp</a>
          <p className="text-sm text-black/70">+91 83026 48076</p>
        </section>
        <section className="min-w-0 rounded-xl border border-black/10 bg-white p-6">
          <h2 className="text-xl font-black">Location</h2>
          <p className="mt-2 text-black/70">Based in Jaipur, Rajasthan. We also work remotely.</p>
          <Link href="/services" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Browse services</Link>
          <Link href="/working-with-thessk" className="block min-h-11 font-bold underline underline-offset-4">Working with THESSK from abroad</Link>
        </section>
      </div>
    </div>
  );
}
