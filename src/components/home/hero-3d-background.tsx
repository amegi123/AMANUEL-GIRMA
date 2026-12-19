"use client";

import * as React from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface SoftwareNode {
  id: string;
  label: string;
  pos: Vec3;
  size: number;
  phase: number;
}

// 3D Software System Topology Nodes (Client -> Gateway -> Services -> AI/Data)
const SOFTWARE_NODES: SoftwareNode[] = [
  { id: "ui", label: "NEXT.JS / UI", pos: { x: -1.8, y: -0.65, z: 0.7 }, size: 0.24, phase: 0.0 },
  { id: "api", label: "API GATEWAY", pos: { x: -0.35, y: -0.45, z: -0.35 }, size: 0.28, phase: 0.9 },
  { id: "core", label: "CORE ENGINE", pos: { x: 0.85, y: -0.05, z: 0.25 }, size: 0.36, phase: 1.7 },
  { id: "ai", label: "AI / RAG", pos: { x: 1.95, y: -0.75, z: -0.45 }, size: 0.3, phase: 2.5 },
  { id: "db", label: "POSTGRES / REDIS", pos: { x: 1.45, y: 0.65, z: 0.65 }, size: 0.28, phase: 3.3 },
  { id: "cloud", label: "CLOUD / DOCKER", pos: { x: -0.85, y: 0.55, z: 0.85 }, size: 0.24, phase: 4.1 },
  { id: "auth", label: "AUTH / RBAC", pos: { x: 0.35, y: 0.68, z: -0.65 }, size: 0.22, phase: 4.9 },
];

const CONNECTIONS: [number, number][] = [
  [0, 1], // UI -> API
  [1, 2], // API -> CORE
  [2, 3], // CORE -> AI
  [2, 4], // CORE -> DB
  [1, 6], // API -> AUTH
  [6, 4], // AUTH -> DB
  [0, 5], // UI -> CLOUD
  [5, 2], // CLOUD -> CORE
  [3, 4], // AI -> DB
];

// Unit cube edges for 3D software container / microservice blocks
const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

function getCubeVertices(center: Vec3, s: number): Vec3[] {
  return [
    { x: center.x - s, y: center.y - s, z: center.z - s },
    { x: center.x + s, y: center.y - s, z: center.z - s },
    { x: center.x + s, y: center.y + s, z: center.z - s },
    { x: center.x - s, y: center.y + s, z: center.z - s },
    { x: center.x - s, y: center.y - s, z: center.z + s },
    { x: center.x + s, y: center.y - s, z: center.z + s },
    { x: center.x + s, y: center.y + s, z: center.z + s },
    { x: center.x - s, y: center.y + s, z: center.z + s },
  ];
}

