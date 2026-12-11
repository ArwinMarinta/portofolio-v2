"use client";
import { useEffect } from "react";
export default function CursorEffect() {
  useEffect(() => {
    const fine = matchMedia("(pointer:fine) and (hover:hover)"),
      reduced = matchMedia("(prefers-reduced-motion:reduce)");
    const canvas = document.createElement("canvas");
    canvas.id = "circuit-trail";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const context = canvas.getContext("2d");
    if (!context) {
      canvas.remove();
      return;
    }
    const ctx = context;
    type Point = { x: number; y: number; t: number; color: string };
    let w = 0,
      h = 0,
      points: Point[] = [],
      sparks: (Point & { size: number })[] = [],
      last: Point | null = null,
      raf = 0;
    function effectColor(x: number, y: number) {
      let el = document.elementFromPoint(x, y);
      while (el) {
        const style = getComputedStyle(el);
        const c = style.backgroundColor.match(/[\d.]+/g);
        if (c && c.length >= 3 && (c.length === 3 || +c[3] > 0.15)) {
          const [r, g, b] = c.map(Number);
          return r > g * 1.35 && r > b * 1.25 ? "53,191,255" : "255,48,61";
        }
        el = el.parentElement;
      }
      return "255,48,61";
    }
    function resize() {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      points = [];
      sparks = [];
      last = null;
    }
    resize();
    addEventListener("resize", resize, { passive: true });
    function draw(t: number) {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      points = points.filter((p) => t - p.t < 520);
      sparks = sparks.filter((p) => t - p.t < 780);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
          b = points[i];
        if (b.t - a.t > 100) continue;
        const alpha = Math.max(0, 1 - (t - a.t) / 520);
        ctx.strokeStyle = `rgba(${b.color},${alpha * 0.95})`;
        ctx.lineWidth = 2.4;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.shadowColor = `rgb(${b.color})`;
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        const dx = b.x - a.x,
          dy = b.y - a.y;
        const d = Math.min(Math.abs(dx), Math.abs(dy));
        const cx = a.x + Math.sign(dx) * d,
          cy = a.y + Math.sign(dy) * d;
        ctx.arcTo(cx, cy, b.x, b.y, Math.min(10, d / 2));
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (const p of sparks) {
        const k = Math.max(0, 1 - (t - p.t) / 780);
        ctx.fillStyle = `rgba(${p.color},${k * 0.9})`;
        ctx.shadowColor = `rgb(${p.color})`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.roundRect(
          p.x - p.size / 2,
          p.y - p.size / 2,
          p.size,
          p.size,
          Math.min(3, p.size / 4),
        );
        ctx.fill();
      }
      if (points.length || sparks.length) raf = requestAnimationFrame(draw);
      else last = null;
    }
    const move = (e: PointerEvent) => {
      if (!fine.matches || reduced.matches || e.pointerType !== "mouse") return;
      const t = performance.now(),
        x = e.clientX,
        y = e.clientY;
      if (last && Math.hypot(x - last.x, y - last.y) < 9) return;
      if (last && t - last.t > 100) points = [];
      const p = { x, y, t, color: effectColor(x, y) };
      points.push(p);
      if (points.length > 40) points.shift();
      if (points.length % 2 === 0) {
        sparks.push({
          x: x + (Math.random() - 0.5) * 48,
          y: y + (Math.random() - 0.5) * 48,
          t,
          size: Math.random() < 0.3 ? 16 : 8 + Math.random() * 5,
          color: p.color,
        });
        if (sparks.length > 30) sparks.shift();
      }
      last = p;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    addEventListener("pointermove", move, { passive: true });
    function clear() {
      cancelAnimationFrame(raf);
      raf = 0;
      points = [];
      sparks = [];
      last = null;
      ctx.clearRect(0, 0, w, h);
    }
    addEventListener("blur", clear);
    reduced.addEventListener("change", clear);
    fine.addEventListener("change", clear);
    return () => {
      clear();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("blur", clear);
      reduced.removeEventListener("change", clear);
      fine.removeEventListener("change", clear);
      canvas.remove();
    };
  }, []);
  return null;
}
