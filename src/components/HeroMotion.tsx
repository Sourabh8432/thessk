"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import geography from "@/src/data/hero-globe.json";

type Position = { lat: number; lon: number };
type Region = { countryName: string; position: Position | null };
type DrawControls = { replay: () => void; setPointer: (x: number, y: number) => void };
type UnitVector = { x: number; y: number; z: number };
const FOCUS: Position = { lat: 19, lon: 16 };
const SIZE = 640;
const RADIUS = 310;
const DEG = Math.PI / 180;
const colors = ["#8c4536", "#a65640", "#c47455", "#e39a71", "#f8bc91", "#ffe1ad"];
const sizes = [1.0, 1.1, 1.27, 1.38, 1.52, 1.66];

function cartesian(lat: number, lon: number): UnitVector {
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

function draw(ctx: CanvasRenderingContext2D, lat: number, lon: number, mark: UnitVector | null, arrived: number) {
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

function countryFromPayload(payload: unknown): Region | null {
  if (!payload || typeof payload !== "object") return null;
  const { countryCode, countryName } = payload as { countryCode?: unknown; countryName?: unknown };
  if (typeof countryCode !== "string" || !/^[A-Z]{2}$/.test(countryCode) || typeof countryName !== "string" || !countryName || countryName.length > 100) return null;
  const point = countries[countryCode];
  return {
    countryName,
    position: point ? { lat: point[0] / 10, lon: point[1] / 10 } : null,
  };
}

function nearestLongitude(from: number, to: number) {
  return from + ((to - from + 540) % 360) - 180;
}

export default function HeroMotion() {
  const figure = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<DrawControls | null>(null);
  const [region, setRegion] = useState<Region | null>(null);

  useEffect(() => {
    const surface = canvas.current;
    const section = figure.current;
    if (!surface || !section) return;
    const ctx = surface.getContext("2d");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 701px)");
    const abort = new AbortController();
    let raf = 0;
    let introStart = 0;
    let lat = FOCUS.lat;
    let lon = FOCUS.lon;
    let from = FOCUS;
    let goal = FOCUS;
    let pin: UnitVector | null = null;
    let pointerX = 0;
    let pointerY = 0;
    let easeX = 0;
    let easeY = 0;
    let inView = true;
    let hasRegion = false;
    let introDuration = 0;

    const canAnimate = () => !motion.matches && wide.matches;
    function requestPaint() {
      if (!raf && inView && !document.hidden && ctx) raf = window.requestAnimationFrame(paint);
    }
    function paint(time: number) {
      raf = 0;
      if (!ctx || !surface) return;
      const phase = introDuration ? Math.min(1, (time - introStart) / introDuration) : 1;
      const settled = 1 - (1 - phase) ** 3;
      lat = from.lat + (goal.lat - from.lat) * settled;
      lon = from.lon + (goal.lon - from.lon) * settled;
      easeX += (pointerX - easeX) * .13;
      easeY += (pointerY - easeY) * .13;
      draw(ctx, lat + easeY, lon + easeX, pin, settled);
      if (!surface.dataset.ready) surface.dataset.ready = "true";
      if (phase < 1 || Math.abs(pointerX - easeX) > .025 || Math.abs(pointerY - easeY) > .025) requestPaint();
    }
    function begin(target: Position, sweep: boolean) {
      const finalLon = nearestLongitude(lon, target.lon);
      from = sweep ? { lat: lat - 7, lon: lon - 46 } : { lat, lon };
      goal = { lat: target.lat, lon: finalLon };
      introStart = performance.now();
      introDuration = canAnimate() ? (sweep ? 2750 : 1900) : 0;
      if (!introDuration) from = goal;
      requestPaint();
    }
    function reactToPreference() {
      if (canAnimate()) return;
      introDuration = 0;
      from = goal;
      pointerX = 0; pointerY = 0; easeX = 0; easeY = 0;
      requestPaint();
    }

    controls.current = {
      replay: () => { if (canAnimate()) begin(goal, true); },
      setPointer: (x, y) => {
        if (!canAnimate()) return;
        pointerX = x;
        pointerY = y;
        requestPaint();
      },
    };
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) requestPaint();
      else if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
    }) : null;
    observer?.observe(section);
    motion.addEventListener("change", reactToPreference);
    wide.addEventListener("change", reactToPreference);
    document.addEventListener("visibilitychange", requestPaint);
    requestPaint();

    const neutralTimer = window.setTimeout(() => { if (!hasRegion) begin(FOCUS, true); }, 850);
    fetch("/api/visitor-region", { cache: "no-store", signal: abort.signal, credentials: "omit" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (abort.signal.aborted) return;
        const info = countryFromPayload(payload);
        if (!info) return;
        hasRegion = true;
        window.clearTimeout(neutralTimer);
        setRegion(info);
        if (info.position) {
          pin = cartesian(info.position.lat, info.position.lon);
          begin({ lat: Math.max(-66, Math.min(66, info.position.lat + 3)), lon: info.position.lon - 12 }, true);
        } else begin(FOCUS, true);
      })
      .catch(() => { /* Neutral globe still works without a region. */ });

    return () => {
      abort.abort();
      window.clearTimeout(neutralTimer);
      observer?.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
      motion.removeEventListener("change", reactToPreference);
      wide.removeEventListener("change", reactToPreference);
      document.removeEventListener("visibilitychange", requestPaint);
      controls.current = null;
    };
  }, []);

  function track(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const r = event.currentTarget.getBoundingClientRect();
    controls.current?.setPointer(((event.clientX - r.left) / r.width - .5) * 14, (.5 - (event.clientY - r.top) / r.height) * 8);
  }

  return (
    <figure ref={figure} className="th-figure th-globe" onPointerMove={track} onPointerLeave={() => controls.current?.setPointer(0, 0)} onPointerCancel={() => controls.current?.setPointer(0, 0)}>
      <div className="th-globe-field" aria-hidden="true">
        <div className="th-globe-crosshair" />
        <span className="th-globe-figure-id">THESSK ATLAS / 01</span>
        <span className="th-globe-axis-label">N</span>
        <svg className="th-globe-orbits th-globe-orbits-back" viewBox="0 0 600 600" fill="none" focusable="false">
          <g transform="rotate(-24 300 300)">
            <ellipse cx="300" cy="300" rx="289" ry="101" />
            <ellipse cx="300" cy="300" rx="282" ry="112" />
            <ellipse cx="300" cy="300" rx="268" ry="89" strokeDasharray="1 7" />
          </g>
          <circle cx="300" cy="300" r="255" strokeDasharray="2 9" />
        </svg>
        <div className="th-globe-sphere">
          <canvas className="th-globe-canvas" width={SIZE} height={SIZE} ref={canvas} />
        </div>
        <svg className="th-globe-orbits th-globe-orbits-front" viewBox="0 0 600 600" fill="none" focusable="false">
          <g transform="rotate(-24 300 300)">
            <path d="M11 300a289 101 0 0 0 578 0" className="th-orbit-front-line" />
            <path d="M18 300a282 112 0 0 0 564 0" className="th-orbit-second-line" />
            <path d="M11 300a289 101 0 0 0 578 0" pathLength="100" className="th-orbit-light" />
            <circle cx="117" cy="378" r="3.3" className="th-orbit-dot" />
          </g>
          <path d="M300 27v12m0 523v12M26 300h12m524 0h12" className="th-orbit-ticks" />
        </svg>
      </div>
      <figcaption className="th-globe-caption">
        <span className="th-globe-status" aria-live="polite">
          <span className={`th-globe-status-dot${region ? " th-globe-status-dot-active" : ""}`} aria-hidden="true" />
          <span><span className="th-globe-label">{region ? "Approximate visitor country" : "THESSK Atlas"}</span><strong>{region?.countryName ?? "Global view"}</strong></span>
        </span>
        <button className="th-globe-replay" type="button" onClick={() => controls.current?.replay()} aria-label="Replay globe rotation" title="Replay globe rotation">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M20 8a8 8 0 1 0 0 8M20 8V3m0 5h-5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </figcaption>
    </figure>
  );
}
