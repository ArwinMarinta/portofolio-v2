"use client";

import { useEffect } from "react";

export default function ScrollPixelEffect() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");

    function effectColor(x: number, y: number) {
      let el = document.elementFromPoint(x, y);

      while (el) {
        const style = getComputedStyle(el);
        const c = style.backgroundColor.match(/[\d.]+/g);

        if (c && c.length >= 3 && (c.length === 3 || +c[3] > 0.15)) {
          const [r, g, b] = c.map(Number);

          return r > g * 1.35 && r > b * 1.25
            ? "53,191,255"
            : "255,48,61";
        }

        el = el.parentElement;
      }

      return "255,48,61";
    }

    const cells = Array.from({ length: 12 }, (_, i) => {
      const el = document.createElement("i");

      el.className = "edge-pixel";
      el.setAttribute("aria-hidden", "true");

      el.style.cssText = `${i % 2 ? "right" : "left"}:${(i % 3) * 18}px;top:${12 + i * 7}%;width:${24 + (i % 3) * 12}px;height:${24 + (i % 3) * 12}px`;

      document.body.append(el);

      return el;
    });

    let timer: ReturnType<typeof setTimeout>;

    const scroll = () => {
      if (reduced.matches) return;

      cells.forEach((el, i) => {
        const r = el.getBoundingClientRect();

        const color = effectColor(
          r.x + r.width / 2,
          r.y + r.height / 2,
        );

        el.style.background = `rgb(${color})`;
        el.style.boxShadow = `0 0 8px rgb(${color})`;

        el.style.opacity = String(
          0.18 + ((i + Math.floor(scrollY / 90)) % 4) * 0.11,
        );
      });

      clearTimeout(timer);

      timer = setTimeout(
        () => cells.forEach((el) => (el.style.opacity = "0")),
        180,
      );
    };

    addEventListener("scroll", scroll, { passive: true });

    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", scroll);
      cells.forEach((el) => el.remove());
    };
  }, []);

  return null;
}