"use client";

import * as React from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

// Normalized icosahedron vertices
const RAW_VERTICES: Point3D[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const EDGES: [number, number][] = [
  [0, 1], [0, 5], [0, 7], [0, 10], [0, 11],
  [1, 5], [1, 7], [1, 8], [1, 9],
  [2, 3], [2, 4], [2, 6], [2, 10], [2, 11],
  [3, 4], [3, 6], [3, 8], [3, 9],
  [4, 5], [4, 9], [4, 11],
  [5, 9], [5, 11],
  [6, 7], [6, 8], [6, 10],
  [7, 8], [7, 10],
  [8, 9], [10, 11],
];

// Inner octahedron for layered 3D depth
const INNER_VERTICES: Point3D[] = [
  { x: 0.55, y: 0, z: 0 },
  { x: -0.55, y: 0, z: 0 },
  { x: 0, y: 0.55, z: 0 },
  { x: 0, y: -0.55, z: 0 },
  { x: 0, y: 0, z: 0.55 },
  { x: 0, y: 0, z: -0.55 },
];

const INNER_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [2, 5], [3, 4], [3, 5],
];

function rotatePoint(p: Point3D, ax: number, ay: number): Point3D {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function EngineeringVisual() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const pointerTarget = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let angleX = 0.35;
    let angleY = 0.4;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.34;
      const fov = 3.2;

      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains("dark");
      const goldRgb = isDark ? "230, 184, 76" : "180, 128, 22";
      const softRgb = isDark ? "250, 225, 150" : "120, 82, 12";

      // Subtle ambient radial core
      const radial = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.35);
      radial.addColorStop(0, `rgba(${goldRgb}, ${isDark ? 0.18 : 0.12})`);
      radial.addColorStop(0.6, `rgba(${goldRgb}, 0.04)`);
      radial.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = radial;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.35, 0, Math.PI * 2);
      ctx.fill();

      if (!prefersReduced) {
        angleY += 0.0045 + pointerTarget.current.x * 0.008;
        angleX += 0.002 + pointerTarget.current.y * 0.006;
      }

      const project = (p: Point3D) => {
        const zFactor = fov / (fov - p.z);
        return {
          x: cx + p.x * scale * zFactor,
          y: cy + p.y * scale * zFactor,
          z: p.z,
          scale: zFactor,
        };
      };

      // Inner octahedron (counter-rotating)
      const innerProjected = INNER_VERTICES.map((v) =>
        project(rotatePoint(v, -angleX * 1.2, -angleY * 1.4))
      );

      for (const [i, j] of INNER_EDGES) {
        const a = innerProjected[i];
        const b = innerProjected[j];
        const alpha = 0.2 + ((a.z + b.z) * 0.5 + 0.6) * 0.18;
        ctx.strokeStyle = `rgba(${softRgb}, ${Math.max(0.12, alpha)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Outer icosahedron
      const outerProjected = RAW_VERTICES.map((v) =>
        project(rotatePoint(v, angleX, angleY))
      );

      for (const [i, j] of EDGES) {
        const a = outerProjected[i];
        const b = outerProjected[j];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.14, Math.min(0.88, 0.45 + depth * 0.42));
        ctx.strokeStyle = `rgba(${goldRgb}, ${alpha})`;
        ctx.lineWidth = depth > 0.2 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Glowing 3D vertices
      for (const p of outerProjected) {
        const alpha = Math.max(0.25, Math.min(1, 0.55 + p.z * 0.45));
        const radius = Math.max(2, p.scale * 2.6);
        ctx.fillStyle = `rgba(${softRgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerTarget.current = { x: nx, y: ny };
    setTilt({ x: -ny * 10, y: nx * 10 });
  };

  const handleMouseLeave = () => {
    pointerTarget.current = { x: 0, y: 0 };
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1100px" }}
      className="relative flex h-[340px] w-full items-center justify-center sm:h-[400px]"
      aria-label="Interactive 3D architectural geometry"
    >
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="golden-glow relative flex h-full w-full items-center justify-center rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm transition-transform duration-200 ease-out"
      >
        <canvas
          ref={canvasRef}
          className="h-full w-full rounded-2xl"
        />

        {/* Minimal 3D Floating Layer Badges */}
        <div
          style={{ transform: "translateZ(28px)" }}
          className="pointer-events-none absolute left-5 top-5 rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[10px] tracking-widest text-accent backdrop-blur-md"
        >
          SYSTEM ARCHITECTURE
        </div>

        <div
          style={{ transform: "translateZ(24px)" }}
          className="pointer-events-none absolute bottom-5 right-5 flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>FULL-STACK · AI · SAAS</span>
        </div>
      </div>
    </div>
  );
}
