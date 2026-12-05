"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import type { Position, Region, UnitVector } from "@/src/lib/atlas";

type DrawControls = { replay: () => void; setPointer: (x: number, y: number) => void };
const FOCUS: Position = { lat: 19, lon: 16 };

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
    let ctx: CanvasRenderingContext2D | null = null;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 701px)");
    const abort = new AbortController();
    const canObserve = typeof IntersectionObserver === "function";
    let startFrame = 0;
    let idleStart = 0;
    let atlas: typeof import("@/src/lib/atlas") | undefined;
    let started = false;
    let neutralTimer = 0;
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
    let inView = !canObserve;
    let introDuration = 0;

    const canAnimate = () => !motion.matches && wide.matches;
    function requestPaint() {
      if (!raf && inView && !document.hidden && ctx && atlas) raf = window.requestAnimationFrame(paint);
    }
    function paint(time: number) {
      raf = 0;
      if (!ctx || !surface || !atlas) return;
      const phase = introDuration ? Math.min(1, (time - introStart) / introDuration) : 1;
      const settled = 1 - (1 - phase) ** 3;
      lat = from.lat + (goal.lat - from.lat) * settled;
      lon = from.lon + (goal.lon - from.lon) * settled;
      easeX += (pointerX - easeX) * .13;
      easeY += (pointerY - easeY) * .13;
      atlas.draw(ctx, lat + easeY, lon + easeX, pin, settled);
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
    async function startAtlas() {
      if (started || !inView || !surface) return;
      started = true;
      try {
        const renderer = await import("@/src/lib/atlas");
        if (abort.signal.aborted) return;
        surface.width = renderer.SIZE;
        surface.height = renderer.SIZE;
        ctx = surface.getContext("2d");
        atlas = renderer;
        if (canAnimate()) neutralTimer = window.setTimeout(() => begin(FOCUS, true), 850);

        const response = await fetch("/api/visitor-region", { cache: "no-store", signal: abort.signal, credentials: "omit" });
        const info = renderer.countryFromPayload(response.ok ? await response.json() : null);
        if (!info || abort.signal.aborted) return;
        window.clearTimeout(neutralTimer);
        setRegion(info);
        if (info.position) {
          pin = renderer.cartesian(info.position.lat, info.position.lon);
          begin({ lat: Math.max(-66, Math.min(66, info.position.lat + 3)), lon: info.position.lon - 12 }, true);
        } else if (canAnimate()) begin(FOCUS, true);
      } catch {
        // The static atlas stays visible if its renderer or country lookup fails.
      }
    }

    function scheduleAtlas() {
      if (started || !inView || startFrame || idleStart || document.readyState !== "complete") return;
      // Let the server-rendered artwork paint before starting optional canvas work.
      startFrame = window.requestAnimationFrame(() => {
        startFrame = 0;
        idleStart = window.setTimeout(() => {
          idleStart = 0;
          void startAtlas();
        }, 0);
      });
    }

    const observer = canObserve ? new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        scheduleAtlas();
        requestPaint();
      } else if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
    }) : null;
    observer?.observe(surface);
    window.addEventListener("load", scheduleAtlas);
    scheduleAtlas();
    motion.addEventListener("change", reactToPreference);
    wide.addEventListener("change", reactToPreference);
    document.addEventListener("visibilitychange", requestPaint);

    return () => {
      abort.abort();
      window.clearTimeout(neutralTimer);
      window.clearTimeout(idleStart);
      observer?.disconnect();
      if (startFrame) window.cancelAnimationFrame(startFrame);
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("load", scheduleAtlas);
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
      <link rel="preload" as="image" href="/thessk-atlas-mobile.avif" media="(max-width: 700px)" type="image/avif" fetchPriority="high" />
      <link rel="preload" as="image" href="/thessk-atlas-fallback.svg" media="(width > 700px)" fetchPriority="high" />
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
          <picture>
            <source media="(max-width: 700px)" type="image/avif" srcSet="/thessk-atlas-mobile.avif" />
            <img className="th-globe-fallback" src="/thessk-atlas-fallback.svg" width={640} height={640} alt="" fetchPriority="high" />
          </picture>
          <canvas className="th-globe-canvas" ref={canvas} />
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
