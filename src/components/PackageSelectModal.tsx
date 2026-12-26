"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Sparkles,
  Check,
  ShoppingCart,
  ArrowDown,
  Flame,
  Zap,
  Crown,
  LayoutTemplate,
  Store,
  Percent,
  Tag,
} from "lucide-react";
import {
  MARKETS,
  PACKAGES,
  getPackagePricing,
  type MarketId,
  type ServiceCategory,
} from "@/constants/packages";

interface PackageSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (planName: string, price: string, whiteLabel?: boolean) => void;
}

export default function PackageSelectModal({
  isOpen,
  onClose,
  onSelectPlan,
}: PackageSelectModalProps) {
  const [activeMarket, setActiveMarket] = useState<MarketId>("local");
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("landing");

  // Prevent background body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const market = MARKETS[activeMarket];
  const visiblePackages = PACKAGES.filter((pkg) => pkg.category === activeCategory);

  const scrollToServices = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById("services");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      if (typeof window !== "undefined" && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    }, 150);
  };

  const handlePick = (planName: string, price: string) => {
    onClose();
    setTimeout(() => {
      onSelectPlan(planName, price, false);
    }, 150);
  };

  const getBadgeIcon = (pkgId: string) => {
    if (pkgId === "elite-store") return Crown;
    if (pkgId === "pro-store" || pkgId === "pro") return Zap;
    return Flame;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#070f26]/85 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-6xl my-auto max-h-[92vh] flex flex-col bg-gradient-to-b from-white via-[#f8fafc] to-[#edf4fd] rounded-[28px] sm:rounded-[36px] border border-blue-200/90 shadow-[0_25px_80px_rgba(15,23,42,0.4)] z-10 animate-in fade-in zoom-in-95 duration-200 overflow-hidden"
        dir="rtl"
      >
        {/* Sticky Header */}
        <div className="relative px-5 sm:px-8 pt-5 sm:pt-6 pb-3 border-b border-blue-100/80 bg-white/85 backdrop-blur-md flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
            <h2 className="text-lg sm:text-2xl font-black text-[#0b1739] tracking-tight flex items-center gap-2">
              <span>اختر باقتك للبدء الفوري</span>
              <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all duration-200 hover:rotate-90 shadow-sm cursor-pointer"
            title="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-7 space-y-5">
          {/* Level 1: Market Tabs */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm gap-1.5">
              <button
                type="button"
                onClick={() => setActiveMarket("local")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeMarket === "local"
                    ? "bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white shadow-md"
                    : "text-slate-700 hover:bg-rose-50"
                }`}
              >
                <span>🇲🇦</span>
                <span>السوق المحلي (MAD)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveMarket("global")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeMarket === "global"
                    ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-md"
                    : "text-slate-700 hover:bg-emerald-50"
                }`}
              >
                <span>🌍</span>
                <span>السوق الدولي (USD)</span>
              </button>
            </div>
          </div>

          {/* Level 2: Category Tabs */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1 rounded-2xl bg-slate-100 border border-blue-200/70 gap-1.5">
              <button
                type="button"
                onClick={() => setActiveCategory("landing")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeCategory === "landing"
                    ? "bg-gradient-to-r from-[#1d4ed8] to-[#4f46e5] text-white shadow-sm"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <LayoutTemplate className="w-3.5 h-3.5" />
                <span>صفحات الهبوط (3)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("store")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeCategory === "store"
                    ? "bg-gradient-to-r from-[#1d4ed8] to-[#4f46e5] text-white shadow-sm"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>المتاجر الإلكترونية (4)</span>
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div
            key={`${activeMarket}-${activeCategory}`}
            className={`grid grid-cols-1 gap-4 items-stretch animate-in fade-in duration-200 ${
              activeCategory === "landing"
                ? "sm:grid-cols-3"
                : "sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {visiblePackages.map((pkg) => {
              const pricing = getPackagePricing(pkg, activeMarket);
              const BadgeIcon = getBadgeIcon(pkg.id);
              const orderPlanName = `${pkg.name} — ${market.orderLabel} (${pricing.formattedPrice})`;

              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-[24px] overflow-hidden bg-white transition-all duration-300 flex flex-col justify-between shadow-md hover:-translate-y-0.5 ${pkg.theme.border} ${pkg.theme.glow}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${pkg.theme.accentBar}`} />

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5 min-h-[24px]">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {market.flag} {pricing.currency}
                        </span>
                        {pkg.badgeText && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r ${pkg.theme.badgeBg} text-[10px] font-black`}
                          >
                            <BadgeIcon className="w-3 h-3" />
                            <span>{pkg.badgeText}</span>
                          </span>
                        )}
                      </div>

                      <h3
                        dir="ltr"
                        className={`text-lg font-black text-right mb-1 ${pkg.theme.titleAccent}`}
                      >
                        {pkg.name}
                      </h3>
                      <p className="text-[11px] text-slate-600 font-semibold mb-3 leading-relaxed">
                        {pkg.shortDescription}
                      </p>

                      {/* Pricing */}
                      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 mb-3.5">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            dir="ltr"
                            className="text-[11px] text-slate-400 line-through font-bold decoration-rose-500/80"
                          >
                            {pricing.formattedOriginalPrice}
                          </span>
                          <span
                            dir="ltr"
                            className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border text-[10px] font-black ${pkg.theme.discountPill}`}
                          >
                            <Percent className="w-2.5 h-2.5" />
                            <span>-{pricing.discountPercent}%</span>
                          </span>
                        </div>
                        <div
                          dir="ltr"
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r ${pkg.theme.pricePod} text-sm font-black mb-1.5`}
                        >
                          <Tag className="w-3.5 h-3.5" />
                          <span>{pricing.formattedPrice}</span>
                        </div>
                        <div className="text-[10px] font-black text-emerald-700">
                          وفر <span dir="ltr">{pricing.formattedSavings}</span>
                        </div>
                      </div>

                      {/* Features (ELITE STORE split into 2 equal RTL columns) */}
                      {pkg.id === "elite-store" ? (
                        <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5 mb-4" dir="rtl">
                          <ul className="space-y-1.5 min-w-0">
                            {pkg.features
                              .slice(0, Math.ceil(pkg.features.length / 2))
                              .map((feature, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] text-[#1e293b] font-bold leading-snug"
                                >
                                  <span
                                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${pkg.theme.checkBg}`}
                                  >
                                    <Check className="w-2 h-2 stroke-[3]" />
                                  </span>
                                  <span className="min-w-0 break-words">{feature}</span>
                                </li>
                              ))}
                          </ul>
                          <ul className="space-y-1.5 min-w-0">
                            {pkg.features
                              .slice(Math.ceil(pkg.features.length / 2))
                              .map((feature, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] text-[#1e293b] font-bold leading-snug"
                                >
                                  <span
                                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${pkg.theme.checkBg}`}
                                  >
                                    <Check className="w-2 h-2 stroke-[3]" />
                                  </span>
                                  <span className="min-w-0 break-words">{feature}</span>
                                </li>
                              ))}
                          </ul>
                        </div>
                      ) : (
                        <ul className="space-y-1.5 mb-4">
                          {pkg.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[11px] text-[#1e293b] font-bold leading-snug"
                            >
                              <span
                                className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${pkg.theme.checkBg}`}
                              >
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePick(orderPlanName, pricing.formattedPrice)}
                      className={`w-full py-2.5 px-3 rounded-xl bg-gradient-to-r ${pkg.theme.buttonBg} text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>اطلب الآن</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom link */}
          <div className="pt-3 border-t border-slate-200/70 text-center flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-slate-600 font-bold">
              هل ترغب في استعراض مقارنة الباقات على الصفحة الرئيسية؟
            </p>
            <button
              type="button"
              onClick={scrollToServices}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs sm:text-sm text-blue-700 bg-blue-50/90 hover:bg-blue-100 border border-blue-200 transition-all cursor-pointer shadow-xs"
            >
              <span>استعراض قسم الباقات في الصفحة</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
