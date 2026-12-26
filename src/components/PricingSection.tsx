"use client";

import React, { useState } from "react";
import {
  ShoppingCart,
  Check,
  Sparkles,
  Tag,
  Percent,
  LayoutTemplate,
  Store,
  Flame,
  Crown,
  Zap,
} from "lucide-react";
import {
  MARKETS,
  PACKAGES,
  getPackagePricing,
  type MarketId,
  type ServiceCategory,
} from "@/constants/packages";
import AnimeCard3D, { triggerAnimeBurst } from "@/components/anime/AnimeCard3D";

interface PricingSectionProps {
  onSelectPlan: (planName: string, price: string, whiteLabel?: boolean) => void;
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [activeMarket, setActiveMarket] = useState<MarketId>("local");
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("landing");

  const market = MARKETS[activeMarket];
  const visiblePackages = PACKAGES.filter((pkg) => pkg.category === activeCategory);
  const landingCount = PACKAGES.filter((pkg) => pkg.category === "landing").length;
  const storeCount = PACKAGES.filter((pkg) => pkg.category === "store").length;

  const getBadgeIcon = (pkgId: string) => {
    if (pkgId === "elite-store") return Crown;
    if (pkgId === "pro-store" || pkgId === "pro") return Zap;
    return Flame;
  };

