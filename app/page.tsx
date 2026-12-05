import Link from "next/link";
import HeroMotion from "@/src/components/HeroMotion";
import Works from "@/src/components/Works";
import { servicesContent } from "@/src/constants/content";
import "./home-motion.css";

const focusServices = [
  { title: "WordPress fixes", href: "/services/wordpress-maintenance", text: "Get help with mobile layout, page updates, forms or plugin conflicts without rebuilding the whole site." },
  { title: "Technical SEO", href: "/services/seo", text: "Check indexing, redirects and page metadata. Get a short, ordered list of what to fix." },
  { title: "Flutter app support", href: "/services/app-development", text: "Start with an Android bug, a usability check or a small Flutter feature." },
];

const workSteps = [
  { title: "Scope the project", text: "Send the URL or app link and tell me what is not working. We agree on the scope before work starts." },
  { title: "Fix and test", text: "Review the fix and test it on the screens and browsers your customers use." },
  { title: "Hand over", text: "Get a short record of what changed, what was tested and what can wait." },
];

export default function Home() {
  return (
    <div className="th-home">
      <section className="th-hero" aria-labelledby="home-title">
        <div className="th-wrap th-hero-grid">
          <div className="th-hero-copy">
            <p className="th-index th-hero-kicker">Independent digital studio · Jaipur / Remote</p>
            <h1 id="home-title">Make your site <em>work better.</em></h1>
            <p className="th-hero-description"><strong>WordPress fixes and technical SEO.</strong> Send a URL and tell me what isn’t working. I’ll scope the fix with you and show you what I tested.</p>
            <div className="th-actions">
              <Link className="th-button th-primary" href="/contact">Send your website URL <span aria-hidden="true">↗︎</span></Link>
              <Link className="th-button th-outline" href="#work">See published work</Link>
            </div>
            <Link className="th-tertiary" href="/services/wordpress-maintenance" prefetch={false}>Fix an existing WordPress site <span aria-hidden="true">→</span></Link>
          </div>
          <HeroMotion />
        </div>
      </section>

      <div className="th-strip">
        <div className="th-wrap"><p><strong>Work directly with Sourabh Sharma.</strong> Independent developer based in Jaipur.</p><p>Defined scope / Tested handover</p></div>
      </div>

      <section id="services" className="th-section" aria-labelledby="home-services">
        <div className="th-wrap">
          <p className="th-index">01 / Services</p>
          <h2 id="home-services">Start with the fix you need.</h2>
          <p className="th-lede">Existing sites and apps are welcome. Start with one problem before committing to a larger project.</p>
          <ul className="th-service-list">
            {focusServices.map(({ title, href, text }, i) => (
              <li key={href}>
                <Link className="th-service-row" href={href}>
                  <span className="th-index" aria-hidden="true">0{i + 1}</span>
                  <span className="th-service-name">{title}</span>
                  <span className="th-service-copy">{text}</span>
                  <span className="th-row-arrow" aria-hidden="true">↗︎</span>
                </Link>
              </li>
            ))}
          </ul>
          <nav aria-label="More THESSK services" className="th-more">
            <span>Also available</span>
            {servicesContent.filter(({ slug }) => !["wordpress-maintenance", "seo", "app-development"].includes(slug)).map(({ slug, titleFull }) => (
              <Link key={slug} href={`/services/${slug}`}>{titleFull} <span aria-hidden="true">↗︎</span></Link>
            ))}
          </nav>
        </div>
      </section>

      <Works />

      <section className="th-section th-process" aria-labelledby="home-process">
        <div className="th-wrap">
          <p className="th-index">03 / Process</p>
          <h2 id="home-process">How the work gets done.</h2>
          <ol className="th-steps">
            {workSteps.map(({ title, text }, i) => (
              <li key={title}>
                <span className="th-index" aria-hidden="true">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <Link className="th-button th-primary" href="/contact">Send a brief <span aria-hidden="true">↗︎</span></Link>
        </div>
      </section>
    </div>
  );
}
