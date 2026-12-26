"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart, ChevronLeft, Zap, Play } from "lucide-react";
import Anime3DShowcase from "@/components/anime/Anime3DShowcase";
import { triggerAnimeBurst } from "@/components/anime/AnimeCard3D";

interface HeroSectionProps {
  onOpenOrderModal: (plan?: string, price?: string) => void;
  onOpenPackageSelect?: () => void;
}

export default function HeroSection({ onOpenPackageSelect }: HeroSectionProps) {
  const scrollToServices = (e?: React.MouseEvent) => {
    if (e) triggerAnimeBurst(e, "#06b6d4");
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (typeof window !== "undefined" && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const handleOrderClick = (e: React.MouseEvent) => {
    triggerAnimeBurst(e, "#10b981");
    if (onOpenPackageSelect) {
      onOpenPackageSelect();
    } else {
      scrollToServices();
    }
  };

  const handleReplayIntro = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("esp_anime_intro_played_v2");
      window.dispatchEvent(new CustomEvent("anime:replay-intro"));
    }
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-6 pb-14 md:pt-8 md:pb-20 z-10 bg-[#030712] text-white"
    >
      {/* ── Layer 1: Deep Cosmic Radial Atmosphere ───────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 25% 50%, rgba(16,185,129,0.22) 0%, transparent 65%), radial-gradient(ellipse 70% 60% at 78% 42%, rgba(37,99,235,0.28) 0%, transparent 68%), radial-gradient(ellipse 45% 40% at 50% 95%, rgba(239,68,68,0.22) 0%, transparent 70%), linear-gradient(180deg, #02050f 0%, #050d24 55%, #071433 100%)",
        }}
      />

      {/* ── Layer 2: Anime Radial Action Speed Lines ─────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14] pointer-events-none mix-blend-screen"
        style={{
          background:
            "repeating-conic-gradient(from 0deg at 28% 52%, rgba(56,189,248,0.85) 0deg 0.8deg, transparent 0.8deg 9deg, rgba(16,185,129,0.75) 9deg 9.7deg, transparent 9.7deg 18deg, rgba(239,68,68,0.7) 18deg 18.6deg, transparent 18.6deg 29deg)",
        }}
      />

      {/* ── Layer 3: 3D Perspective Cyber-Grid Horizon Floor ─────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[48%] pointer-events-none overflow-hidden"
        style={{ perspective: "420px" }}
      >
        <div
          className="w-[180%] -mx-[40%] h-[200%] opacity-35"
          style={{
            transform: "rotateX(74deg)",
            transformOrigin: "center top",
            backgroundImage:
              "linear-gradient(to right, rgba(34,211,238,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.45) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 35%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 35%, transparent 95%)",
          }}
        />
      </div>

      {/* ── Layer 4: Diagonal Anime Energy Slash Beams ───────────────── */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute -top-20 -right-10 w-[520px] h-[3px] rotate-[-18deg] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-70 shadow-[0_0_24px_#10b981] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-16 left-0 w-[440px] h-[2px] rotate-[16deg] bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-65 shadow-[0_0_20px_#ef4444] pointer-events-none"
      />

      {/* ── Main Content Grid ────────────────────────────────────────── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Column 1 (RIGHT in RTL): Impact Headline & Blazing CTAs */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start justify-center text-center lg:text-right">
            {/* Power-Level Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 backdrop-blur-md border border-emerald-400/50 shadow-[0_0_24px_rgba(16,185,129,0.35)] text-[11px] sm:text-xs font-black text-emerald-200"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>تجربة سرعة وأداء بمستوى سينمائي خارق</span>
            </motion.div>

            {/* Main Headline — Razor-Sharp Neon Contrast */}
            <motion.h1
              initial={{ opacity: 0, scale: 1.22, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="text-3xl sm:text-5xl lg:text-[52px] font-black text-white leading-[1.18] tracking-tight mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
            >
              متجرك الإلكتروني الاحترافي
              <motion.span
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="block mt-1.5 text-transparent bg-clip-text bg-gradient-to-r from-[#34d399] via-[#38bdf8] to-[#f87171] drop-shadow-[0_0_28px_rgba(56,189,248,0.55)]"
              >
                جاهزٌ للنجاح الآن
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base md:text-[17px] text-slate-200/90 font-bold max-w-xl leading-relaxed mb-7"
            >
              احصل على متجر إلكتروني متكامل مع تصميم عصري وتجربة مستخدم استثنائية
              <br className="hidden sm:inline" />
              بالإضافة إلى منصة هووية احترافية لزيادة المبيعات وتحقيق أفضل النتائج.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
            >
              {/* Primary Blazing Energy Button */}
              <button
                type="button"
                onClick={handleOrderClick}
                className="anime-cta-aura w-full sm:w-auto relative flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full font-black text-white text-[15px] bg-gradient-to-r from-[#059669] via-[#2563eb] to-[#dc2626] shadow-[0_0_32px_rgba(16,185,129,0.65),0_0_60px_rgba(37,99,235,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-white/30"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>اطلب الآن</span>
              </button>

              {/* Secondary Holographic Button */}
              <button
                type="button"
                onClick={scrollToServices}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-black text-cyan-100 text-[15px] bg-white/10 backdrop-blur-md border border-cyan-400/50 hover:bg-cyan-500/20 hover:border-cyan-300 shadow-[0_0_22px_rgba(34,211,238,0.2)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>اكتشف خدماتنا</span>
                <ChevronLeft className="w-5 h-5 text-cyan-300" />
              </button>
            </motion.div>

            {/* Replay Intro Pill */}
            <button
              type="button"
              onClick={handleReplayIntro}
              className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-[11px] font-bold text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
              <span>إعادة عرض الافتتاحية السينمائية</span>
            </button>
          </div>

          {/* Column 2 (LEFT in RTL): Blazing 3D Ki-Charged Hologram Showcase */}
          <div className="lg:col-span-6 flex justify-center items-center relative mt-4 lg:mt-0">
            <Anime3DShowcase />
          </div>
        </div>
      </div>

      {/* ── Blazing Horizon Edge Transition to Store Sections ────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] anime-energy-divider shadow-[0_0_24px_rgba(34,211,238,0.8)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#eaf4fd]/15 to-transparent pointer-events-none"
      />
    </section>
  );
}
