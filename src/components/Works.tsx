import Link from "next/link";

const clientProjects = [
  {
    name: "XpertKeeping",
    type: "Client website · Web development",
    description: "A website for an offshore bookkeeping firm serving businesses in Australia, the UK and the US. The site introduces its accounting services and gives prospective clients a way to enquire.",
    domain: "xpertkeeping.com",
  },
  {
    name: "Kabadi at Home",
    type: "Client Android app · Flutter development",
    description: "A doorstep recycling app that lets customers request scrap collection and schedule a pickup. Published on Google Play by Palletio Design Studio.",
    url: "https://play.google.com/store/apps/details?hl=en&id=com.package.kabadiathome",
  },
  {
    name: "B2B Leadwala",
    type: "Client Android app · Flutter development",
    description: "A business app for finding and organising sales leads. My Flutter work included integrating location-based business search.",
    url: "https://play.google.com/store/apps/details?id=com.gamecubeinfo.b2bleadwala",
  },
];

export default function Works() {
  return (
    <section id="work" className="th-section th-work" aria-labelledby="home-work">
      <div className="th-wrap">
        <p className="th-index">02 / Published work</p>
        <h2 id="home-work">Websites and apps I’ve built.</h2>
        <div className="th-work-grid">
          <article className="th-card">
            <div className="th-card-art" aria-hidden="true">
              <svg viewBox="0 0 350 175" fill="none" focusable="false">
                <g transform="translate(105 -8) rotate(12 69 90)">
                  <rect x="6" y="5" width="133" height="203" rx="20" fill="#301e1b" stroke="#d6a18d" strokeWidth="2" />
                  <rect x="15" y="14" width="115" height="188" rx="14" fill="#382621" />
                  <path d="M27 65h90m-90 47h90m-90 47h90" stroke="#e1a18b" strokeOpacity=".32" />
                  <path d="m30 147 19-16 15 6 15-23 19 8 21-23" stroke="#ffba91" strokeWidth="3" strokeLinecap="round" />
                  <rect x="27" y="30" width="34" height="5" rx="2" fill="#ffc0a2" />
                  <rect x="27" y="42" width="67" height="6" rx="2" fill="#f6ded4" />
                  <rect x="27" y="79" width="84" height="13" rx="4" fill="#a9654f" />
                  <rect x="27" y="167" width="73" height="9" rx="4" fill="#a9654f" />
                  <rect x="53" y="18" width="37" height="4" rx="2" fill="#1a1110" />
                </g>
                <ellipse cx="176" cy="123" rx="105" ry="26" transform="rotate(-12 176 123)" stroke="#f8b99c" strokeOpacity=".31" />
              </svg>
            </div>
            <div className="th-card-content">
              <p className="th-index">Published Android app · Illustrative artwork</p>
              <h3>EmiIfy</h3>
              <p>An EMI and loan calculator with prepayment planning and offline import of supported loan PDFs. Open the Play listing for actual screenshots.</p>
              <a href="https://play.google.com/store/apps/details?id=com.emiify">View EmiIfy on Google Play <span aria-hidden="true">↗︎</span></a>
            </div>
          </article>
          <article className="th-card">
            <div className="th-card-art" aria-hidden="true">
              <svg viewBox="0 0 350 175" fill="none" focusable="false">
                <g transform="translate(26 20) rotate(-8 145 66)">
                  <rect x="19" y="15" width="256" height="125" rx="12" fill="#2e1e1a" stroke="#edac93" />
                  <path d="M19 40h256" stroke="#e6aa88" />
                  <circle cx="34" cy="27" r="2.5" fill="#e7ac92" /><circle cx="44" cy="27" r="2.5" fill="#e7ac92" /><circle cx="54" cy="27" r="2.5" fill="#e7ac92" />
                  <rect x="33" y="53" width="104" height="72" rx="5" fill="#57332c" />
                  <path d="M42 68h47m-47 12h85m-85 10h65m-65 12h72" stroke="#ffccae" strokeWidth="2" strokeLinecap="round" />
                  <rect x="149" y="53" width="111" height="72" rx="5" fill="#a96b58" />
                  <path d="M159 96l22-15 12 8 25-18 10 6 19-11" stroke="#ffdabf" strokeWidth="2" />
                </g>
              </svg>
            </div>
            <div className="th-card-content">
              <p className="th-index">Client website · Illustrative artwork</p>
              <h3>LegalMan</h3>
              <p>A website for a Jaipur consultancy offering business registration, compliance and related advisory services. Visitors can browse services and contact the team.</p>
              <a href="https://legalman.in/">Visit LegalMan <span aria-hidden="true">↗︎</span></a>
            </div>
          </article>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clientProjects.map(({ name, type, description, domain, url }) => (
            <article key={name} className="th-card">
              <div className="th-card-content">
                <p className="th-index">{type}</p>
                <h3>{name}</h3>
                <p>{description}</p>
                {url ? (
                  <a href={url}>View {name} on Google Play <span aria-hidden="true">↗︎</span></a>
                ) : (
                  <p className="mt-3 text-sm">{domain}</p>
                )}
              </div>
            </article>
          ))}
        </div>
        <nav aria-label="More published work and tools" className="th-more mt-4">
          <span>More from THESSK</span>
          <Link href="/work">Project portfolio</Link>
          <a href="https://play.google.com/store/apps/details?id=com.sskgames.brainburst">BrainBurst on Google Play <span aria-hidden="true">↗︎</span></a>
          <a href="https://web.thessk.in/#contact">Webora website estimator <span aria-hidden="true">↗︎</span></a>
        </nav>
      </div>
    </section>
  );
}
