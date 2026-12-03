// ─── THESSK CONTENT DATA ─────────────────────────────────────────────────────
// Kept in a separate file so ThreeBackground.jsx can stay SSR-free

export const servicesContent = [
  {
    title: "WEB_PROTOCOLS",
    titleFull: "Web Development",
    slug: "web-development",
    externalLink: "https://web.thessk.in/",
    desc: "Custom website development for Jaipur businesses, from service websites and landing pages to online stores.",
    fullDesc: "Start with the action you want visitors to take, such as requesting a quote or buying a product. We plan the pages and enquiry flow, then build a responsive site with Next.js or React when the project calls for a custom build. Launch preparation covers mobile testing, page metadata and a crawlable site structure.",
    questions: [
      { question: "What affects the cost of a business website?", answer: "The main cost drivers are the number of pages, custom design, content management, checkout, integrations and migration work. A landing page and a store require different scopes. The web project estimator can help you prepare a brief." },
      { question: "Can you redesign a website without losing its existing URLs?", answer: "A redesign starts with an inventory of important pages. Keep URLs when practical, map permanent redirects where paths change, and verify metadata, forms and internal links before launch." }
    ],
    features: [
      "Responsive & Adaptive Design",
      "SEO-First Architecture",
      "Blazing Fast Load Speeds",
      "Secure E-commerce Integration",
      "Custom CMS Solutions",
      "API & Third-party Integrations"
    ],
    process: [
      { step: "01", name: "Audit & Strategy", text: "Analyzing your current presence and defining technical goals." },
      { step: "02", name: "Architecture", text: "Planning the site structure and user flow for maximum conversion." },
      { step: "03", name: "Execution", text: "Writing clean, efficient code using modern frameworks." },
      { step: "04", name: "Launch", text: "Rigorous testing followed by seamless deployment." }
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    color: "#00b8ff",
    tag: "SYS_W3 // INVOKE",
    details: ["Business Websites", "Landing Pages", "E-commerce Stores", "Admin Dashboards", "CMS Integration", "Performance Optimization"]
  },
  {
    title: "MOBILE_SYNAPSE",
    titleFull: "Mobile App Development",
    slug: "app-development",
    desc: "Mobile app development for Android and iOS with Flutter, React Native and Firebase.",
    fullDesc: "We help startups and businesses turn an app idea into a scoped first release. We map the core user flow, prototype key screens and choose a stack based on device features, integrations and maintenance needs. The build can include authentication, notifications, offline behavior and support with store submission.",
    questions: [
      { question: "Can one Flutter app serve both Android and iOS?", answer: "A Flutter project can share much of its code across Android and iOS. Each platform still needs testing, signing, permissions and store submission. Device-specific features can add platform work." },
      { question: "What should I prepare for an app MVP quote?", answer: "List who will use the app, the first task they need to complete, must-have features and target platforms. Include requirements such as payments, login, notifications or an existing backend so the estimate covers integration work." }
    ],
    features: [
      "Native iOS & Android Performance",
      "Intuitive User Interfaces",
      "Offline Functionality",
      "Real-time Data Sync",
      "Push Notification Systems",
      "Secure Payment Gateways"
    ],
    process: [
      { step: "01", name: "Wireframing", text: "Mapping out every screen and interaction point." },
      { step: "02", name: "Prototyping", text: "Creating a clickable model to test the user experience." },
      { step: "03", name: "Development", text: "Building the app logic and integrating cloud backends." },
      { step: "04", name: "Deployment", text: "Managing App Store and Play Store submission processes." }
    ],
    tech: ["Flutter", "React Native", "Firebase", "Dart", "Redux", "GraphQL"],
    color: "#ff007f",
    tag: "SYS_MOB // DEPLOY",
    details: ["Android & iOS Apps", "Flutter Engine", "Firebase Backend", "API Integrations", "Push Notifications", "App Store Publishing"]
  },
  {
    title: "MARKET_MATRIX",
    titleFull: "Digital Marketing",
    slug: "digital-marketing",
    desc: "Digital marketing for Jaipur businesses, including technical SEO, Google Ads, social media and conversion tracking.",
    fullDesc: "We start by identifying the enquiries or sales that matter to your business and how customers reach you. That informs which landing pages and channels to improve first. Campaign reporting can track actions such as enquiry submissions, calls and purchases where measurement is available.",
    questions: [
      { question: "Should a local business start with SEO or Google Ads?", answer: "Google Ads can test a specific offer and landing page while a campaign is running. SEO improves how search engines discover and understand your pages over time. The starting point depends on your budget, current site and how quickly you need to test demand." },
      { question: "What do you measure in a lead-generation campaign?", answer: "Agree on the lead action first, then track the relevant metrics. A useful report pairs channel and landing-page data with qualified enquiries and cost per lead when paid spend is involved." }
    ],
    features: [
      "Technical SEO Audits",
      "Strategic Content Marketing",
      "Google Ads Campaigns",
      "Social Media Management",
      "Email Marketing Automation",
      "Conversion Rate Optimization"
    ],
    process: [
      { step: "01", name: "Data Analysis", text: "Deep dive into your industry and competitor metrics." },
      { step: "02", name: "Funnel Design", text: "Creating a multi-channel strategy to capture leads." },
      { step: "03", name: "Campaign Launch", text: "Deploying targeted ads and optimized content." },
      { step: "04", name: "Optimization", text: "Continuous A/B testing and performance scaling." }
    ],
    tech: ["Google Ads", "Meta Ads", "Ahrefs", "Google Analytics 4", "Semrush", "Mailchimp"],
    color: "#ff4d4d",
    tag: "SYS_MKT // EXPAND",
    details: ["SEO Optimization", "Google Ads (PPC)", "Social Media", "Content Strategy", "Lead Generation", "Analytics & Reporting"]
  },
  {
    title: "VISUAL_IDENTITY",
    titleFull: "UI/UX Design",
    slug: "ui-ux-design",
    desc: "UI/UX design for websites and mobile apps, from wireframes and Figma prototypes to design systems.",
    fullDesc: "We map the screens and decisions users face before defining the visual design. A clickable prototype lets the team review important flows before development. The handoff can include reusable components, responsive states and notes that help developers build the intended experience.",
    questions: [
      { question: "What is included in a UI/UX design handoff?", answer: "The handoff can include wireframes, responsive Figma screens, a clickable prototype and reusable components. Confirm the screen list, interaction states and accessibility requirements in the brief." },
      { question: "Can I get an existing website or app reviewed first?", answer: "Start by sharing the current product and the flow that needs work, such as onboarding or checkout. Reviewing that journey gives the redesign a focus and helps define what to test in a prototype." }
    ],
    features: [
      "User Research & Personas",
      "Information Architecture",
      "Interactive Prototyping",
      "Advanced Motion Graphics",
      "Complete Design Systems",
      "Accessibility Compliance"
    ],
    process: [
      { step: "01", name: "Empathize", text: "Understanding user needs through interviews and research." },
      { step: "02", name: "Ideate", text: "Rapid sketching and low-fidelity wireframing." },
      { step: "03", name: "Design", text: "Applying visual styles and building interactive components." },
      { step: "04", name: "Test", text: "Validating the design with real users and iterating." }
    ],
    tech: ["Figma", "Adobe After Effects", "Spline", "Principle", "Framer", "Lottie"],
    color: "#ffaa00",
    tag: "SYS_VFX // CORE",
    details: ["Wireframing", "Visual Design", "Interactive Prototypes", "Usability Testing", "Design Systems", "Motion Design"]
  },
  {
    title: "TECHNICAL_SEO",
    titleFull: "SEO Services",
    slug: "seo",
    desc: "Technical SEO audits, keyword research and on-page optimization for Jaipur businesses.",
    fullDesc: "An SEO audit starts with the pages that matter to your business. We check how they are linked, crawled and indexed, review titles and content against the searches your customers make, and prioritize fixes. After implementation, Search Console can help verify indexing and track changes in impressions and clicks.",
    questions: [
      { question: "What is included in a technical SEO audit?", answer: "The review covers crawl and indexing signals, sitemap and canonical URLs, redirects, page metadata, internal links, structured data and mobile performance. The deliverable is a prioritized list of issues with the affected URLs and checks for each fix." },
      { question: "How does keyword research guide an SEO project?", answer: "We compare searches and the pages that appear for them, group terms by intent, and map each group to an existing page or a clearly defined new page. Search Console and keyword planning data can help refine that map when available." },
      { question: "How do I know if SEO changes are working?", answer: "Verify that the changes are live and that search engines can crawl the updated pages. Then compare impressions, clicks and qualified enquiries for those pages over time, accounting for seasonality and changes in traffic sources." }
    ],
    features: [
      "Crawl and Indexing Review",
      "Keyword and Competitor Research",
      "Page Titles and Content Optimization",
      "Structured Data and Internal Links",
      "Mobile Performance Checks",
      "Search Console Measurement"
    ],
    process: [
      { step: "01", name: "Baseline", text: "Identify priority pages and review available search data." },
      { step: "02", name: "Research", text: "Map buyer questions and search intent to the right pages." },
      { step: "03", name: "Fix", text: "Prioritize crawl, metadata and page content updates." },
      { step: "04", name: "Verify", text: "Confirm the published changes and track search and lead metrics." }
    ],
    tech: ["Google Search Console", "PageSpeed Insights", "Lighthouse"],
    color: "#00695c",
    tag: "Search Visibility",
    details: ["SEO Audit", "Keyword Mapping", "On-Page SEO", "Structured Data", "Site Speed", "Search Reporting"]
  }
];

export const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" }
];

