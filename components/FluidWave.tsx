"use client";

import { useEffect, useRef } from "react";

type Layer = {
  y: number; // baseline as fraction of height
  amp: number;
  len: number;
  speed: number;
  phase: number;
  top: string;
  bottom: string;
  line?: string;
};

const LAYERS: Layer[] = [
  { y: 0.42, amp: 34, len: 0.0036, speed: 0.22, phase: 0.0, top: "#1f3336", bottom: "#161a1a", line: "rgba(217,164,65,0.55)" },
  { y: 0.56, amp: 40, len: 0.0030, speed: 0.30, phase: 1.7, top: "#182628", bottom: "#121414" },
  { y: 0.70, amp: 46, len: 0.0026, speed: 0.38, phase: 3.1, top: "#131c1d", bottom: "#0e0f0f" },
  { y: 0.84, amp: 52, len: 0.0022, speed: 0.46, phase: 4.6, top: "#0f1415", bottom: "#0b0c0c" },
];

export default function FluidWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let mx = 0.5;
    let target = 0.5;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      target = e.clientX / window.innerWidth;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mx += (target - mx) * 0.04; // smooth follow
      const pull = (mx - 0.5) * 2; // -1 .. 1

      LAYERS.forEach((L, i) => {
        const base = h * L.y;
        const grad = ctx.createLinearGradient(0, base - L.amp, 0, h);
        grad.addColorStop(0, L.top);
        grad.addColorStop(1, L.bottom);

        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w + 8; x += 8) {
          const a = Math.sin(x * L.len + t * L.speed + L.phase);
          const b = Math.sin(x * L.len * 2.3 - t * L.speed * 1.4 + L.phase * 0.6) * 0.45;
          const c = Math.sin(x * L.len * 0.6 + t * L.speed * 0.7 + pull * 1.6 + i) * 0.6;
          const y = base + (a + b + c) * L.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        if (L.line) {
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = L.line;
          ctx.stroke();
        }
      });

      t += 0.016; // gentle, frame-based time
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduce) {
      t = 2;
      draw(); // single still frame
    } else {
      window.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[62%] w-full"
    />
  );
}