  return (
    <section id="services" className="w-full py-6 md:py-10 relative z-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="flex items-center">
            <span className="w-10 sm:w-24 h-[2px] bg-gradient-to-r from-transparent to-[#2563eb] rounded-full" />
            <span className="w-2 h-2 rounded-full bg-[#2563eb] -mr-1" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-black text-[#1d4ed8] tracking-tight px-3 drop-shadow-xs flex items-center gap-2">
            <span>الباقات والأسعار</span>
            <Sparkles className="w-6 h-6 text-[#2563eb] animate-pulse" />
          </h2>
          <div className="flex items-center">
            <span className="w-2 h-2 rounded-full bg-[#2563eb] -ml-1" />
            <span className="w-10 sm:w-24 h-[2px] bg-gradient-to-l from-transparent to-[#2563eb] rounded-full" />
          </div>
        </div>
        <p className="text-center text-xs sm:text-sm md:text-[15px] text-slate-600 font-bold mb-6 max-w-2xl mx-auto">
          اختر السوق المناسب ثم نوع الخدمة لاستعراض الباقات السبع بنفس المميزات الاحترافية
        </p>

        {/* ── Level 1: Market Selector ─────────────────────────────────── */}
        <div className="flex items-center justify-center mb-4 px-1">
          <div
            role="tablist"
            aria-label="اختيار السوق"
            className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1.5 sm:p-2 rounded-3xl bg-white/90 backdrop-blur-2xl border border-slate-200/90 shadow-[0_10px_35px_rgba(37,99,235,0.09)] gap-2 max-w-full"
          >
            {/* 🇲🇦 Local Market Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeMarket === "local"}
              onClick={(e) => {
                triggerAnimeBurst(e, "#ef4444");
                setActiveMarket("local");
              }}
              className={`relative flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm md:text-[15px] font-black transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                activeMarket === "local"
                  ? "bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white shadow-[0_6px_25px_rgba(225,29,72,0.42)] border border-rose-300/60 scale-[1.02]"
                  : "bg-white/70 hover:bg-rose-50/90 text-rose-950/80 hover:text-rose-700 border border-rose-200/60 hover:border-rose-300"
              }`}
            >
              <span className="text-base sm:text-lg leading-none">🇲🇦</span>
              <span className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5 text-right sm:text-center leading-tight">
                <span>السوق المحلي</span>
                <span
                  className={`text-[10px] sm:text-[11px] font-bold ${
                    activeMarket === "local" ? "text-rose-100" : "text-rose-600/80"
                  }`}
                >
                  (Morocco Market)
                </span>
              </span>
              <span
                className={`hidden md:inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-black ${
                  activeMarket === "local"
                    ? "bg-white/20 text-white border border-white/30"
                    : "bg-rose-100 text-rose-700 border border-rose-200/70"
                }`}
              >
                MAD
              </span>
            </button>

            {/* 🌍 Global Market Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeMarket === "global"}
              onClick={(e) => {
                triggerAnimeBurst(e, "#10b981");
                setActiveMarket("global");
              }}
              className={`relative flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm md:text-[15px] font-black transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                activeMarket === "global"
                  ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-[0_6px_25px_rgba(16,185,129,0.42)] border border-emerald-300/60 scale-[1.02]"
                  : "bg-white/70 hover:bg-emerald-50/90 text-emerald-950/80 hover:text-emerald-700 border border-emerald-200/60 hover:border-emerald-300"
              }`}
            >
              <span className="text-base sm:text-lg leading-none">🌍</span>
              <span className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5 text-right sm:text-center leading-tight">
                <span>السوق الدولي</span>
                <span
                  className={`text-[10px] sm:text-[11px] font-bold ${
                    activeMarket === "global" ? "text-emerald-100" : "text-emerald-700/80"
                  }`}
                >
                  (Global Market – US/CA/AU)
                </span>
              </span>
              <span
                className={`hidden md:inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-black ${
                  activeMarket === "global"
                    ? "bg-white/20 text-white border border-white/30"
                    : "bg-emerald-100 text-emerald-800 border border-emerald-200/70"
                }`}
              >
                USD
              </span>
            </button>
          </div>
        </div>

        {/* ── Level 2: Service Type Sub-Tabs ───────────────────────────── */}
        <div className="flex items-center justify-center mb-8 px-1">
          <div
            role="tablist"
            aria-label="اختيار نوع الخدمة"
            className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1.5 rounded-2xl bg-slate-900/[0.04] backdrop-blur-md border border-blue-200/70 gap-1.5 max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "landing"}
              onClick={(e) => {
                triggerAnimeBurst(e, "#2563eb");
                setActiveCategory("landing");
              }}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                activeCategory === "landing"
                  ? "bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#4f46e5] text-white shadow-[0_6px_18px_rgba(37,99,235,0.32)] scale-[1.01]"
                  : "bg-white/80 hover:bg-white text-slate-700 hover:text-blue-700 border border-slate-200/80"
              }`}
            >
              <LayoutTemplate className="w-4 h-4 shrink-0" />
              <span>صفحات الهبوط (Landing Pages)</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                  activeCategory === "landing"
                    ? "bg-white/25 text-white"
                    : "bg-blue-50 text-blue-700 border border-blue-200/70"
                }`}
              >
                {landingCount} باقات
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "store"}
              onClick={(e) => {
                triggerAnimeBurst(e, "#4f46e5");
                setActiveCategory("store");
              }}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                activeCategory === "store"
                  ? "bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#4f46e5] text-white shadow-[0_6px_18px_rgba(37,99,235,0.32)] scale-[1.01]"
                  : "bg-white/80 hover:bg-white text-slate-700 hover:text-blue-700 border border-slate-200/80"
              }`}
            >
              <Store className="w-4 h-4 shrink-0" />
              <span>المتاجر الإلكترونية (E-commerce Stores)</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                  activeCategory === "store"
                    ? "bg-white/25 text-white"
                    : "bg-blue-50 text-blue-700 border border-blue-200/70"
                }`}
              >
                {storeCount} باقات
              </span>
            </button>
          </div>
        </div>

        {/* ── Active Context Pill ──────────────────────────────────────── */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/90 shadow-xs text-[11px] sm:text-xs font-bold text-slate-700">
            <span>{market.flag}</span>
            <span className="font-black text-[#0b1739]">{market.label}</span>
            <span className="text-slate-300">•</span>
            <span>
              {activeCategory === "landing" ? "صفحات الهبوط" : "المتاجر الإلكترونية"}
            </span>
            <span className="text-slate-300">•</span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70 font-black">
              العملة: {market.currency}
            </span>
          </div>
        </div>

        {/* ── Package Cards Grid ───────────────────────────────────────── */}
        <div
          key={`${activeMarket}-${activeCategory}`}
          className={`grid grid-cols-1 gap-5 lg:gap-6 items-stretch animate-in fade-in slide-in-from-bottom-2 duration-300 ${
            activeCategory === "landing"
              ? "md:grid-cols-3 max-w-6xl mx-auto"
              : "md:grid-cols-2 xl:grid-cols-4 max-w-[1400px] mx-auto"
          }`}
        >
          {visiblePackages.map((pkg) => {
            const pricing = getPackagePricing(pkg, activeMarket);
            const BadgeIcon = getBadgeIcon(pkg.id);
            const orderPlanName = `${pkg.name} — ${market.orderLabel} (${pricing.formattedPrice})`;

            return (
              <AnimeCard3D
                key={pkg.id}
                maxTilt={6}
                className={`relative group rounded-[28px] overflow-hidden bg-white/92 hover:bg-white backdrop-blur-xl transition-all duration-300 flex flex-col justify-between ${pkg.theme.border} ${pkg.theme.glow} ${
                  pkg.recommended ? "xl:scale-[1.02] z-10" : ""
                }`}
              >
                {/* Top Accent Gradient Bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${pkg.theme.accentBar}`} />

                {/* Card Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header Row: Market pill & Optional Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3.5 min-h-[28px]">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200/90 text-[10px] sm:text-[11px] font-bold text-slate-700">
                        <span>{market.flag}</span>
                        <span>{pricing.currency}</span>
                      </span>

                      {pkg.badgeText && (
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r ${pkg.theme.badgeBg} text-[11px] font-black shadow-sm`}
                        >
                          <BadgeIcon className="w-3 h-3" />
                          <span>{pkg.badgeText}</span>
                        </span>
                      )}
                    </div>

                    {/* Package Name & Short Description */}
                    <h3
                      dir="ltr"
                      className={`text-xl sm:text-[22px] font-black tracking-tight text-right mb-1.5 ${pkg.theme.titleAccent}`}
                    >
                      {pkg.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 font-semibold leading-relaxed mb-5 min-h-[40px]">
                      {pkg.shortDescription}
                    </p>

                    {/* Pricing Box (Auto-calculated savings & discount) */}
                    <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-3.5 sm:p-4 mb-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        {/* Original Price (Strikethrough) */}
                        <span
                          dir="ltr"
                          className="text-xs sm:text-sm text-slate-400 line-through font-bold decoration-rose-500/80 decoration-2"
                        >
                          {pricing.formattedOriginalPrice}
                        </span>

                        {/* Auto-calculated Discount Percentage */}
                        <span
                          dir="ltr"
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-black ${pkg.theme.discountPill}`}
                        >
                          <Percent className="w-3 h-3" />
                          <span>-{pricing.discountPercent}%</span>
                        </span>
                      </div>

                      {/* Prominent Current Price */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div
                          dir="ltr"
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r ${pkg.theme.pricePod} border border-white/30`}
                        >
                          <Tag className="w-4 h-4 shrink-0 opacity-90" />
                          <span className="text-xl sm:text-2xl font-black tracking-tight leading-none">
                            {pricing.price.toLocaleString("en-US")}
                          </span>
                          <span className="text-xs sm:text-sm font-extrabold opacity-95">
                            {pricing.currency}
                          </span>
                        </div>
                      </div>

                      {/* Auto-calculated Savings Amount */}
                      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-xl px-2.5 py-1.5 w-fit">
                        <span>وفر</span>
                        <span dir="ltr">{pricing.formattedSavings}</span>
                      </div>
                    </div>

                    {/* Features List (ELITE STORE split into 2 equal RTL columns) */}
                    {pkg.id === "elite-store" ? (
                      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 mb-6" dir="rtl">
                        <ul className="space-y-2.5 min-w-0">
                          {pkg.features
                            .slice(0, Math.ceil(pkg.features.length / 2))
                            .map((feature, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-[11px] sm:text-xs text-[#1e293b] font-bold leading-snug"
                              >
                                <span
                                  className={`w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${pkg.theme.checkBg}`}
                                >
                                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
                                </span>
                                <span className="min-w-0 break-words">{feature}</span>
                              </li>
                            ))}
                        </ul>
                        <ul className="space-y-2.5 min-w-0">
                          {pkg.features
                            .slice(Math.ceil(pkg.features.length / 2))
                            .map((feature, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-[11px] sm:text-xs text-[#1e293b] font-bold leading-snug"
                              >
                                <span
                                  className={`w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${pkg.theme.checkBg}`}
                                >
                                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
                                </span>
                                <span className="min-w-0 break-words">{feature}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ) : (
                      <ul className="space-y-2.5 mb-6">
                        {pkg.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#1e293b] font-bold leading-relaxed"
                          >
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${pkg.theme.checkBg}`}
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={(e) => {
                        triggerAnimeBurst(e, activeMarket === "global" ? "#10b981" : "#2563eb");
                        onSelectPlan(orderPlanName, pricing.formattedPrice, false);
                      }}
                      className={`w-full py-3 px-4 rounded-2xl bg-gradient-to-r ${pkg.theme.buttonBg} text-sm sm:text-[15px] font-black flex items-center justify-center gap-2 shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer`}
                    >
                      <ShoppingCart className="w-4 h-4 shrink-0" />
                      <span>اطلب الآن</span>
                    </button>
                  </div>
                </div>
              </AnimeCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
