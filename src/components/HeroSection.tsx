"use client";

import React from "react";
import Image from "next/image";
import { ShoppingCart, ChevronLeft } from "lucide-react";

interface HeroSectionProps {
  onOpenOrderModal: (plan?: string, price?: string, whiteLabel?: boolean) => void;
  onOpenPackageSelect?: () => void;
}

export default function HeroSection({ onOpenPackageSelect }: HeroSectionProps) {
  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (typeof window !== "undefined" && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <section id="home" className="relative w-full overflow-hidden pt-4 pb-6 md:pt-6 md:pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Column 1 in DOM -> In RTL, renders on the RIGHT side */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center">
            <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[46px] font-black text-[#0b1739] leading-[1.2] tracking-tight mb-2.5">
              متجرك الإلكتروني الاحترافي
              <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] via-[#4361ee] to-[#7928ca]">
                جاهزٌ للنجاح الآن
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-[16px] text-[#1e293b] font-bold max-w-xl leading-relaxed mb-6">
              احصل على متجر إلكتروني متكامل مع تصميم عصري وتجربة مستخدم استثنائية
              <br className="hidden sm:inline" />
              بالإضافة إلى منصة هووية احترافية لزيادة المبيعات وتحقيق أفضل النتائج.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={scrollToServices}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-2.5 rounded-full font-black text-[#1d4ed8] text-[15px] bg-white border-2 border-[#2563eb] shadow-sm hover:bg-blue-50/60 transition-colors cursor-pointer"
              >
                <span>اكتشف خدماتنا</span>
                <ChevronLeft className="w-5 h-5 text-[#1d4ed8]" />
              </button>

              <button
                type="button"
                onClick={onOpenPackageSelect || scrollToServices}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-2.5 rounded-full font-black text-white text-[15px] bg-gradient-to-r from-[#00c8ff] via-[#3a86ff] to-[#8338ec] shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>اطلب الآن</span>
              </button>
            </div>
          </div>

          {/* Column 2 in DOM -> In RTL, renders on the LEFT side */}
          <div className="lg:col-span-6 flex justify-center items-center relative mt-4 lg:mt-0">
            <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(30,58,138,0.2)] border border-white/70">
              <Image
                src="/images/hero_showcase_luxury.webp"
                alt="متجر إلكتروني احترافي متكامل Ecom Speed Pro"
                width={1024}
                height={683}
                priority
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
