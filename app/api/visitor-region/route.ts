// Use only Vercel's coarse country header. Never read or return the raw
// IP, city, postal code, coordinates or device location.
export const dynamic = "force-dynamic";

const regions = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
const nonCountry = new Set(["AA", "AP", "EU", "EZ", "QM", "QO", "QU", "UN", "XA", "XB", "XX", "ZZ"]);

export function GET(request: Request) {
  const candidate = request.headers.get("x-vercel-ip-country")?.trim().toUpperCase() ?? "";
  const countryName = /^[A-Z]{2}$/.test(candidate) && !nonCountry.has(candidate)
    ? regions.of(candidate) ?? null
    : null;

  return Response.json(
    { countryCode: countryName ? candidate : null, countryName },
    { headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "Vercel-CDN-Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    } },
  );
}
