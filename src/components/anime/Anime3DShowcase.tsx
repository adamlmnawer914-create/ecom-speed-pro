"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Rocket, TrendingUp } from "lucide-react";

export default function Anime3DShowcase() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  // Rest at a confident 3D showcase angle so depth is unmistakable even before hover
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: 9 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 16,
      rotateY: px * 20,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 4, rotateY: 9 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[640px] mx-auto perspective-stage py-8 sm:py-10 select-none"
    >
      {/* ── Multi-layered Blazing Ki Aura Flames Behind Showcase ────── */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-gradient-to-tr from-emerald-500/45 via-blue-600/40 to-red-500/35 blur-3xl anime-aura-pulse -z-10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-gradient-to-t from-cyan-400/35 via-emerald-400/20 to-transparent blur-2xl -z-10 pointer-events-none"
      />

      {/* ── Dual Orbiting Energy Gyro Rings ──────────────────────────── */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -inset-4 rounded-full border-2 border-cyan-400/35 border-t-emerald-400 border-r-transparent anime-aura-spin -z-10 pointer-events-none shadow-[0_0_25px_rgba(34,211,238,0.25)]"
      />
      <div
        aria-hidden="true"
        style={{ animationDirection: "reverse", animationDuration: "12s" }}
        className="hidden sm:block absolute inset-2 rounded-full border border-dashed border-red-400/45 border-b-emerald-300/70 anime-aura-spin -z-10 pointer-events-none"
      />

      {/* ── Crackling SVG Energy Arcs Framing the 3D Stage ──────────── */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="hidden sm:block absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] pointer-events-none z-20 opacity-85"
      >
        <motion.path
          d="M 40 240 L 82 180 L 66 150 L 128 96 L 116 62"
          fill="none"
          stroke="#34d399"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 0.4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.4 }}
          style={{ filter: "drop-shadow(0 0 8px #10b981)" }}
        />
        <motion.path
          d="M 556 120 L 516 184 L 538 206 L 486 274 L 502 316"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 0.4, 0] }}
          transition={{ duration: 2.0, repeat: Infinity, repeatDelay: 1.9, delay: 0.7 }}
          style={{ filter: "drop-shadow(0 0 8px #38bdf8)" }}
        />
        <motion.path
          d="M 190 22 L 260 44 L 278 24 L 352 46"
          fill="none"
          stroke="#f87171"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.95, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5, delay: 1.1 }}
          style={{ filter: "drop-shadow(0 0 8px #ef4444)" }}
        />
      </svg>

      {/* ── Main 3D Perspective Stage ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72, rotateY: -22, y: 36 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.16s ease-out",
        }}
        className="relative preserve-3d"
      >
        {/* 1. Primary 3D Laptop / Landing Page Frame */}
        <div className="relative rounded-2xl sm:rounded-3xl p-[2.5px] bg-gradient-to-tr from-emerald-400 via-cyan-400 to-red-500 shadow-[0_30px_80px_rgba(0,0,0,0.65),0_0_45px_rgba(16,185,129,0.35),0_0_70px_rgba(37,99,235,0.3)]">
          <div className="relative overflow-hidden rounded-[14px] sm:rounded-[22px] bg-[#040919]">
            {/* Holographic Chrome Header */}
            <div className="flex items-center justify-between px-3.5 py-2 bg-[#060f28] border-b border-cyan-400/20">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              </div>
              <span dir="ltr" className="text-[10px] sm:text-[11px] font-mono font-bold text-cyan-200 tracking-wide">
                https://ecom-speed-pro.store
              </span>
              <span className="text-[10px] font-black text-emerald-300 flex items-center gap-1">
                <Zap className="w-3 h-3 fill-emerald-400 text-emerald-400" /> LIVE
              </span>
            </div>

            <div className="relative">
              <Image
                src="/images/hero_showcase_luxury.webp"
                alt="متجر إلكتروني احترافي متكامل Ecom Speed Pro"
                width={1024}
                height={683}
                priority
                className="w-full h-auto object-cover block"
              />
              {/* Specular Diagonal Reflection Sweep */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-120%" }}
                animate={{ x: "180%" }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3.6, ease: "easeInOut" }}
                className="absolute inset-0 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Floating 3D Phone Mockup (Dramatic Z-Depth Pop) */}
        <motion.div
          initial={{ opacity: 0, x: -50, y: 45, scale: 0.7 }}
          animate={{ opacity: 1, x: 0, y: [0, -10, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.7, delay: 0.42 },
            x: { duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.7, delay: 0.42 },
            y: { duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
          }}
          style={{ transform: "translateZ(82px) rotateY(10deg)" }}
          className="hidden sm:block absolute -bottom-10 -left-5 md:-left-8 w-[124px] md:w-[146px] rounded-[26px] p-[3px] bg-gradient-to-b from-emerald-400 via-cyan-400 to-red-500 shadow-[0_28px_60px_rgba(0,0,0,0.7),0_0_32px_rgba(16,185,129,0.55)] z-30"
        >
          <div className="rounded-[23px] overflow-hidden bg-[#040a1d] border border-white/15">
            <div className="w-11 h-1.5 bg-slate-700 rounded-full mx-auto my-1.5" />
            <div className="relative aspect-[9/16] w-full overflow-hidden">
              <Image
                src="/images/morocco_landing_showcase.jpg"
                alt="عرض صفحة هبوط متجاوبة على الهاتف"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/85 via-transparent to-transparent" />
              <div className="absolute bottom-2 inset-x-1.5 px-2 py-1 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-[9px] font-black text-center flex items-center justify-center gap-1 shadow-lg">
                <Rocket className="w-2.5 h-2.5" />
                <span>جاهز للتحويل</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. Holographic 3D Telemetry Card — Conversion Power */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.7 }}
          animate={{ opacity: 1, x: 0, y: [0, 7, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.55, delay: 0.52 },
            x: { duration: 0.6, delay: 0.52 },
            scale: { duration: 0.55, delay: 0.52 },
            y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transform: "translateZ(70px)" }}
          className="hidden sm:flex absolute -bottom-5 right-4 md:right-8 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#050f29]/90 backdrop-blur-xl border border-cyan-400/50 shadow-[0_14px_35px_rgba(0,0,0,0.6),0_0_24px_rgba(34,211,238,0.35)] z-30"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-[#031024] shadow-[0_0_16px_rgba(16,185,129,0.6)]">
            <TrendingUp className="w-4 h-4 stroke-[2.8]" />
          </div>
          <div className="text-right leading-tight">
            <span dir="ltr" className="text-sm font-black text-emerald-300 block">+340%</span>
            <span className="text-[10px] font-bold text-slate-300">سرعة التحويل</span>
          </div>
        </motion.div>

        {/* 4. Top Floating Speed Power Pill */}
        <motion.div
          initial={{ opacity: 0, y: -28, scale: 0.7 }}
          animate={{ opacity: 1, y: [0, -7, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.5, delay: 0.58 },
            scale: { duration: 0.5, delay: 0.58 },
            y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transform: "translateZ(56px)" }}
          className="absolute -top-4 left-4 sm:left-10 px-3.5 py-1.5 rounded-full bg-[#061230]/95 backdrop-blur-xl border border-emerald-400/70 shadow-[0_10px_28px_rgba(0,0,0,0.55),0_0_24px_rgba(16,185,129,0.5)] text-white text-[10px] sm:text-xs font-black flex items-center gap-1.5 z-30"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>تسليم قياسي 48h ⚡</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