export const projects = [
  { name: "Apex E-Com", type: "Web // E-commerce", tech: "Next.js 15" },
  { name: "Nova Mobile", type: "App // Cross-Platform", tech: "Flutter 3.0" },
  { name: "Growth Matrix", type: "Marketing // PPC", tech: "Google Ads" },
  { name: "Prism UI", type: "Design // Motion", tech: "Figma / R3F" }
];

export const processSteps = [
  { id: "01", title: "DISCOVER", desc: "We audit your business goals, target audience and competitive landscape to craft a precise digital strategy." },
  { id: "02", title: "DESIGN", desc: "Pixel-perfect, user-centric interfaces crafted for maximum conversion and cinematic visual impact." },
  { id: "03", title: "DEVELOP", desc: "High-performance, scalable codebases built with modern frameworks — Next.js, Flutter, Firebase." },
  { id: "04", title: "GROW", desc: "Post-launch optimization: SEO, Google Ads, analytics and iterative growth loops." }
];

export const techStack = [
  "Next.js 16", "React 19", "Flutter", "Firebase", "TypeScript",
  "Three.js (WebGL)", "Tailwind CSS v4", "Node.js", "Express.js", "Python / Django",
  "PostgreSQL", "MongoDB", "Supabase", "Prisma ORM", "GraphQL",
  "Git & GitHub", "AWS Cloud", "Vercel Deploy", "Docker", "Framer Motion", "GSAP Animations", "Figma"
];

export const whyUs = [
  { title: "Custom Solutions", desc: "Every project tailor-made to your specific needs and goals." },
  { title: "Fast Delivery", desc: "Agile workflows ensure quick turnaround without cutting corners." },
  { title: "Affordable Pricing", desc: "Premium quality without the enterprise price tag." },
  { title: "Direct Access", desc: "Work directly with skilled developers — zero middlemen." },
  { title: "Long-Term Support", desc: "Ongoing maintenance and upgrades after launch." },
  { title: "Global Reach", desc: "Based in Jaipur, serving clients and startups worldwide." },
];
