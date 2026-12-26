"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, Menu, X, ArrowLeft, Sparkles, Layers, Phone, ShoppingCart, Heart, User } from "lucide-react";
import Logo from "@/components/Logo";

interface NavbarProps {
  onOpenOrderModal?: (plan?: string, price?: string) => void;
  onOpenCart?: () => void;
  onOpenWishlist?: () => void;
  onOpenAccount?: () => void;
  onOpenSearch?: (query: string) => void;
}

export default function Navbar({
  onOpenOrderModal,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  // Clean navigation helper without hashtag (#) in URL
  const navigateToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    setServicesDropdown(false);
    
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }

    // Clean hash from browser URL immediately
    if (typeof window !== "undefined" && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onOpenSearch?.(searchQuery.trim());
    } else {
      onOpenSearch?.("");
    }
  };

  return (
    <header className="w-full px-3 sm:px-4 pt-2.5 pb-2 sticky top-0 z-40">
      <div className="max-w-[1440px] mx-auto space-y-2">
        {/* Main Desktop & Mobile Primary Bar */}
        <nav className="bg-white/95 backdrop-blur-md border border-[#cbe4fb] rounded-full shadow-[0_8px_30px_rgba(37,99,235,0.08)] px-3 sm:px-5 py-2 flex items-center justify-between transition-all duration-300">
          
          {/* Right in RTL: Logo with Exact 3D letter E mark */}
          <div className="flex items-center">
            <button
              onClick={() => navigateToSection("home")}
              className="flex items-center cursor-pointer"
              title="ECOM SPEED PRO"
            >
              <Logo size="md" />
            </button>
          </div>

          {/* Center in RTL: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3 text-[14px] font-bold text-[#0a193c]">
            {/* 1. Active Home Tab */}
            <button
              onClick={() => navigateToSection("home")}
              className="bg-gradient-to-r from-[#00b4d8] via-[#3a86ff] to-[#7209b7] text-white px-5 xl:px-6 py-2 rounded-full font-black shadow-[0_0_15px_rgba(58,134,255,0.5)] transition-all duration-300 hover:shadow-[0_0_22px_rgba(58,134,255,0.8)] hover:scale-105 cursor-pointer"
            >
              الرئيسية
            </button>

            {/* 2. Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button
                onClick={() => navigateToSection("services")}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full hover:text-blue-600 transition-colors cursor-pointer"
              >
                <span>الخدمات</span>
                <ChevronDown className="w-4 h-4 text-blue-600 transition-transform duration-200" />
              </button>

              {servicesDropdown && (
                <div className="absolute top-full right-0 mt-1.5 w-80 max-h-[75vh] overflow-y-auto bg-white/95 backdrop-blur-xl border border-blue-150 rounded-2xl shadow-[0_15px_40px_rgba(37,99,235,0.15)] p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150 flex flex-col gap-1">
                  <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-blue-700 bg-blue-50/80 rounded-lg flex items-center justify-between">
                    <span>صفحات الهبوط (3 باقات)</span>
                    <span className="font-mono text-[9px]">MAD / USD</span>
                  </div>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("BASIC — السوق المحلي (Morocco Market) (490 MAD)", "490 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">BASIC</span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-mono text-[10px] font-black" dir="ltr">490 MAD • 980 USD</span>
                  </button>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("BUSINESS — السوق المحلي (Morocco Market) (950 MAD)", "950 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">BUSINESS</span>
                    <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-mono text-[10px] font-black" dir="ltr">950 MAD • 1,900 USD</span>
                  </button>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("PRO — السوق المحلي (Morocco Market) (1,500 MAD)", "1,500 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-fuchsia-50 hover:text-fuchsia-700 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">PRO</span>
                    <span className="px-2 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-800 font-mono text-[10px] font-black" dir="ltr">1,500 MAD • 3,000 USD</span>
                  </button>

                  <div className="my-0.5 border-t border-slate-100" />

                  <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-50/80 rounded-lg flex items-center justify-between">
                    <span>المتاجر الإلكترونية (4 باقات)</span>
                    <span className="font-mono text-[9px]">MAD / USD</span>
                  </div>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("BASIC STORE — السوق المحلي (Morocco Market) (2,000 MAD)", "2,000 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-teal-50 hover:text-teal-700 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">BASIC STORE</span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 font-mono text-[10px] font-black" dir="ltr">2,000 MAD • 4,000 USD</span>
                  </button>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("ADVANCED STORE — السوق المحلي (Morocco Market) (2,500 MAD)", "2,500 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-cyan-50 hover:text-cyan-700 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">ADVANCED STORE</span>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 font-mono text-[10px] font-black" dir="ltr">2,500 MAD • 5,000 USD</span>
                  </button>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("PRO STORE — السوق المحلي (Morocco Market) (3,000 MAD)", "3,000 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">PRO STORE</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-mono text-[10px] font-black" dir="ltr">3,000 MAD • 6,000 USD</span>
                  </button>
                  <button
                    onClick={() => {
                      setServicesDropdown(false);
                      onOpenOrderModal?.("ELITE STORE — السوق المحلي (Morocco Market) (4,500 MAD)", "4,500 MAD");
                    }}
                    className="w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a193c] hover:bg-amber-50 hover:text-amber-800 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span dir="ltr">ELITE STORE</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-mono text-[10px] font-black" dir="ltr">4,500 MAD • 9,000 USD</span>
                  </button>
                </div>
              )}
            </div>



            {/* 5. About Tab */}
            <button
              onClick={() => navigateToSection("about")}
              className="px-3 py-1.5 hover:text-blue-600 transition-colors cursor-pointer"
            >
              من نحن
            </button>

            {/* 6. Contact Tab */}
            <button
              onClick={() => navigateToSection("contact")}
              className="px-3 py-1.5 hover:text-blue-600 transition-colors cursor-pointer"
            >
              اتصل بنا
            </button>

            {/* 7. Track Order Tab (Public OTP Tracking) */}
            <Link
              href="/track"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 text-blue-700 border border-blue-200/90 transition-all font-black text-xs hover:scale-105 active:scale-95 shadow-xs"
              title="تتبع واستلام طلبك"
            >
              <span>تتبع طلبك</span>
              <span className="text-xs">🔍</span>
            </Link>

          </div>

          {/* Left in RTL: Search & Action Buttons Capsule */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Desktop Search Input Box */}
            <form onSubmit={handleSearchSubmit} className="relative hidden md:flex items-center">
              <input
                type="text"
                placeholder="... ابحث عن خدمة أو باقة"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-40 lg:w-48 xl:w-56 bg-white border border-[#b9dcfa] focus:border-blue-500 text-xs rounded-full pr-4 pl-10 py-1.5 outline-none transition-all placeholder:text-slate-400 text-slate-800 shadow-inner font-bold"
              />
              <button
                type="submit"
                className="absolute left-1 w-7 h-7 rounded-full bg-[#1d4ed8] hover:bg-blue-700 text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                title="بحث"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Mobile Quick Search Button */}
            <button
              type="button"
              onClick={() => onOpenSearch?.(searchQuery || "")}
              className="md:hidden w-8 h-8 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center transition-all cursor-pointer shadow-xs"
              title="بحث سريع"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {/* Action Icons: Cart (always visible), Wishlist & Account (responsive) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* 1. Cart Button */}
              <button
                type="button"
                onClick={onOpenCart}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-xs"
                title="سلة المشتريات"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                  1
                </span>
              </button>

              {/* 2. Wishlist Button (hidden on narrow screens to prevent cramming) */}
              <button
                type="button"
                onClick={onOpenWishlist}
                className="hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-xs"
                title="المفضلة"
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>

              {/* 3. Account Button (hidden on narrow screens to prevent cramming) */}
              <button
                type="button"
                onClick={onOpenAccount}
                className="hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-xs"
                title="بوابة العملاء والمستثمرين"
              >
                <User className="w-4 h-4 fill-current" />
              </button>
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center hover:bg-blue-100 transition-colors cursor-pointer shrink-0"
              title="القائمة"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </nav>

        {/* Mobile Persistent Sub-Bar: Slim, smooth quick-access pills */}
        <div className="lg:hidden bg-white/95 backdrop-blur-md border border-[#cbe4fb] rounded-2xl px-2.5 py-1.5 shadow-xs flex items-center justify-between gap-1.5 overflow-hidden">
          {/* Quick pills row */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px] font-black whitespace-nowrap w-full py-0.5">
            <button
              onClick={() => navigateToSection("home")}
              className="bg-gradient-to-r from-[#00b4d8] via-[#3a86ff] to-[#7209b7] text-white px-3 py-1 rounded-full shadow-xs shrink-0 cursor-pointer"
            >
              الرئيسية
            </button>
            <button
              onClick={() => navigateToSection("services")}
              className="px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 shrink-0 cursor-pointer flex items-center gap-1"
            >
              <span>🇲🇦 باقات المغرب</span>
            </button>
            <button
              onClick={() => navigateToSection("services")}
              className="px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 shrink-0 cursor-pointer flex items-center gap-1"
            >
              <span>🌐 باقات دولية</span>
            </button>
            <Link
              href="/track"
              className="px-2.5 py-1 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 shrink-0 cursor-pointer flex items-center gap-1 font-black"
            >
              <span>تتبع طلبك</span>
              <span className="text-[10px]">🔍</span>
            </Link>
            <button
              type="button"
              onClick={onOpenWishlist}
              className="sm:hidden px-2 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-200 shrink-0 cursor-pointer flex items-center gap-1"
            >
              <Heart className="w-3 h-3 fill-current" />
              <span>المفضلة</span>
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              className="sm:hidden px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0 cursor-pointer flex items-center gap-1"
            >
              <User className="w-3 h-3 fill-current" />
              <span>حسابي</span>
            </button>
          </div>
        </div>

        {/* Mobile Expanded Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-xl border border-blue-200 rounded-3xl shadow-2xl p-5 flex flex-col gap-3 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col gap-1.5 text-sm font-bold text-[#0a193c]">
              <button
                onClick={() => navigateToSection("home")}
                className="w-full text-right bg-gradient-to-r from-[#00b4d8] via-[#3a86ff] to-[#7209b7] text-white px-4 py-2.5 rounded-2xl font-black shadow-md"
              >
                الرئيسية
              </button>

              {/* Services Collapsible in Drawer */}
              <div className="rounded-2xl border border-blue-100 overflow-hidden bg-blue-50/40">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-blue-900 font-black cursor-pointer"
                >
                  <span>الخدمات وباقات الأسعار</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="px-3 pb-3 space-y-1.5 text-xs font-bold">
                    <div className="px-2 py-1 text-[10px] font-black text-blue-700 bg-blue-50/80 rounded-lg">
                      صفحات الهبوط (محلي MAD)
                    </div>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("BASIC — السوق المحلي (Morocco Market) (490 MAD)", "490 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">BASIC</span>
                      <span className="font-mono text-sky-700 font-black" dir="ltr">490 MAD</span>
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("BUSINESS — السوق المحلي (Morocco Market) (950 MAD)", "950 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">BUSINESS</span>
                      <span className="font-mono text-blue-700 font-black" dir="ltr">950 MAD</span>
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("PRO — السوق المحلي (Morocco Market) (1,500 MAD)", "1,500 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">PRO</span>
                      <span className="font-mono text-fuchsia-700 font-black" dir="ltr">1,500 MAD</span>
                    </button>

                    <div className="pt-1 px-2 py-1 text-[10px] font-black text-indigo-700 bg-indigo-50/80 rounded-lg">
                      المتاجر الإلكترونية (محلي MAD)
                    </div>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("BASIC STORE — السوق المحلي (Morocco Market) (2,000 MAD)", "2,000 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">BASIC STORE</span>
                      <span className="font-mono text-teal-700 font-black" dir="ltr">2,000 MAD</span>
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("ADVANCED STORE — السوق المحلي (Morocco Market) (2,500 MAD)", "2,500 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">ADVANCED STORE</span>
                      <span className="font-mono text-cyan-700 font-black" dir="ltr">2,500 MAD</span>
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("PRO STORE — السوق المحلي (Morocco Market) (3,000 MAD)", "3,000 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">PRO STORE</span>
                      <span className="font-mono text-indigo-700 font-black" dir="ltr">3,000 MAD</span>
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrderModal?.("ELITE STORE — السوق المحلي (Morocco Market) (4,500 MAD)", "4,500 MAD");
                      }}
                      className="w-full text-right p-2 rounded-xl bg-white text-slate-800 flex items-center justify-between shadow-xs cursor-pointer"
                    >
                      <span dir="ltr">ELITE STORE</span>
                      <span className="font-mono text-amber-700 font-black" dir="ltr">4,500 MAD</span>
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => navigateToSection("about")}
                className="w-full text-right px-4 py-2.5 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                من نحن ورؤيتنا
              </button>

              <button
                onClick={() => navigateToSection("contact")}
                className="w-full text-right px-4 py-2.5 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                اتصل بنا والدعم الفني
              </button>

              <Link
                href="/track"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-right px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 text-blue-800 font-black border border-blue-200 flex items-center justify-between"
              >
                <span>تتبع طلبك واستلام المتجر (OTP)</span>
                <span>🔍</span>
              </Link>

            </div>

            {/* Quick 3 Actions in Mobile Drawer */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs font-black">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart?.();
                }}
                className="p-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 flex flex-col items-center gap-1 border border-blue-200 cursor-pointer transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>السلة (1)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWishlist?.();
                }}
                className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 flex flex-col items-center gap-1 border border-rose-200 cursor-pointer transition-colors"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>المفضلة</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount?.();
                }}
                className="p-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 flex flex-col items-center gap-1 border border-indigo-200 cursor-pointer transition-colors"
              >
                <User className="w-4 h-4 fill-current" />
                <span>حسابي</span>
              </button>
            </div>


          </div>
        )}

      </div>
    </header>
  );
}
