"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Zap } from "lucide-react";

const INTRO_STORAGE_KEY = "esp_anime_intro_played_v2";

export default function AnimeIntroSequence() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"warp" | "slash" | "impact" | "flash" | "done">("warp");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const runIntro = () => {
    setPhase("warp");
    setVisible(true);

    const t1 = setTimeout(() => setPhase("slash"), 520);
    const t2 = setTimeout(() => {
      setPhase("impact");
      window.dispatchEvent(
        new CustomEvent("anime:burst", {
          detail: { x: window.innerWidth / 2, y: window.innerHeight / 2, color: "#10b981" },
        })
      );
    }, 820);
    const t3 = setTimeout(() => setPhase("flash"), 1650);
    const t4 = setTimeout(() => {
      setPhase("done");
      setVisible(false);
      window.dispatchEvent(
        new CustomEvent("anime:burst", {
          detail: { x: window.innerWidth / 2, y: window.innerHeight * 0.4, color: "#38bdf8" },
        })
      );
    }, 2120);

    return [t1, t2, t3, t4];
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let timers: ReturnType<typeof setTimeout>[] = [];

    if (!sessionStorage.getItem(INTRO_STORAGE_KEY)) {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      timers = runIntro();
    }

    const handleReplay = () => {
      timers.forEach(clearTimeout);
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      timers = runIntro();
    };

    window.addEventListener("anime:replay-intro", handleReplay);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("anime:replay-intro", handleReplay);
    };
  }, []);

  // Hyper-Speed Anime Warp Tunnel Canvas inside the Intro
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const cx = w / 2;
    const cy = h / 2;

    const streaks = Array.from({ length: 90 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: Math.random() * 140,
      speed: 14 + Math.random() * 34,
      len: 40 + Math.random() * 140,
      color: ["#34d399", "#38bdf8", "#f87171", "#ffffff"][Math.floor(Math.random() * 4)],
      width: 1 + Math.random() * 2.2,
    }));

    const draw = () => {
      ctx.fillStyle = "rgba(3, 6, 18, 0.28)";
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (const s of streaks) {
        s.dist += s.speed;
        const x1 = cx + Math.cos(s.angle) * s.dist;
        const y1 = cy + Math.sin(s.angle) * s.dist;
        const x2 = cx + Math.cos(s.angle) * (s.dist + s.len);
        const y2 = cy + Math.sin(s.angle) * (s.dist + s.len);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.stroke();

        if (s.dist > Math.max(w, h) * 0.72) {
          s.dist = 10 + Math.random() * 60;
          s.angle = Math.random() * Math.PI * 2;
        }
      }
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  const handleSkip = () => {
    setPhase("done");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="anime-intro-v2"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#02050f] ${
            phase === "impact" ? "anime-shake" : ""
          }`}
          dir="rtl"
        >
          {/* Hyper-Speed Warp Tunnel Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          {/* Diagonal Plasma Energy Slash */}
          <AnimatePresence>
            {(phase === "slash" || phase === "impact") && (
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: [0, 1, 0.3] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute w-[140vw] h-[6px] sm:h-[8px] rotate-[-16deg] bg-gradient-to-r from-emerald-400 via-white to-red-500 shadow-[0_0_40px_#38bdf8,0_0_80px_#10b981] pointer-events-none z-20"
              />
            )}
          </AnimatePresence>

          {/* Expanding Shockwave Rings */}
          {phase === "impact" && (
            <>
              <motion.div
                initial={{ scale: 0.2, opacity: 1 }}
                animate={{ scale: 5.5, opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="absolute w-40 h-40 rounded-full border-4 border-emerald-400 shadow-[0_0_40px_#10b981] pointer-events-none"
              />
              <motion.div
                initial={{ scale: 0.15, opacity: 0.9 }}
                animate={{ scale: 4.5, opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
                className="absolute w-40 h-40 rounded-full border-4 border-red-500 shadow-[0_0_40px_#ef4444] pointer-events-none"
              />
            </>
          )}

          {/* Center Emblem & Blazing Title */}
          <div className="relative z-30 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ scale: 0.1, opacity: 0, rotate: -25 }}
              animate={{
                scale: phase === "impact" ? [1.22, 1] : 0.95,
                opacity: 1,
                rotate: 0,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.2 }}
              className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[30px] p-[3.5px] bg-gradient-to-tr from-emerald-400 via-cyan-300 to-red-500 shadow-[0_0_65px_rgba(16,185,129,0.8),0_0_100px_rgba(37,99,235,0.65)] mb-5"
            >
              <div className="w-full h-full rounded-[26px] bg-white flex items-center justify-center p-2.5">
                <Image
                  src="/images/ecom_brand_logo_transparent.webp"
                  alt="ECOM SPEED PRO"
                  width={112}
                  height={112}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 42, opacity: 0, scale: 0.78 }}
              animate={{ y: 0, opacity: 1, scale: phase === "impact" ? 1.08 : 1 }}
              transition={{ delay: 0.42, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              dir="ltr"
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white drop-shadow-[0_0_32px_rgba(56,189,248,0.95)]"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-white to-cyan-300">
                ECOM{" "}
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-red-400">
                SPEED PRO
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.25 }}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/60 text-xs sm:text-sm font-black text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.5)]"
            >
              <Zap className="w-4 h-4 text-emerald-300 fill-emerald-300 animate-pulse" />
              <span>جاهز للانطلاق بسرعة خارقة</span>
            </motion.div>
          </div>

          {/* White-Cyan Impact Flash */}
          <AnimatePresence>
            {phase === "flash" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.45 }}
                className="fixed inset-0 bg-gradient-to-tr from-emerald-200 via-white to-cyan-200 pointer-events-none z-50"
              />
            )}
          </AnimatePresence>

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-6 left-6 z-40 px-4 py-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 text-white text-xs font-bold backdrop-blur-md transition-all cursor-pointer"
          >
            تخطي المقدمة
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
