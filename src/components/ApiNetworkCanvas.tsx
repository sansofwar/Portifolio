"use client";

import { useEffect, useRef, useState } from "react";

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  kind: "get" | "post" | "core";
}

interface DataPacket {
  from: number;
  to: number;
  progress: number;
  speed: number;
  kind: "get" | "post";
}

export default function ApiNetworkCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    syncTheme();

    const mutationObserver = new MutationObserver(syncTheme);
    mutationObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => mutationObserver.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = false;
    let width = 0;
    let height = 0;
    let nodes: NetworkNode[] = [];
    let edges: Array<[number, number]> = [];
    let packets: DataPacket[] = [];
    const pointer = { x: -1000, y: -1000 };

    const buildNetwork = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = width < 640 ? 16 : width < 1024 ? 24 : 34;
      const maxDist = width < 640 ? 145 : 195;

      nodes = Array.from({ length: nodeCount }, (_, idx) => {
        const seedA = Math.sin(idx * 12.9898) * 43758.5453;
        const seedB = Math.sin(idx * 78.233) * 43758.5453;
        const rx = seedA - Math.floor(seedA);
        const ry = seedB - Math.floor(seedB);

        return {
          x: 24 + rx * Math.max(40, width - 48),
          y: 24 + ry * Math.max(40, height - 48),
          vx: (idx % 2 === 0 ? 1 : -1) * (0.07 + (idx % 5) * 0.02),
          vy: (idx % 3 === 0 ? 1 : -1) * (0.06 + (idx % 4) * 0.02),
          radius: idx % 6 === 0 ? 2.6 : 1.8,
          kind: idx % 5 === 0 ? "post" : idx % 3 === 0 ? "get" : "core",
        };
      });

      edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (dist < maxDist) {
            edges.push([i, j]);
          }
        }
      }

      const packetCount = Math.min(10, Math.max(4, Math.floor(edges.length / 4)));
      packets = Array.from({ length: packetCount }, (_, idx) => {
        const edge = edges[(idx * 3) % Math.max(1, edges.length)] ?? [0, 1];
        return {
          from: edge[0],
          to: edge[1],
          progress: (idx * 0.19) % 1,
          speed: 0.004 + (idx % 4) * 0.0012,
          kind: idx % 3 === 0 ? "post" : "get",
        };
      });
    };

    const draw = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      const isLight = theme === "light";
      const lineRgb = isLight ? "15, 23, 42" : "148, 163, 184";
      const getRgb = isLight ? "5, 150, 105" : "16, 185, 129";
      const postRgb = isLight ? "79, 70, 229" : "99, 102, 241";
      const maxDist = width < 640 ? 150 : 200;

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 16 || node.x > width - 16) node.vx *= -1;
        if (node.y < 16 || node.y > height - 16) node.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isLight ? 0.12 : 0.15);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pointerDist = Math.hypot(pointer.x - a.x, pointer.y - a.y);
        if (pointerDist < 160) {
          const factor = 1 - pointerDist / 160;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${getRgb}, ${(factor * 0.24).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      for (const packet of packets) {
        const a = nodes[packet.from];
        const b = nodes[packet.to];
        if (!a || !b) continue;

        packet.progress += packet.speed;
        if (packet.progress >= 1) {
          packet.progress = 0;
          if (edges.length > 0) {
            const nextEdge = edges[Math.floor(Math.random() * edges.length)] ?? [0, 1];
            packet.from = nextEdge[0];
            packet.to = nextEdge[1];
          }
          continue;
        }

        const px = a.x + (b.x - a.x) * packet.progress;
        const py = a.y + (b.y - a.y) * packet.progress;
        const rgb = packet.kind === "post" ? postRgb : getRgb;

        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.14)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.88)`;
        ctx.fill();
      }

      for (const node of nodes) {
        const rgb = node.kind === "post" ? postRgb : node.kind === "get" ? getRgb : lineRgb;
        const alpha = node.kind === "core" ? 0.3 : 0.6;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    buildNetwork();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => buildNetwork();
    const handleMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const handleLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };
    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      } else if (isVisible) {
        startLoop();
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="static-dot-grid pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            theme === "light"
              ? "radial-gradient(ellipse 75% 65% at 50% 0%, rgba(5, 150, 105, 0.07), transparent 72%)"
              : "radial-gradient(ellipse 75% 65% at 50% 0%, rgba(16, 185, 129, 0.13), transparent 72%)",
        }}
      />
    </div>
  );
}
