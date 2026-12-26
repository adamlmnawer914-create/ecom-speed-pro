"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Zap } from "lucide-react";

const INTRO_STORAGE_KEY = "esp_anime_intro_played_v1";

export default function AnimeIntroSequence() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"charge" | "impact" | "flash" | "done">("charge");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const alreadyPlayed = sessionStorage.getItem(INTRO_STORAGE_KEY);
    if (alreadyPlayed) return;

    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    setVisible(true);

    const t1 = setTimeout(() => {
      setPhase("impact");
      window.dispatchEvent(
        new CustomEvent("anime:burst", {
          detail: { x: window.innerWidth / 2, y: window.innerHeight / 2, color: "#10b981" },
        })
      );
    }, 650);

    const t2 = setTimeout(() => {
      setPhase("flash");
    }, 1550);

    const t3 = setTimeout(() => {
      setPhase("done");
      setVisible(false);
      window.dispatchEvent(
        new CustomEvent("anime:burst", {
          detail: { x: window.innerWidth / 2, y: window.innerHeight * 0.35, color: "#2563eb" },
        })
      );
    }, 2050);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleSkip = () => {
    setPhase("done");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="anime-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#040814] ${
            phase === "impact" ? "anime-shake" : ""
          }`}
          dir="rtl"
        >
          {/* Radial Speed Lines Layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 pointer-events-none"
            style={{
              background:
                "repeating-conic-gradient(from 0deg at 50% 50%, rgba(16,185,129,0.22) 0deg 2deg, transparent 2deg 14deg, rgba(37,99,235,0.24) 14deg 16deg, transparent 16deg 28deg, rgba(239,68,68,0.18) 28deg 29.5deg, transparent 29.5deg 42deg)",
            }}
          />

          {/* Horizontal Speed Streams */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            {[15, 32, 48, 66, 82].map((top, i) => (
              <span
                key={i}
                className="anime-speed-line-bar"
                style={{
                  top: `${top}%`,
                  width: `${140 + i * 35}px`,
                  animationDelay: `${i * 0.14}s`,
                  background:
                    i % 3 === 0
                      ? "linear-gradient(90deg, transparent, #10b981, #ffffff, transparent)"
                      : i % 3 === 1
                      ? "linear-gradient(90deg, transparent, #2563eb, #ffffff, transparent)"
                      : "linear-gradient(90deg, transparent, #ef4444, #ffffff, transparent)",
                }}
              />
            ))}
          </div>

          {/* Pulsing Energy Core Aura */}
          <div className="relative flex flex-col items-center justify-center z-10 px-6 text-center">
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{
                scale: phase === "impact" ? [1, 1.35, 1.1] : 1,
                opacity: phase === "flash" ? 0 : 0.95,
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-emerald-500/40 via-blue-600/35 to-red-500/35 blur-3xl anime-aura-pulse pointer-events-none"
            />

            {/* Rotating Energy Rings */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: phase === "impact" ? 1.15 : 0.95, opacity: 1, rotate: 360 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border-2 border-dashed border-emerald-400/60 pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: phase === "impact" ? 1.28 : 1.08, opacity: 1, rotate: -360 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-blue-400/50 border-t-red-500/80 border-b-emerald-400/80 pointer-events-none"
            />

            {/* Center SVG Lightning Cross */}
            <motion.svg
              viewBox="0 0 240 240"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: phase === "impact" ? 0.95 : 0.45, scale: phase === "impact" ? 1.15 : 0.9 }}
              transition={{ duration: 0.25 }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 pointer-events-none"
            >
              <path
                d="M120 10 L108 74 L134 86 L104 150 L126 160 L114 230"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M20 120 L78 106 L94 132 L152 104 L168 128 L220 116"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.65"
              />
            </motion.svg>

            {/* Logo Emblem */}
            <motion.div
              initial={{ scale: 2.2, opacity: 0, rotate: -12 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl p-[3px] bg-gradient-to-tr from-emerald-400 via-blue-500 to-red-500 shadow-[0_0_50px_rgba(16,185,129,0.65),0_0_80px_rgba(37,99,235,0.5)] mb-5"
            >
              <div className="w-full h-full rounded-[21px] bg-white flex items-center justify-center p-2">
                <Image
                  src="/images/ecom_brand_logo_transparent.webp"
                  alt="ECOM SPEED PRO"
                  width={96}
                  height={96}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            {/* Brand Title with Impact Entrance */}
            <motion.div
              initial={{ y: 36, opacity: 0, scale: 0.85 }}
              animate={{ y: 0, opacity: 1, scale: phase === "impact" ? 1.06 : 1 }}
              transition={{ delay: 0.25, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              dir="ltr"
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_0_24px_rgba(37,99,235,0.85)]"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-white to-blue-300">
                ECOM{" "}
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400">
                SPEED PRO
              </span>
            </motion.div>

            {/* Power-Up Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.3 }}
              className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-emerald-400/40 text-xs sm:text-sm font-black text-emerald-200"
            >
              <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>جاهز لإطلاق متجرك بسرعة خارقة</span>
            </motion.div>
          </div>

          {/* White Flash Reveal Layer */}
          <AnimatePresence>
            {phase === "flash" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.95, 0] }}
                transition={{ duration: 0.45 }}
                className="fixed inset-0 bg-gradient-to-tr from-emerald-100 via-white to-blue-100 pointer-events-none z-50"
              />
            )}
          </AnimatePresence>

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-6 left-6 z-20 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white/90 text-xs font-bold backdrop-blur-md transition-all cursor-pointer"
          >
            تخطي المقدمة
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
