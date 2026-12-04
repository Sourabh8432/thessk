"use client";

import { useState, type FormEvent } from "react";

type Draft = { body: string; mailto: string };

export default function EnquiryDraft({ email }: { email: string }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const field = "mt-2 block w-full rounded-lg border border-black/25 bg-white px-3 py-3 text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c2929]";

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const issue = String(data.get("issue") ?? "").trim();
    if (!issue) {
      setError("Enter a short description of the issue first.");
      return;
    }
    const website = String(data.get("website") ?? "").trim();
    const reply = String(data.get("reply") ?? "").trim();
    const body = ["Hi THESSK,", "", ...(website ? ["Website: " + website] : []), "Reply email: " + reply, "", issue].join("\n");
    setDraft({ body, mailto: "mailto:" + email + "?subject=" + encodeURIComponent("THESSK project enquiry") + "&body=" + encodeURIComponent(body) });
    setError("");
    setNotice("Draft ready. Your details have not been sent.");
  }

  return (
    <form onSubmit={prepare} onInput={() => { if (draft) setDraft(null); if (notice) setNotice(""); if (error) setError(""); }} className="enquiry-interactive mt-5 space-y-5">
      <label className="block font-bold">Website URL <span className="font-normal text-black/60">(optional)</span><input name="website" inputMode="url" placeholder="example.com" maxLength={250} className={field} /></label>
      <label className="block font-bold">Reply email<input required name="reply" type="email" autoComplete="email" maxLength={254} className={field} /></label>
      <label className="block font-bold">What needs fixing?<textarea required name="issue" rows={4} maxLength={1000} placeholder="Tell us the page, issue and what you want to happen." className={field} /></label>
      {error && <p role="alert" className="text-[#8c2929]">{error}</p>}
      <button type="submit" className="min-h-11 rounded-lg bg-black px-5 py-3 font-bold text-white">Prepare enquiry</button>
      <p role="status" aria-live="polite" className="text-sm text-black/75">{notice}</p>
      {draft && <div className="flex flex-wrap gap-3">
        <a href={draft.mailto} className="inline-flex min-h-11 items-center rounded-lg bg-[#8c2929] px-4 font-bold text-white">Open email draft</a>
        <button type="button" onClick={async () => {try {await navigator.clipboard.writeText(draft.body); setNotice("Draft copied. Paste it into your email or WhatsApp.");} catch {setNotice("Copy was blocked. Use Open email draft instead.");}}} className="min-h-11 rounded-lg border border-black/25 px-4 font-bold">Copy message</button>
      </div>}
    </form>
  );
}
