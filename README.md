# THESSK studio website

THESSK is a Next.js App Router project for https://thessk.in. The Webora pricing estimator is deployed independently at https://web.thessk.in.

## Run locally

Use Node.js 20.9 or later and npm. Use the same supported Node major for local and Vercel builds.

```bash
npm ci
npm run dev
```

To check the production build, run `npm run lint`, `npm run build` and `npm run start`. The current website and enquiry links require no environment variables. Set up a deliverable domain mailbox and a verified mail provider before switching contact addresses or enabling a server-side mail form.

## Update the site

- `src/constants/content.js` contains service scope, process steps and buyer questions.
- `src/constants/service-resources.ts` links each service to relevant proof and guides.
- `src/constants/studio.ts` contains the new page metadata and shared contact and portfolio links.
- `src/constants/guides.ts` contains the three planning guides and source links.
- `src/lib/seo.ts` defines canonicals, social preview URLs and the route list consumed by `app/sitemap.ts`.
- `app/social-preview` serves the shared homepage card and prerendered cards for the other indexable pages.

Add a new indexable page to the shared route metadata and link it from a relevant existing page. Check that it returns HTTP 200, declares its own canonical and is present in the sitemap. Verify every JSON-LD claim against visible page content or a real public source.

## Deploy on Vercel

The connected Vercel project deploys the repository's `main` branch. The production canonical is `https://thessk.in`. Maintain the matching project domain records at the authoritative DNS provider. Preserve the `www.thessk.in` redirect and the Search Console verification tag. Check `/robots.txt` and `/sitemap.xml` after deployment.

Webora keeps a self-canonical at `https://web.thessk.in` for its pricing estimator. The two sites already link to each other. If the estimator moves in the future, publish and test the destination first, then set permanent redirects from the old portal URL, update both sitemaps and replace internal links. Verify a real enquiry draft and Search Console ownership after the migration.
