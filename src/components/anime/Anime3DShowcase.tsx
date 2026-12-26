"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Rocket } from "lucide-react";

export default function Anime3DShowcase() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 12,
      rotateY: px * 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-2xl mx-auto perspective-stage py-4 sm:py-6 select-none"
    >
      {/* Dynamic Energy Aura Behind 3D Stage */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-emerald-400/28 via-blue-600/24 to-red-500/22 blur-3xl anime-aura-pulse -z-10 pointer-events-none"
      />

      {/* Orbiting Holographic Ring */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -inset-3 rounded-full border border-dashed border-emerald-400/40 anime-aura-spin -z-10 pointer-events-none"
      />

      {/* Floating 3D Geometric Energy Crystals */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -12, 0], rotate: [45, 90, 45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute -top-2 right-6 w-7 h-7 rounded-md bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-[0_0_18px_rgba(16,185,129,0.7)] border border-white/60 z-20 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 10, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="hidden sm:flex absolute bottom-6 right-0 w-5 h-5 rounded-full bg-gradient-to-tr from-red-500 to-amber-400 shadow-[0_0_18px_rgba(239,68,68,0.65)] border border-white/70 z-20 pointer-events-none"
      />

      {/* Main 3D Transform Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.78, rotateY: -18, y: 30 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.18s ease-out",
        }}
        className="relative preserve-3d"
      >
        {/* 1. Primary 3D Desktop / Landing Page Showcase */}
        <div className="relative rounded-2xl sm:rounded-3xl p-[2px] bg-gradient-to-tr from-emerald-400 via-blue-500 to-red-500 shadow-[0_25px_65px_rgba(15,23,42,0.28),0_0_32px_rgba(37,99,235,0.28)]">
          <div className="relative overflow-hidden rounded-[14px] sm:rounded-[22px] bg-slate-900">
            {/* Holographic Top Bar */}
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#0b1739]/95 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <span dir="ltr" className="text-[10px] font-mono font-bold text-cyan-200/90">
                ecom-speed-pro.store
              </span>
              <span className="text-[10px] font-black text-emerald-400 flex items-center gap-1">
                <Zap className="w-3 h-3" /> 99%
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
              {/* Animated Light Sweep Sheen */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000 pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Floating 3D Phone Mockup (Popped forward in Z-depth) */}
        <motion.div
          initial={{ opacity: 0, x: -45, y: 40, scale: 0.7 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.7, delay: 0.45 },
            x: { duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.7, delay: 0.45 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.9 },
          }}
          style={{ transform: "translateZ(65px)" }}
          className="hidden sm:block absolute -bottom-7 -left-4 md:-left-6 w-[118px] md:w-[138px] rounded-[24px] p-[2.5px] bg-gradient-to-b from-emerald-400 via-blue-500 to-red-500 shadow-[0_20px_45px_rgba(2,8,28,0.45),0_0_24px_rgba(16,185,129,0.45)] z-30"
        >
          <div className="rounded-[21px] overflow-hidden bg-[#060d21] border border-white/10">
            <div className="w-10 h-1 bg-slate-600/80 rounded-full mx-auto my-1.5" />
            <div className="relative aspect-[9/16] w-full overflow-hidden">
              <Image
                src="/images/morocco_landing_showcase.jpg"
                alt="عرض صفحة هبوط متجاوبة على الهاتف"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060d21]/75 via-transparent to-transparent" />
              <div className="absolute bottom-2 inset-x-1.5 px-1.5 py-1 rounded-lg bg-emerald-500/90 text-white text-[9px] font-black text-center flex items-center justify-center gap-1 shadow-md">
                <Rocket className="w-2.5 h-2.5" />
                <span>جاهز للتحويل</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. Floating Holographic Power Badge */}
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.7 }}
          animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.5, delay: 0.6 },
            scale: { duration: 0.5, delay: 0.6 },
            y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transform: "translateZ(48px)" }}
          className="absolute -top-3 left-4 sm:left-10 px-3 py-1.5 rounded-full bg-[#0b1739]/90 backdrop-blur-md border border-emerald-400/60 shadow-[0_8px_24px_rgba(16,185,129,0.4)] text-white text-[10px] sm:text-xs font-black flex items-center gap-1.5 z-30"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>تسليم سريع 48h ⚡</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
