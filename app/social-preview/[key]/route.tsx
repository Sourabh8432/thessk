import { ImageResponse } from "next/og";
import { servicesContent } from "@/src/constants/content";
import { indexedPaths, pages, serviceTitle, socialPreviewKey } from "@/src/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

const entries = [
  ...Object.entries(pages).map(([path, page]) => ({ path, title: page.title })),
  ...servicesContent.map((service) => ({ path: `/services/${service.slug}`, title: serviceTitle(service) })),
];

export function generateStaticParams() {
  return indexedPaths.filter((path) => path !== "/").map((path) => ({ key: socialPreviewKey(path) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const entry = entries.find(({ path }) => path !== "/" && socialPreviewKey(path) === key);
  if (!entry) return new Response("Not found", { status: 404 });

  const [, section] = entry.path.split("/");
  const label = section === "services" ? "SERVICES" : section === "guides" ? "GUIDES" : section === "work" ? "PUBLISHED WORK" : "JAIPUR, INDIA";
  const accent = section === "guides" ? "#a8d5d1" : section === "work" ? "#edc68a" : "#ffa398";
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 80, background: "#211c1b", color: "#faf9f7" }}>
      <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 28, borderBottom: "2px solid #716564", fontSize: 28, fontWeight: 700 }}>
        <div>THESSK</div>
        <div style={{ color: accent }}>{label}</div>
      </div>
      <div style={{ maxWidth: 990, paddingRight: 20, fontSize: entry.title.length > 42 ? 70 : 80, fontWeight: 700, lineHeight: 1.05 }}>{entry.title}</div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 23, color: accent }}>
        <div style={{ height: 5, width: 42, marginRight: 16, background: accent }} />thessk.in
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
