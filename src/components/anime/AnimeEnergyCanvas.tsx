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
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

const COLORS = ["#10b981", "#2563eb", "#06b6d4", "#ef4444", "#ffffff"];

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
    const particleCount = isMobile ? 22 : 52;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.4 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.35 + Math.random() * 0.9),
      size: 1.2 + Math.random() * 2.6,
      color: COLORS[Math.floor(Math.random() * (COLORS.length - 1))],
      alpha: 0.25 + Math.random() * 0.5,
      pulse: Math.random() * Math.PI * 2,
    }));

    const waves: BurstWave[] = [];
    const bolts: LightningBolt[] = [];
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let speedLineIntensity = 0.08;
    let boltCooldown = 90;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollVelocity = Math.min(28, delta * 0.45);
      speedLineIntensity = Math.min(0.65, 0.08 + scrollVelocity / 32);
    };

    const spawnBurst = (x: number, y: number, color = "#10b981") => {
      waves.push({
        x,
        y,
        radius: 12,
        maxRadius: Math.max(width, height) * (isMobile ? 0.35 : 0.28),
        color,
        alpha: 0.85,
      });

      // Spawn 2 electric arcs radiating from burst origin
      const arcCount = isMobile ? 1 : 3;
      for (let i = 0; i < arcCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 90 + Math.random() * 140;
        bolts.push({
          points: buildBolt(x, y, x + Math.cos(angle) * len, y + Math.sin(angle) * len, 38, 7),
          color: i % 2 === 0 ? color : "#2563eb",
          alpha: 0.95,
          life: 0,
          maxLife: 16 + Math.floor(Math.random() * 10),
        });
      }
      speedLineIntensity = Math.max(speedLineIntensity, 0.48);
    };

    const handleCustomBurst = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number; color?: string }>).detail;
      spawnBurst(detail?.x ?? width / 2, detail?.y ?? height / 2, detail?.color ?? "#10b981");
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("anime:burst", handleCustomBurst);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Decay scroll speed lines smoothly
      speedLineIntensity = Math.max(0.05, speedLineIntensity * 0.94);
      scrollVelocity *= 0.9;

      // 1. Subtle Radial Anime Speed Lines on scroll / burst
      if (speedLineIntensity > 0.12) {
        const cx = width / 2;
        const cy = height / 2;
        const lineCount = isMobile ? 14 : 26;
        ctx.save();
        for (let i = 0; i < lineCount; i++) {
          const angle = (i / lineCount) * Math.PI * 2 + performance.now() * 0.00012;
          const inner = Math.min(width, height) * 0.34;
          const outer = Math.max(width, height) * 0.78;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
          ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
          const color = i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#2563eb" : "#ef4444";
          ctx.strokeStyle = color;
          ctx.globalAlpha = (speedLineIntensity - 0.1) * 0.28;
          ctx.lineWidth = i % 4 === 0 ? 2 : 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Ambient Floating Energy Particles (with depth)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.pulse += 0.04;
        p.x += p.vx * p.z;
        p.y += (p.vy - scrollVelocity * 0.06) * p.z;

        if (p.y < -16) {
          p.y = height + 16;
          p.x = Math.random() * width;
        }
        if (p.x < -16) p.x = width + 16;
        if (p.x > width + 16) p.x = -16;

        const r = p.size * p.z * (0.85 + Math.sin(p.pulse) * 0.22);
        ctx.save();
        ctx.globalAlpha = p.alpha * (0.65 + Math.sin(p.pulse) * 0.35);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = isMobile ? 6 : 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Occasional Ambient Electric Lightning Bolts at Viewport Edges
      boltCooldown -= 1;
      if (boltCooldown <= 0 && bolts.length < (isMobile ? 1 : 3)) {
        const side = Math.random() > 0.5 ? 0 : width;
        const startY = Math.random() * height * 0.7;
        const endX = side === 0 ? 80 + Math.random() * 140 : width - (80 + Math.random() * 140);
        const endY = startY + (Math.random() - 0.5) * 200;
        const boltColor = ["#10b981", "#2563eb", "#ef4444"][Math.floor(Math.random() * 3)];
        bolts.push({
          points: buildBolt(side, startY, endX, endY, 44, 7),
          color: boltColor,
          alpha: 0.7,
          life: 0,
          maxLife: 18 + Math.floor(Math.random() * 10),
        });
        boltCooldown = isMobile ? 180 : 110 + Math.floor(Math.random() * 90);
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life += 1;
        if (b.life >= b.maxLife) {
          bolts.splice(i, 1);
          continue;
        }
        const progress = b.life / b.maxLife;
        ctx.save();
        ctx.strokeStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = isMobile ? 10 : 18;
        ctx.lineWidth = (1 - progress) * 2.8 + 0.5;
        ctx.globalAlpha = b.alpha * (1 - progress);
        ctx.beginPath();
        b.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        // White electric core
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = (1 - progress) * 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Energy Shockwave Rings
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += (w.maxRadius - w.radius) * 0.14 + 3;
        w.alpha *= 0.88;
        if (w.alpha < 0.03) {
          waves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = w.color;
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 20;
        ctx.lineWidth = Math.max(1, 5 * w.alpha);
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
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
