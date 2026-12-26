"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulse: number;
}

interface BurstWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
}

interface LightningBolt {
  points: { x: number; y: number }[];
  branches: { x: number; y: number }[][];
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

const COLORS = ["#10b981", "#06b6d4", "#2563eb", "#ef4444"];

function buildBolt(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displacement: number,
  segments: number
): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [{ x: x1, y: y1 }];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const x = x1 + (x2 - x1) * t + (Math.random() - 0.5) * displacement;
    const y = y1 + (y2 - y1) * t + (Math.random() - 0.5) * displacement;
    pts.push({ x, y });
  }
  pts.push({ x: x2, y: y2 });
  return pts;
}

function createForkedBolt(x1: number, y1: number, x2: number, y2: number, color: string): LightningBolt {
  const points = buildBolt(x1, y1, x2, y2, 48, 8);
  const branches: { x: number; y: number }[][] = [];
  for (let i = 2; i < points.length - 2; i += 2) {
    if (Math.random() > 0.35) {
      const origin = points[i];
      const angle = Math.random() * Math.PI * 2;
      const len = 40 + Math.random() * 65;
      branches.push(
        buildBolt(origin.x, origin.y, origin.x + Math.cos(angle) * len, origin.y + Math.sin(angle) * len, 22, 4)
      );
    }
  }
  return {
    points,
    branches,
    color,
    alpha: 0.95,
    life: 0,
    maxLife: 18 + Math.floor(Math.random() * 10),
  };
}

export default function AnimeEnergyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobile = width < 768;
    const particleCount = isMobile ? 26 : 64;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.5 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -(0.5 + Math.random() * 1.25),
      size: 1.5 + Math.random() * 2.8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 0.35 + Math.random() * 0.55,
      pulse: Math.random() * Math.PI * 2,
    }));

    const waves: BurstWave[] = [];
    const bolts: LightningBolt[] = [];
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let speedLineIntensity = 0.08;
    let boltCooldown = 70;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollVelocity = Math.min(34, delta * 0.55);
      speedLineIntensity = Math.min(0.85, 0.08 + scrollVelocity / 28);
    };

    const spawnBurst = (x: number, y: number, color = "#10b981") => {
      waves.push({
        x,
        y,
        radius: 14,
        maxRadius: Math.max(width, height) * (isMobile ? 0.38 : 0.32),
        color,
        alpha: 0.95,
      });

      const arcCount = isMobile ? 2 : 4;
      for (let i = 0; i < arcCount; i++) {
        const angle = (i / arcCount) * Math.PI * 2 + Math.random() * 0.6;
        const len = 110 + Math.random() * 160;
        bolts.push(
          createForkedBolt(
            x,
            y,
            x + Math.cos(angle) * len,
            y + Math.sin(angle) * len,
            i % 2 === 0 ? color : "#38bdf8"
          )
        );
      }
      speedLineIntensity = Math.max(speedLineIntensity, 0.62);
    };

    const handleCustomBurst = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number; color?: string }>).detail;
      spawnBurst(detail?.x ?? width / 2, detail?.y ?? height / 2, detail?.color ?? "#10b981");
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("anime:burst", handleCustomBurst);

    const drawPolyline = (pts: { x: number; y: number }[]) => {
      ctx.beginPath();
      pts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      speedLineIntensity = Math.max(0.05, speedLineIntensity * 0.93);
      scrollVelocity *= 0.89;

      // 1. Crisp Radial Anime Speed Lines on scroll / click burst
      if (speedLineIntensity > 0.14) {
        const cx = width / 2;
        const cy = height / 2;
        const lineCount = isMobile ? 16 : 32;
        ctx.save();
        for (let i = 0; i < lineCount; i++) {
          const angle = (i / lineCount) * Math.PI * 2 + performance.now() * 0.00018;
          const inner = Math.min(width, height) * 0.3;
          const outer = Math.max(width, height) * 0.8;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
          ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
          ctx.strokeStyle = i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#38bdf8" : "#ef4444";
          ctx.globalAlpha = (speedLineIntensity - 0.1) * 0.42;
          ctx.lineWidth = i % 3 === 0 ? 2.4 : 1.3;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Vivid Rising Energy Particles
      for (const p of particles) {
        p.pulse += 0.055;
        p.x += p.vx * p.z;
        p.y += (p.vy - scrollVelocity * 0.08) * p.z;

        if (p.y < -18) {
          p.y = height + 18;
          p.x = Math.random() * width;
        }
        if (p.x < -18) p.x = width + 18;
        if (p.x > width + 18) p.x = -18;

        const r = p.size * p.z * (0.85 + Math.sin(p.pulse) * 0.25);
        ctx.save();
        ctx.globalAlpha = p.alpha * (0.7 + Math.sin(p.pulse) * 0.3);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = isMobile ? 8 : 16;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Ambient Forked Electric Lightning Bolts
      boltCooldown -= 1;
      if (boltCooldown <= 0 && bolts.length < (isMobile ? 1 : 3)) {
        const side = Math.random() > 0.5 ? 0 : width;
        const startY = Math.random() * height * 0.65;
        const endX = side === 0 ? 110 + Math.random() * 160 : width - (110 + Math.random() * 160);
        const endY = startY + (Math.random() - 0.5) * 220;
        bolts.push(
          createForkedBolt(
            side,
            startY,
            endX,
            endY,
            COLORS[Math.floor(Math.random() * COLORS.length)]
          )
        );
        boltCooldown = isMobile ? 150 : 85 + Math.floor(Math.random() * 75);
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life += 1;
        if (b.life >= b.maxLife) {
          bolts.splice(i, 1);
          continue;
        }
        const progress = b.life / b.maxLife;
        const fade = 1 - progress;

        ctx.save();
        ctx.strokeStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = isMobile ? 12 : 22;
        ctx.globalAlpha = b.alpha * fade;
        ctx.lineWidth = fade * 3.4 + 0.6;
        drawPolyline(b.points);

        // Forked secondary arcs
        ctx.lineWidth = fade * 1.8 + 0.3;
        for (const br of b.branches) {
          drawPolyline(br);
        }

        // Blazing white core
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = fade * 1.3;
        drawPolyline(b.points);
        ctx.restore();
      }

      // 4. Energy Shockwave Rings
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += (w.maxRadius - w.radius) * 0.16 + 4;
        w.alpha *= 0.87;
        if (w.alpha < 0.03) {
          waves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = w.color;
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 24;
        ctx.lineWidth = Math.max(1.5, 6 * w.alpha);
        ctx.globalAlpha = w.alpha;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("anime:burst", handleCustomBurst);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[15]"
    />
  );
}
