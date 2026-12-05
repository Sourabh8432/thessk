import EditorialPage, { RelatedLinks } from "@/src/components/EditorialPage";
import { addedPages } from "@/src/constants/studio";
import { staticPageMetadata } from "@/src/lib/seo";

const path = "/working-with-thessk";
const page = addedPages[path];

export const metadata = staticPageMetadata(path);

export default function RemoteWork() {
  return (
    <EditorialPage title={page.h1} description={page.description} path={path}>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">Start with a project brief</h2>
        <p className="leading-relaxed text-black/75">THESSK is based in Jaipur, India and works remotely. Share your current site or app, the audience, the action visitors should be able to complete, and your target launch date. If your project already has a designer, developer or hosting provider, include their role so the handover can be scoped early.</p>
      </section>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">Agree on how to collaborate</h2>
        <p className="leading-relaxed text-black/75">Share your city or time zone and the times your team can review work. India Standard Time is UTC+05:30. For teams that observe daylight saving time, confirm the meeting time using a calendar invite for the actual date. Agree on a review window and write down decisions and open questions after a call.</p>
      </section>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-black tracking-tight">Define acceptance and handover</h2>
        <p className="leading-relaxed text-black/75">Before starting, agree in writing on deliverables, milestones, payment terms, account ownership, confidentiality and support after launch. List the repositories, design files, deployment accounts and access instructions the handover should cover. For white-label work, discuss how feedback, credit and communication are handled as part of the scope.</p>
      </section>
      <RelatedLinks links={[{ href: "/work", label: "See published work" }, { href: "/pricing", label: "Compare project scopes" }, { href: "/contact", label: "Share a project brief" }]} />
    </EditorialPage>
  );
}
