type ServiceResources = {
  title: string;
  paragraphs: string[];
  links: { href: string; label: string }[];
};

export const serviceResources: Record<string, ServiceResources> = {
  "wordpress-maintenance": {
    title: "Choose a one-time repair or ongoing maintenance",
    paragraphs: [
      "A one-time repair has a specific finish line. If an enquiry form stopped working, start with the affected page, the last known successful enquiry and the changes since then. Check both the browser response and the destination inbox or CRM. A successful-looking form alone is incomplete evidence.",
      "Ongoing maintenance is useful when a live site depends on several plugins, takes payments or changes content regularly. Agree on which updates are included, who confirms a backup is usable, which pages get rechecked and how new work is quoted. Use a documented rollback plan when a change can interrupt orders, access or customer messages.",
      "For speed and indexing work, save the URLs and test conditions before touching the site. Check mobile templates, key landing pages and any important redirects after release. Document the fixes and report the metrics that were actually measured."
    ],
    links: [{ href: "/guides/wordpress-maintenance-checklist", label: "Read the WordPress maintenance checklist" }, { href: "/pricing", label: "Compare repair and project pricing" }],
  },
  "web-development": {
    title: "Plan the release around a real enquiry or purchase",
    paragraphs: [
      "Before estimating, list the pages the visitor needs for one journey. A service business might need search visitors to reach a service page, find its area of coverage and send an enquiry. Define the confirmation message and verify delivery to the agreed destination. An online shop also needs checkout, payment and fulfilment checks.",
      "For a redesign, supply existing URLs, important analytics reports and any forms or integrations that must keep working. Agree on who owns content migration, redirects and post-launch checks. Request an itemised scope for copy, photography, hosting, licences and ongoing support when those services are involved."
    ],
    links: [{ href: "/work/thessk-website-rebuild", label: "See the THESSK website performance case study" }, { href: "/pricing", label: "Compare website project scopes" }],
  },
  "app-development": {
    title: "Scope the first Android or iOS release",
    paragraphs: [
      "Give us a screen list, the first task users must finish and the platforms they use. A cross-platform Flutter build can share much of the work, while device permissions, releases and store requirements still need separate checks.",
      "Plan account ownership, data storage and release access early. For example, if the app accepts bookings, specify who can edit availability and what happens if two people choose the same time. Write those details into the acceptance criteria before estimating an app or its backend."
    ],
    links: [{ href: "/guides/flutter-mvp-planning", label: "Use the Flutter MVP planning guide" }, { href: "/work/emiify", label: "Explore the published EmiIfy Android app" }],
  },
  "digital-marketing": {
    title: "Define what a qualified lead looks like",
    paragraphs: [
      "Start with a landing page, a clear offer and a way to identify enquiries that actually fit the business. Agree on which leads count, who handles them and what information should be recorded to connect a campaign to a real enquiry.",
      "Separate advertising spend from management, copy and landing-page work in the brief. For measurement, verify that the agreed actions are recorded once and that lead quality can be reviewed alongside click and impression data."
    ],
    links: [{ href: "/services/seo", label: "Review the technical SEO audit scope" }, { href: "/pricing", label: "See what a project quote covers" }],
  },
  "ui-ux-design": {
    title: "Hand over flows that developers can test",
    paragraphs: [
      "A design handoff should show what happens before, during and after each task. For a contact form, include how errors are communicated, which fields are required and what confirmation looks like. For a dashboard, include loading, empty and permission states.",
      "Agree on the screens, responsive variants and reusable styles before design starts. Use a clickable prototype to review the critical journey with the people who will approve, build or use the product. Record keyboard and contrast requirements in the brief when they are part of the design scope."
    ],
    links: [{ href: "/guides/flutter-mvp-planning", label: "Plan screens and states for an app MVP" }, { href: "/work", label: "See published web and app work" }],
  },
  "seo": {
    title: "Check what can be measured before and after the work",
    paragraphs: [
      "Use the current sitemap, rendered pages and available Search Console data to set a baseline. Check Google-selected canonicals where available, then separate issues you can fix in the site from changes waiting on a crawl or data refresh.",
      "Each recommendation should identify the affected URL, why it matters and what would verify the change. A crawlability fix can be checked on production as soon as it is deployed. Search Console impressions, organic leads and visibility need a longer observation window."
    ],
    links: [{ href: "/guides/sitemap-submitted-page-not-indexed", label: "Troubleshoot a page missing from Google" }, { href: "/work/thessk-website-rebuild", label: "Review the studio site’s measured rebuild" }],
  },
};
