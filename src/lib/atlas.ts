import geography from "@/src/data/hero-globe.json";

export type Position = { lat: number; lon: number };
export type Region = { countryName: string; position: Position | null };
export type UnitVector = { x: number; y: number; z: number };
export const SIZE = 640;
const RADIUS = 310;
const DEG = Math.PI / 180;
const colors = ["#8c4536", "#a65640", "#c47455", "#e39a71", "#f8bc91", "#ffe1ad"];
const sizes = [1.0, 1.1, 1.27, 1.38, 1.52, 1.66];

export function cartesian(lat: number, lon: number): UnitVector {
  const y = lat * DEG;
  const x = lon * DEG;
  return { x: Math.cos(y) * Math.sin(x), y: Math.sin(y), z: Math.cos(y) * Math.cos(x) };
}

const land: UnitVector[] = [];
for (let i = 0; i < geography.land.length; i += 2) {
  land.push(cartesian(geography.land[i] / 10, geography.land[i + 1] / 10));
}
const grid: UnitVector[][] = [];
for (let lat = -75; lat <= 75; lat += 15) {
  grid.push(Array.from({ length: 181 }, (_, i) => cartesian(lat, -180 + i * 2)));
}
for (let lon = -180; lon < 180; lon += 20) {
  grid.push(Array.from({ length: 91 }, (_, i) => cartesian(-90 + i * 2, lon)));
}
const countries: Record<string, number[]> = geography.countries;

function makeProjector(lat: number, lon: number) {
  const cL = Math.cos(lon * DEG), sL = Math.sin(lon * DEG);
  const cP = Math.cos(lat * DEG), sP = Math.sin(lat * DEG);
  return (v: UnitVector) => {
    const z0 = v.z * cL + v.x * sL;
    const x = v.x * cL - v.z * sL;
    const y = v.y * cP - z0 * sP;
    const z = v.y * sP + z0 * cP;
    return { x, y, z, sx: SIZE / 2 + RADIUS * x, sy: SIZE / 2 - RADIUS * y };
  };
}

export function draw(ctx: CanvasRenderingContext2D, lat: number, lon: number, mark: UnitVector | null, arrived: number) {
  const project = makeProjector(lat, lon);
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.save();
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, RADIUS, 0, Math.PI * 2);
  ctx.clip();

  for (let i = 0; i < grid.length; i += 1) {
    const line = grid[i];
    // Vary the primary latitude and longitude lines subtly.
    ctx.strokeStyle = i === 5 || i === 20 ? "rgba(243,139,95,.31)" : "rgba(223,124,86,.18)";
    ctx.lineWidth = i === 5 ? .9 : .63;
    ctx.beginPath();
    let wasVisible = false;
    for (const v of line) {
      const p = project(v);
      if (p.z < 0) { wasVisible = false; continue; }
      if (wasVisible) ctx.lineTo(p.sx, p.sy);
      else ctx.moveTo(p.sx, p.sy);
      wasVisible = true;
    }
    ctx.stroke();
  }

  const dots: { x: number; y: number; scale: number }[][] = colors.map(() => []);
  for (const v of land) {
    const p = project(v);
    if (p.z < 0.03) continue;
    const lighting = Math.max(0, Math.min(1, p.z * .52 - p.x * .34 + p.y * .38 + .17));
    dots[Math.min(colors.length - 1, Math.floor(lighting * colors.length))].push({ x: p.sx, y: p.sy, scale: .67 + p.z * .33 });
  }
  for (let i = 0; i < dots.length; i += 1) {
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    for (const { x, y, scale } of dots[i]) {
      const r = sizes[i] * scale;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, 2 * Math.PI);
    }
    ctx.fill();
  }

  const place = mark ? project(mark) : null;
  if (place && place.z > .08) {
    const alpha = .36 + arrived * .64;
    const halo = ctx.createRadialGradient(place.sx, place.sy, 2, place.sx, place.sy, 41);
    halo.addColorStop(0, `rgba(255,161,78,${alpha * .55})`);
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.fillRect(place.sx - 41, place.sy - 41, 82, 82);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#ffbd86";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(place.sx, place.sy, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fff1ce";
    ctx.beginPath();
    ctx.arc(place.sx, place.sy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function countryFromPayload(payload: unknown): Region | null {
  if (!payload || typeof payload !== "object") return null;
  const { countryCode, countryName } = payload as { countryCode?: unknown; countryName?: unknown };
  if (typeof countryCode !== "string" || !/^[A-Z]{2}$/.test(countryCode) || typeof countryName !== "string" || !countryName || countryName.length > 100) return null;
  const point = countries[countryCode];
  return {
    countryName,
    position: point ? { lat: point[0] / 10, lon: point[1] / 10 } : null,
  };
}