// 3D Stacked Software Layer Planes (Presentation / Domain / Persistence)
const LAYER_PLANES = [-0.58, 0.05, 0.68];

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(pitch);
  const sinX = Math.sin(pitch);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function Hero3DBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const mouseTarget = React.useRef({ x: 0, y: 0 });
  const mouseCurrent = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseTarget.current = {
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      };
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w * 0.54;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.36;
      const cameraDist = 4.8;

      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        time += 0.012;
        mouseCurrent.current.x +=
          (mouseTarget.current.x - mouseCurrent.current.x) * 0.05;
        mouseCurrent.current.y +=
          (mouseTarget.current.y - mouseCurrent.current.y) * 0.05;
      }

      const isDark = document.documentElement.classList.contains("dark");
      const goldRgb = isDark ? "230, 184, 76" : "180, 128, 22";
      const brightRgb = isDark ? "252, 232, 168" : "120, 82, 14";

      const yaw =
        -0.32 + Math.sin(time * 0.4) * 0.12 + mouseCurrent.current.x * 0.28;
      const pitch =
        0.28 + Math.cos(time * 0.3) * 0.04 + mouseCurrent.current.y * 0.16;

      const project = (p: Vec3) => {
        const r = rotatePoint(p, yaw, pitch);
        const zDepth = cameraDist + r.z;
        const factor = cameraDist / Math.max(0.7, zDepth);
        return {
          x: cx + r.x * scale * factor,
          y: cy + r.y * scale * factor,
          z: r.z,
          factor,
        };
      };

      // 1. 3D Stacked Software Architecture Planes (UI / API / Data)
      for (const layerY of LAYER_PLANES) {
        const corners = [
          project({ x: -2.3, y: layerY, z: -1.3 }),
          project({ x: 2.3, y: layerY, z: -1.3 }),
          project({ x: 2.3, y: layerY, z: 1.3 }),
          project({ x: -2.3, y: layerY, z: 1.3 }),
        ];

        ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.12 : 0.09})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        ctx.lineTo(corners[1].x, corners[1].y);
        ctx.lineTo(corners[2].x, corners[2].y);
        ctx.lineTo(corners[3].x, corners[3].y);
        ctx.closePath();
        ctx.stroke();

        // Subtle inner grid lines on each software tier plane
        for (let t = 0.25; t < 1; t += 0.25) {
          const pA = project({ x: -2.3 + 4.6 * t, y: layerY, z: -1.3 });
          const pB = project({ x: -2.3 + 4.6 * t, y: layerY, z: 1.3 });
          ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.05 : 0.04})`;
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();
        }
      }

      // 2. Compute Animated Positions of 3D Software Microservice Nodes
      const animatedCenters = SOFTWARE_NODES.map((node) => {
        const bob = prefersReduced ? 0 : Math.sin(time * 1.1 + node.phase) * 0.05;
        return {
          ...node,
          worldPos: { x: node.pos.x, y: node.pos.y + bob, z: node.pos.z },
          projected: project({
            x: node.pos.x,
            y: node.pos.y + bob,
            z: node.pos.z,
          }),
        };
      });

      // 3. 3D Network Connections & Flowing Data Packets
      for (let idx = 0; idx < CONNECTIONS.length; idx++) {
        const [i, j] = CONNECTIONS[idx];
        const a = animatedCenters[i];
        const b = animatedCenters[j];

        ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.24 : 0.18})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.projected.x, a.projected.y);
        ctx.lineTo(b.projected.x, b.projected.y);
        ctx.stroke();

        // Moving 3D data packet pulse along the connection
        if (!prefersReduced) {
          const progress = (time * 0.45 + idx * 0.19) % 1;
          const packetWorld: Vec3 = {
            x: a.worldPos.x + (b.worldPos.x - a.worldPos.x) * progress,
            y: a.worldPos.y + (b.worldPos.y - a.worldPos.y) * progress,
            z: a.worldPos.z + (b.worldPos.z - a.worldPos.z) * progress,
          };
          const packetProj = project(packetWorld);
          ctx.fillStyle = `rgba(${brightRgb}, ${isDark ? 0.9 : 0.75})`;
          ctx.beginPath();
          ctx.arc(
            packetProj.x,
            packetProj.y,
            Math.max(2, packetProj.factor * 2.6),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      // 4. 3D Software Container Cubes + Labels
      ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";

      for (const node of animatedCenters) {
        const verts = getCubeVertices(node.worldPos, node.size).map(project);

        // Translucent cube face
        ctx.fillStyle = `rgba(${goldRgb}, ${isDark ? 0.06 : 0.04})`;
        ctx.beginPath();
        ctx.moveTo(verts[0].x, verts[0].y);
        ctx.lineTo(verts[1].x, verts[1].y);
        ctx.lineTo(verts[2].x, verts[2].y);
        ctx.lineTo(verts[3].x, verts[3].y);
        ctx.closePath();
        ctx.fill();

        // Wireframe container edges
        for (const [e1, e2] of CUBE_EDGES) {
          const v1 = verts[e1];
          const v2 = verts[e2];
          const alpha = Math.max(0.2, Math.min(0.75, 0.48 - node.projected.z * 0.14));
          ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? alpha : alpha * 0.75})`;
          ctx.lineWidth = node.id === "core" ? 1.5 : 1.1;
          ctx.beginPath();
          ctx.moveTo(v1.x, v1.y);
          ctx.lineTo(v2.x, v2.y);
          ctx.stroke();
        }

        // Core center dot
        ctx.fillStyle = `rgba(${brightRgb}, ${isDark ? 0.85 : 0.65})`;
        ctx.beginPath();
        ctx.arc(
          node.projected.x,
          node.projected.y,
          Math.max(2, node.projected.factor * 2.4),
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Crisp monospace software node label
        const labelAlpha = Math.max(0.25, Math.min(0.72, 0.55 - node.projected.z * 0.15));
        ctx.fillStyle = `rgba(${brightRgb}, ${labelAlpha})`;
        ctx.fillText(
          node.label,
          node.projected.x + node.size * scale * 0.65,
          node.projected.y - node.size * scale * 0.45
        );
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/45 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,hsl(var(--background)/0.65)_0%,transparent_100%)]" />
    </div>
  );
}
