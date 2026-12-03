"use client";

import { useEffect, useRef } from "react";

/* A slowly rotating 3D constellation drawn on canvas; follows the mouse a little */
export default function Starfield({ theme }: { theme: "light" | "dark" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dark = theme === "dark";
    const DOT = dark ? "186,230,253" : "29,78,216";
    const DOT2 = dark ? "56,189,248" : "14,165,233";
    const LINE = dark ? "56,189,248" : "37,99,235";
    const K = dark ? 1 : 0.7;
    const N = window.innerWidth < 768 ? 55 : 110;
    const pts = Array.from({ length: N }, () => {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const r = 0.45 + Math.random() * 0.55;
      const s = Math.sqrt(1 - u * u);
      return { x: s * Math.cos(th) * r, y: u * r, z: s * Math.sin(th) * r };
    });
    const proj = pts.map(() => ({ x: 0, y: 0, z: 0, sx: 0, sy: 0, p: 1 }));

    let w = 0, h = 0;
    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    let mx = 0, my = 0, tmx = 0, tmy = 0;
    const onMove = (e: PointerEvent) => {
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);

    let a = 0;
    let raf = 0;
    const draw = () => {
      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;
      if (!reduce) a += 0.0011;
      const ay = a + mx * 0.7;
      const ax = 0.35 + my * 0.5;
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      const R = Math.max(w, h) * 0.52;

      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y1 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const persp = 1.8 / (1.8 + z2);
        const q = proj[i];
        q.x = x1; q.y = y1; q.z = z2; q.p = persp;
        q.sx = w / 2 + x1 * R * persp;
        q.sy = h / 2 + y1 * R * persp;
      }
      ctx.lineWidth = 0.7;
      for (let i = 0; i < N; i++) {
        const A = proj[i];
        for (let j = i + 1; j < N; j++) {
          const B = proj[j];
          const dx = A.x - B.x, dy = A.y - B.y, dz = A.z - B.z;
          const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (d < 0.34) {
            const depth = (2.2 - (A.z + B.z) / 2) / 3.2;
            ctx.strokeStyle = `rgba(${LINE},${((1 - d / 0.34) * 0.24 * depth * K).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(A.sx, A.sy);
            ctx.lineTo(B.sx, B.sy);
            ctx.stroke();
          }
        }
      }
      for (let i = 0; i < N; i++) {
        const q = proj[i];
        const depth = (1.2 - q.z) / 2.2;
        ctx.fillStyle = `rgba(${i % 5 === 0 ? DOT2 : DOT},${((0.15 + depth * 0.5) * K).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(q.sx, q.sy, 1.9 * q.p, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [theme]);

  return <canvas ref={ref} className="starfield" aria-hidden />;
}
