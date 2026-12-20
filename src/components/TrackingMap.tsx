import { useEffect, useRef } from "react";
import { reduceMotion } from "./ui";

/*
 * The hero background: a night-mode tracking map. Field vehicles drive along the roads,
 * leave light trails and send GPS pings. Hovering near one shows its unit label, like the
 * live map Matthew works on for the AED project.
 */

type Pt = { x: number; y: number };
type Road = { pts: Pt[]; cum: number[]; total: number; major: boolean };
type Car = { road: Road; d: number; dir: 1 | -1; speed: number; color: string; trail: Pt[]; unit: number };
type Ping = { x: number; y: number; t: number; color: string };

const COLORS = ["#33F0C0", "#33F0C0", "#5B8CFF", "#5B8CFF", "#FF5C7A"];
const TRAIL = 24;

/** Small seeded generator, so the map looks the same between resizes of similar size. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function makeRoad(pts: Pt[], major: boolean): Road {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { pts, cum, total: cum[cum.length - 1], major };
}

function pointAt(road: Road, d: number): Pt {
  const { pts, cum } = road;
  let i = 1;
  while (i < cum.length - 1 && cum[i] < d) i++;
  const span = cum[i] - cum[i - 1] || 1;
  const k = Math.min(1, Math.max(0, (d - cum[i - 1]) / span));
  return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k };
}

function buildRoads(w: number, h: number): Road[] {
  const rand = rng(7367);
  const roads: Road[] = [];
  const gap = Math.min(170, Math.max(110, w / 9));

  for (let y = gap * 0.55; y < h + 20; y += gap * (0.75 + rand() * 0.6)) {
    const amp = rand() * 22;
    const phase = rand() * 6;
    const pts: Pt[] = [];
    for (let x = -60; x <= w + 60; x += 40) pts.push({ x, y: y + Math.sin(x / 210 + phase) * amp });
    roads.push(makeRoad(pts, rand() < 0.3));
  }
  for (let x = gap * 0.4; x < w + 20; x += gap * (0.8 + rand() * 0.7)) {
    const amp = rand() * 20;
    const phase = rand() * 6;
    const pts: Pt[] = [];
    for (let y = -60; y <= h + 60; y += 40) pts.push({ x: x + Math.sin(y / 190 + phase) * amp, y });
    roads.push(makeRoad(pts, rand() < 0.25));
  }

  // Two sweeping highways cut across the grid.
  const curve = (a: Pt, b: Pt, c: Pt, d: Pt) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const u = 1 - t;
      pts.push({
        x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
        y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
      });
    }
    return makeRoad(pts, true);
  };
  roads.push(curve({ x: -80, y: h * 0.82 }, { x: w * 0.3, y: h * 0.35 }, { x: w * 0.62, y: h * 1.05 }, { x: w + 80, y: h * 0.28 }));
  roads.push(curve({ x: w * 0.18, y: -80 }, { x: w * 0.55, y: h * 0.3 }, { x: w * 0.2, y: h * 0.7 }, { x: w * 0.72, y: h + 80 }));
  return roads;
}

export function TrackingMap() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const base = document.createElement("canvas");
    const bctx = base.getContext("2d")!;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let roads: Road[] = [];
    let cars: Car[] = [];
    let pins: Pt[] = [];
    let pings: Ping[] = [];
    let raf = 0;
    let last = 0;
    let pingClock = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };
    const rand = rng(81488);

    const spawn = (car?: Car): Car => {
      const road = roads[Math.floor(rand() * roads.length)];
      const dir: 1 | -1 = rand() < 0.5 ? 1 : -1;
      const next: Car = car ?? { road, d: 0, dir, speed: 0, color: "", trail: [], unit: 0 };
      next.road = road;
      next.dir = dir;
      next.d = car ? (dir === 1 ? 0 : road.total) : rand() * road.total;
      next.speed = (road.major ? 55 : 32) + rand() * 38;
      next.color = COLORS[Math.floor(rand() * COLORS.length)];
      next.trail = [];
      next.unit = 1 + Math.floor(rand() * 48);
      return next;
    };

    const drawBase = () => {
      base.width = w * dpr;
      base.height = h * dpr;
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, w, h);
      for (const road of roads) {
        bctx.beginPath();
        road.pts.forEach((p, i) => (i ? bctx.lineTo(p.x, p.y) : bctx.moveTo(p.x, p.y)));
        bctx.strokeStyle = road.major ? "rgba(120, 150, 255, 0.17)" : "rgba(120, 150, 255, 0.075)";
        bctx.lineWidth = road.major ? 2.2 : 1;
        bctx.stroke();
        if (road.major) {
          bctx.setLineDash([2, 9]);
          bctx.strokeStyle = "rgba(200, 215, 255, 0.12)";
          bctx.lineWidth = 0.8;
          bctx.stroke();
          bctx.setLineDash([]);
        }
      }
      for (const p of pins) {
        bctx.fillStyle = "rgba(255, 92, 122, 0.85)";
        bctx.beginPath();
        bctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
        bctx.fill();
        bctx.strokeStyle = "rgba(255, 92, 122, 0.3)";
        bctx.lineWidth = 1;
        bctx.beginPath();
        bctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        bctx.stroke();
      }
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      roads = buildRoads(w, h);
      pins = Array.from({ length: 6 }, () => {
        const road = roads[Math.floor(rand() * roads.length)];
        return pointAt(road, road.total * (0.2 + rand() * 0.6));
      });
      const count = Math.round(Math.min(26, Math.max(10, (w * h) / 52000)));
      cars = Array.from({ length: count }, () => spawn());
      drawBase();
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(base, 0, 0, w, h);

      // The scanner glow under the pointer.
      if (mouse.x > -999) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
        g.addColorStop(0, "rgba(51, 240, 192, 0.09)");
        g.addColorStop(1, "rgba(51, 240, 192, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - 220, mouse.y - 220, 440, 440);
      }

      // Pins breathe slowly.
      const breathe = (Math.sin(now / 700) + 1) / 2;
      for (const p of pins) {
        ctx.strokeStyle = `rgba(255, 92, 122, ${0.28 * (1 - breathe)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7 + breathe * 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      let nearest: { car: Car; p: Pt; dist: number } | null = null;
      for (const car of cars) {
        car.d += car.dir * car.speed * dt;
        if (car.d < 0 || car.d > car.road.total) spawn(car);
        const p = pointAt(car.road, car.d);
        car.trail.push(p);
        if (car.trail.length > TRAIL) car.trail.shift();

        ctx.strokeStyle = car.color;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        for (let i = 1; i < car.trail.length; i++) {
          ctx.globalAlpha = (i / car.trail.length) * 0.55;
          ctx.beginPath();
          ctx.moveTo(car.trail[i - 1].x, car.trail[i - 1].y);
          ctx.lineTo(car.trail[i].x, car.trail[i].y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = car.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
        ctx.fill();

        const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dist < 130 && (!nearest || dist < nearest.dist)) nearest = { car, p, dist };
      }

      // Every so often a vehicle reports its position.
      pingClock += dt;
      if (pingClock > 0.7 && cars.length) {
        pingClock = 0;
        const car = cars[Math.floor(rand() * cars.length)];
        const p = car.trail[car.trail.length - 1];
        if (p) pings.push({ ...p, t: 0, color: car.color });
      }
      pings = pings.filter((ping) => (ping.t += dt) < 1.6);
      for (const ping of pings) {
        const k = ping.t / 1.6;
        ctx.globalAlpha = (1 - k) * 0.7;
        ctx.strokeStyle = ping.color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ping.x, ping.y, 4 + k * 34, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (nearest) drawLabel(ctx, nearest.car, nearest.p);
      if (visible && !reduceMotion) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    if (reduceMotion) {
      // One still frame with the vehicles parked mid-route.
      for (const car of cars) car.trail = [pointAt(car.road, car.d)];
      frame(0);
    } else start();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduceMotion) frame(0);
      }, 150);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !reduceMotion) start();
    });
    io.observe(canvas);
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !reduceMotion) start();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="tracking-map" aria-hidden />;
}

function drawLabel(ctx: CanvasRenderingContext2D, car: Car, p: Pt) {
  const kmh = Math.round(car.speed * 0.72);
  const text = `UNIT ${String(car.unit).padStart(2, "0")} · ${kmh} km/h · LIVE`;
  ctx.font = '500 10.5px "JetBrains Mono", ui-monospace, monospace';
  const tw = ctx.measureText(text).width;
  const bx = p.x + 18;
  const by = p.y - 34;

  ctx.strokeStyle = car.color;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(p.x + 8, p.y - 8);
  ctx.lineTo(bx, by + 11);
  ctx.stroke();

  ctx.fillStyle = "rgba(6, 9, 20, 0.88)";
  ctx.beginPath();
  ctx.roundRect(bx, by, tw + 20, 22, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#EDF1FB";
  ctx.fillText(text, bx + 10, by + 15);
}
