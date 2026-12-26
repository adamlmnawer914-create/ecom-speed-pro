"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart, ChevronLeft, Zap } from "lucide-react";
import Anime3DShowcase from "@/components/anime/Anime3DShowcase";
import { triggerAnimeBurst } from "@/components/anime/AnimeCard3D";

interface HeroSectionProps {
  onOpenOrderModal: (plan?: string, price?: string) => void;
  onOpenPackageSelect?: () => void;
}

export default function HeroSection({ onOpenPackageSelect }: HeroSectionProps) {
  const scrollToServices = (e?: React.MouseEvent) => {
    if (e) triggerAnimeBurst(e, "#2563eb");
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

  return (
    <section id="home" className="relative w-full overflow-hidden pt-3 pb-5 md:pt-5 md:pb-8 z-10">
      {/* Ambient Anime Energy Aura Lights (Green • Blue • Red) */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-[460px] h-[460px] bg-emerald-400/20 rounded-full blur-3xl pointer-events-none -z-10 anime-aura-pulse"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-1/4 w-[420px] h-[420px] bg-blue-600/18 rounded-full blur-3xl pointer-events-none -z-10 anime-aura-pulse"
        style={{ animationDelay: "0.9s" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/3 w-[320px] h-[320px] bg-red-500/12 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Column 1 (RIGHT in RTL): Impact Headline & Energy CTAs */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center">
            {/* Subtle Energy Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-emerald-300/70 shadow-[0_6px_22px_rgba(16,185,129,0.18)] text-[11px] sm:text-xs font-black text-[#0b1739]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>تجربة سرعة وأداء بمستوى عالمي</span>
            </motion.div>

            {/* Main Headline with Impact Zoom Entrance */}
            <motion.h1
              initial={{ opacity: 0, scale: 1.18, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-black text-[#0b1739] leading-[1.2] tracking-tight mb-3 drop-shadow-xs"
            >
              متجرك الإلكتروني الاحترافي
              <motion.span
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-[#2563eb] to-[#ef4444] drop-shadow-sm"
              >
                جاهزٌ للنجاح الآن
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base md:text-[16px] text-[#1e293b] font-bold max-w-xl leading-relaxed mb-7"
            >
              احصل على متجر إلكتروني متكامل مع تصميم عصري وتجربة مستخدم استثنائية
              <br className="hidden sm:inline" />
              بالإضافة إلى منصة هووية احترافية لزيادة المبيعات وتحقيق أفضل النتائج.
            </motion.p>

            {/* CTA Buttons Row */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
            >
              {/* Secondary Button: اكتشف خدماتنا */}
              <button
                type="button"
                onClick={scrollToServices}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full font-black text-[#1d4ed8] text-[15px] bg-white/95 border-2 border-[#2563eb] shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:shadow-[0_12px_32px_rgba(37,99,235,0.32)] hover:bg-blue-50/70 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>اكتشف خدماتنا</span>
                <ChevronLeft className="w-5 h-5 text-[#1d4ed8]" />
              </button>

              {/* Primary Button: اطلب الآن with Animated Energy Aura */}
              <button
                type="button"
                onClick={handleOrderClick}
                className="anime-cta-aura w-full sm:w-auto relative flex items-center justify-center gap-2.5 px-8 py-3 rounded-full font-black text-white text-[15px] bg-gradient-to-r from-[#059669] via-[#2563eb] to-[#dc2626] shadow-[0_0_26px_rgba(16,185,129,0.5),0_0_45px_rgba(37,99,235,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>اطلب الآن</span>
              </button>
            </motion.div>
          </div>

          {/* Column 2 (LEFT in RTL): True 3D Interactive Desktop + Floating Phone */}
          <div className="lg:col-span-6 flex justify-center items-center relative mt-4 lg:mt-0">
            <Anime3DShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
