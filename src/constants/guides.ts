type Section = { title: string; paragraphs: string[]; checklist?: string[] };
type Guide = {
  slug: string;
  sections: Section[];
  sources: { href: string; label: string }[];
  related: { href: string; label: string }[];
};

export const guides: Guide[] = [
  {
    slug: "wordpress-maintenance-checklist",
    sections: [
      {
        title: "Decide what must keep working",
        paragraphs: [
          "For an established WordPress site, the most important pages are the ones people use to enquire, buy or manage an account. Write those journeys down before opening the Updates screen. A local business might check its homepage, two service pages, mobile navigation, click-to-call and enquiry delivery. A store should also cover cart, shipping, taxes and checkout if those are part of the release.",
          "Record the current WordPress, PHP, theme and plugin versions. Note known issues so a pre-existing problem can be distinguished from a new regression. Agree on a maintenance window and a contact who can approve the release.",
        ],
      },
      {
        title: "Verify a backup and stage the changes",
        paragraphs: [
          "A WordPress backup needs the database and the files, including uploads and custom theme code. Confirm the backup is recent and that you know how to restore it. If the host separates file and database snapshots, document which copies belong together. A test restore to staging gives you stronger evidence than an email saying the backup ran.",
          "On staging, check compatibility notes and update in manageable groups. Test the original journey after each group if the change is risky. For a store, agree on how to preserve orders and customer activity added after the backup before using any restore procedure on production.",
        ],
        checklist: ["Confirm you can access both backups and hosting recovery tools.", "Disable outbound customer emails or connect a test mail destination in staging.", "Test checkout with the payment provider's sandbox where supported."],
      },
      {
        title: "Verify the release from a visitor's device",
        paragraphs: [
          "Use a signed-out browser on mobile and desktop. Visit the same pages as before, open the menu, and verify at least one complete enquiry journey. Confirm that the relevant recipient sees a test submission. If checkout changed, check the revised flow within the agreed testing rules. Review page titles, canonicals and redirects when a theme change or migration can affect SEO.",
          "Keep a short release log with the date, changed versions and acceptance checks. If an important journey regresses, capture the failing step and use the agreed rollback path. Follow up on any outstanding issue before scheduling the next change.",
        ],
      },
    ],
    sources: [
      { href: "https://developer.wordpress.org/advanced-administration/security/backup/", label: "WordPress backup documentation" },
      { href: "https://wordpress.org/documentation/article/updating-wordpress/", label: "WordPress update documentation" },
    ],
    related: [{ href: "/services/wordpress-maintenance", label: "WordPress fixes and maintenance" }, { href: "/services/seo", label: "Technical SEO services" }],
  },
  {
    slug: "sitemap-submitted-page-not-indexed",
    sections: [
      {
        title: "Check the exact URL in Search Console",
        paragraphs: [
          "A successful sitemap tells you Google could read that file. When a specific page is missing from search, inspect that exact URL in Search Console. Read the indexed result first. It shows Google's recorded state and, for indexed pages, may show the canonical Google selected. The live test describes what Google can retrieve now.",
          "The difference matters after a release. A page can show an older crawl result while the live test sees a new title or an updated canonical. Record both results and the relevant dates before changing anything again.",
        ],
      },
      {
        title: "Fix what you can verify",
        paragraphs: [
          "Open the final public URL in a signed-out browser. It should load without authentication and match the intended sitemap URL. Follow any redirect to the final URL, then check the page's canonical and index directives. Link the page from a related published service or guide so people and crawlers can reach it naturally.",
          "If Google chose a different canonical, compare the two pages. A filter variation may legitimately point to the main page. If the pages address different tasks, give each one distinct content, a consistent canonical and links that use the intended URL. Review soft-404 warnings for pages that technically return 200 but offer little useful content.",
        ],
        checklist: ["Confirm the final URL returns HTTP 200.", "Check robots rules, the robots meta tag and Google-selected canonical where available.", "Check that the page has useful content and a crawlable link from another relevant page."],
      },
      {
        title: "Request indexing after resolving the issue",
        paragraphs: [
          "Test the corrected URL live, then use Request indexing for a priority page. Publish the corrected sitemap for a larger batch. Keep a short record of the fix date, the previous status and the live result so you can tell when Google reprocesses the page.",
          "For example, a website-cost guide can show a successful sitemap and still be new to Google. Confirm that it is reachable from the web-service page and includes a worked quote example. Then inspect the guide and monitor its indexing status before making decisions based on search impressions.",
        ],
      },
    ],
    sources: [
      { href: "https://support.google.com/webmasters/answer/9012289", label: "Google URL Inspection help" },
      { href: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview", label: "Google sitemap guidance" },
    ],
    related: [{ href: "/services/seo", label: "SEO services in Jaipur" }, { href: "/work/thessk-website-rebuild", label: "Read the THESSK website case study" }],
  },
  {
    slug: "flutter-mvp-planning",
    sections: [
      {
        title: "Define one useful user journey",
        paragraphs: [
          "A Flutter MVP brief starts with the person who will use the app and the first job they must be able to finish. Write the happy path as a short sequence of actions. Add the empty, loading and error states that are necessary for that path to work on a real device.",
          "For an appointment app, a first release could let a customer view available slots, submit one request and get confirmation. Decide separately whether staff need automatic scheduling or whether they can confirm requests manually. That choice affects the backend, the app screens and the acceptance test.",
        ],
      },
      {
        title: "Separate shared code from platform work",
        paragraphs: [
          "Flutter can share the interface and much of the business logic across Android and iOS. Each platform still needs its own build, signing, device tests and store release steps. Features such as notifications, payments or location may involve platform-specific setup and permissions.",
          "Pick the first release platform based on where the initial users are. Write down any backend or admin work in the same brief. If a staff member needs to change appointment availability, identify who owns the data, where it is edited and how a booking conflict is handled.",
        ],
        checklist: ["List supported devices and any offline behavior.", "Identify the developer accounts and who controls signing and release access.", "Scope permissions, account management and store assets before estimating the release."],
      },
      {
        title: "Write acceptance checks before estimating",
        paragraphs: [
          "An acceptance check says what should happen in an observable situation. One example is: if two customers try to reserve the last slot, only one gets a confirmation and the other sees an available alternative. Define what happens with slow connectivity and how errors are reported.",
          "Set aside work for privacy disclosures, store assets, testing and handover. Share wireframes, the screen list and the acceptance checks with whoever estimates the project. Review nice-to-have features after people have tried the first release.",
        ],
      },
    ],
    sources: [
      { href: "https://docs.flutter.dev/deployment/android", label: "Flutter Android release documentation" },
      { href: "https://docs.flutter.dev/deployment/ios", label: "Flutter iOS release documentation" },
    ],
    related: [{ href: "/services/app-development", label: "Mobile app development in Jaipur" }, { href: "/work/emiify", label: "See the published EmiIfy app" }],
  },
];
