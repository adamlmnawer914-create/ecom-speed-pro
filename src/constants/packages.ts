export type MarketId = "local" | "global";
export type ServiceCategory = "landing" | "store";

export interface MarketConfig {
  id: MarketId;
  label: string;
  sublabel: string;
  flag: string;
  currency: "MAD" | "USD";
  currencyLabel: string;
  orderLabel: string;
}

export const MARKETS: Record<MarketId, MarketConfig> = {
  local: {
    id: "local",
    label: "السوق المحلي",
    sublabel: "Morocco Market",
    flag: "🇲🇦",
    currency: "MAD",
    currencyLabel: "MAD",
    orderLabel: "السوق المحلي (Morocco Market)",
  },
  global: {
    id: "global",
    label: "السوق الدولي",
    sublabel: "Global Market – US/CA/AU",
    flag: "🌍",
    currency: "USD",
    currencyLabel: "USD",
    orderLabel: "السوق الدولي (Global Market – US/CA/AU)",
  },
};

export interface ServicePackage {
  id: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  localPrice: number;
  localOriginalPrice: number;
  globalPrice: number;
  globalOriginalPrice: number;
  features: string[];
  recommended?: boolean;
  badgeText?: string;
  image: string;
  theme: {
    border: string;
    glow: string;
    accentBar: string;
    badgeBg: string;
    checkBg: string;
    priceText: string;
    pricePod: string;
    buttonBg: string;
    discountPill: string;
    titleAccent: string;
  };
}

export const PACKAGES: ServicePackage[] = [
  // ─── أولاً: صفحات الهبوط (3 باقات) ────────────────────────────────────────
  {
    id: "basic",
    name: "BASIC",
    category: "landing",
    shortDescription: "انطلاقة سريعة وفعّالة لتسويق منتج واحد باحترافية",
    localPrice: 490,
    localOriginalPrice: 700,
    globalPrice: 980,
    globalOriginalPrice: 1400,
    image: "/images/morocco_landing_showcase.jpg",
    features: [
      "صفحة واحدة لمنتج واحد.",
      "تصميم متجاوب مع الهاتف والحاسوب.",
      "عرض الصور والمميزات والأسعار.",
      "زر طلب عبر WhatsApp.",
      "معلومات التواصل.",
    ],
    theme: {
      border: "border-2 border-sky-300/70 hover:border-sky-400",
      glow: "shadow-[0_12px_36px_rgba(14,165,233,0.14)] hover:shadow-[0_18px_46px_rgba(14,165,233,0.26)]",
      accentBar: "from-sky-400 via-cyan-500 to-blue-500",
      badgeBg: "from-sky-500 to-blue-600 text-white",
      checkBg: "bg-sky-500/15 text-sky-700 border border-sky-300/60",
      priceText: "text-sky-700",
      pricePod: "from-sky-500 via-cyan-500 to-blue-600 text-white shadow-[0_6px_20px_rgba(14,165,233,0.35)]",
      buttonBg: "from-sky-500 via-blue-600 to-blue-700 text-white hover:shadow-[0_8px_24px_rgba(14,165,233,0.45)]",
      discountPill: "bg-sky-50 text-sky-700 border-sky-200",
      titleAccent: "text-sky-700",
    },
  },
  {
    id: "business",
    name: "BUSINESS",
    category: "landing",
    shortDescription: "الخيار المتوازن لزيادة المبيعات وبناء ثقة أعلى مع العملاء",
    localPrice: 950,
    localOriginalPrice: 1300,
    globalPrice: 1900,
    globalOriginalPrice: 2600,
    recommended: true,
    badgeText: "الأكثر طلباً",
    image: "/images/morocco_landing_showcase.jpg",
    features: [
      "جميع مميزات BASIC.",
      "تصميم مخصص واحترافي.",
      "أقسام تسويقية إضافية.",
      "آراء العملاء والأسئلة الشائعة.",
      "نموذج طلب متكامل.",
    ],
    theme: {
      border: "border-2 border-blue-500/75 hover:border-blue-600 ring-2 ring-blue-400/25",
      glow: "shadow-[0_16px_44px_rgba(37,99,235,0.22)] hover:shadow-[0_22px_54px_rgba(37,99,235,0.34)]",
      accentBar: "from-blue-600 via-indigo-500 to-violet-600",
      badgeBg: "from-blue-600 via-indigo-600 to-violet-600 text-white",
      checkBg: "bg-blue-500/15 text-blue-700 border border-blue-300/70",
      priceText: "text-blue-700",
      pricePod: "from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_6px_22px_rgba(37,99,235,0.4)]",
      buttonBg: "from-blue-600 via-indigo-600 to-violet-600 text-white hover:shadow-[0_8px_26px_rgba(37,99,235,0.5)]",
      discountPill: "bg-rose-50 text-rose-600 border-rose-200",
      titleAccent: "text-blue-700",
    },
  },
  {
    id: "pro",
    name: "PRO",
    category: "landing",
    shortDescription: "تجربة بصرية متكاملة مع SEO وتحليلات لتحقيق أعلى تحويل",
    localPrice: 1500,
    localOriginalPrice: 2000,
    globalPrice: 3000,
    globalOriginalPrice: 4000,
    badgeText: "الأعلى أداءً",
    image: "/images/international_landing_showcase.jpg",
    features: [
      "جميع مميزات الباقة المتقدمة.",
      "تصميم بصري مخصص بالكامل.",
      "حركات وانتقالات احترافية.",
      "إعداد خيارات الشحن وتكلفته.",
      "إعداد SEO وتحليلات الزيارات.",
      "دعم فني لمدة 30 يوماً.",
    ],
    theme: {
      border: "border-2 border-fuchsia-400/70 hover:border-fuchsia-500",
      glow: "shadow-[0_12px_38px_rgba(192,38,211,0.16)] hover:shadow-[0_18px_48px_rgba(192,38,211,0.28)]",
      accentBar: "from-rose-500 via-fuchsia-600 to-purple-600",
      badgeBg: "from-rose-500 via-fuchsia-600 to-purple-600 text-white",
      checkBg: "bg-fuchsia-500/15 text-fuchsia-700 border border-fuchsia-300/60",
      priceText: "text-fuchsia-700",
      pricePod: "from-rose-500 via-fuchsia-600 to-purple-600 text-white shadow-[0_6px_20px_rgba(192,38,211,0.38)]",
      buttonBg: "from-rose-500 via-fuchsia-600 to-purple-600 text-white hover:shadow-[0_8px_24px_rgba(192,38,211,0.45)]",
      discountPill: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
      titleAccent: "text-fuchsia-700",
    },
  },

  // ─── ثانياً: المتاجر الإلكترونية (4 باقات) ────────────────────────────────
  {
    id: "basic-store",
    name: "BASIC STORE",
    category: "store",
    shortDescription: "متجر إلكتروني عملي لبداية بيع منتجاتك أونلاين بسهولة",
    localPrice: 2000,
    localOriginalPrice: 2500,
    globalPrice: 4000,
    globalOriginalPrice: 5000,
    image: "/images/morocco_store_showcase.jpg",
    features: [
      "تصميم متجر متجاوب.",
      "إضافة حتى 20 منتجاً.",
      "تصنيفات وصفحات المنتجات.",
      "سلة المشتريات والطلب عبر واتساب.",
      "إدارة أساسية للطلبات.",
    ],
    theme: {
      border: "border-2 border-teal-300/75 hover:border-teal-400",
      glow: "shadow-[0_12px_36px_rgba(20,184,166,0.14)] hover:shadow-[0_18px_46px_rgba(20,184,166,0.26)]",
      accentBar: "from-teal-400 via-emerald-500 to-cyan-600",
      badgeBg: "from-teal-500 to-emerald-600 text-white",
      checkBg: "bg-teal-500/15 text-teal-700 border border-teal-300/60",
      priceText: "text-teal-700",
      pricePod: "from-teal-500 via-emerald-500 to-cyan-600 text-white shadow-[0_6px_20px_rgba(20,184,166,0.35)]",
      buttonBg: "from-teal-500 via-emerald-600 to-cyan-600 text-white hover:shadow-[0_8px_24px_rgba(20,184,166,0.45)]",
      discountPill: "bg-teal-50 text-teal-700 border-teal-200",
      titleAccent: "text-teal-700",
    },
  },
  {
    id: "advanced-store",
    name: "ADVANCED STORE",
    category: "store",
    shortDescription: "تحكم أوسع في المنتجات والخيارات والكوبونات والمخزون",
    localPrice: 2500,
    localOriginalPrice: 3000,
    globalPrice: 5000,
    globalOriginalPrice: 6000,
    image: "/images/morocco_store_showcase.jpg",
    features: [
      "جميع مميزات الباقة الأساسية.",
      "إضافة حتى 50 منتجاً.",
      "خيارات الألوان والأحجام.",
      "البحث والفلاتر المتقدمة.",
      "كوبونات الخصم والعروض.",
      "إدارة المخزون.",
    ],
    theme: {
      border: "border-2 border-cyan-400/75 hover:border-cyan-500",
      glow: "shadow-[0_12px_36px_rgba(6,182,212,0.16)] hover:shadow-[0_18px_46px_rgba(6,182,212,0.28)]",
      accentBar: "from-cyan-500 via-sky-500 to-blue-600",
      badgeBg: "from-cyan-500 to-blue-600 text-white",
      checkBg: "bg-cyan-500/15 text-cyan-700 border border-cyan-300/60",
      priceText: "text-cyan-700",
      pricePod: "from-cyan-500 via-sky-500 to-blue-600 text-white shadow-[0_6px_20px_rgba(6,182,212,0.35)]",
      buttonBg: "from-cyan-500 via-blue-600 to-indigo-600 text-white hover:shadow-[0_8px_24px_rgba(6,182,212,0.45)]",
      discountPill: "bg-cyan-50 text-cyan-700 border-cyan-200",
      titleAccent: "text-cyan-700",
    },
  },
  {
    id: "pro-store",
    name: "PRO STORE",
    category: "store",
    shortDescription: "متجر احترافي متكامل مع بوابات الدفع وتحليلات المبيعات",
    localPrice: 3000,
    localOriginalPrice: 3500,
    globalPrice: 6000,
    globalOriginalPrice: 7000,
    recommended: true,
    badgeText: "الأكثر مبيعاً",
    image: "/images/international_store_showcase.jpg",
    features: [
      "جميع مميزات الباقات السابقة.",
      "إضافة حتى 100 منتج.",
      "تصميم مخصص واحترافي.",
      "إعداد طرق الدفع المتاحة.",
      "إحصائيات متقدمة للمبيعات.",
      "دعم فني مميز.",
    ],
    theme: {
      border: "border-2 border-indigo-500/75 hover:border-indigo-600 ring-2 ring-indigo-400/25",
      glow: "shadow-[0_16px_44px_rgba(79,70,229,0.22)] hover:shadow-[0_22px_54px_rgba(79,70,229,0.34)]",
      accentBar: "from-indigo-600 via-blue-600 to-violet-600",
      badgeBg: "from-indigo-600 via-blue-600 to-violet-600 text-white",
      checkBg: "bg-indigo-500/15 text-indigo-700 border border-indigo-300/70",
      priceText: "text-indigo-700",
      pricePod: "from-indigo-600 via-blue-600 to-violet-600 text-white shadow-[0_6px_22px_rgba(79,70,229,0.4)]",
      buttonBg: "from-indigo-600 via-blue-600 to-violet-600 text-white hover:shadow-[0_8px_26px_rgba(79,70,229,0.5)]",
      discountPill: "bg-rose-50 text-rose-600 border-rose-200",
      titleAccent: "text-indigo-700",
    },
  },
  {
    id: "elite-store",
    name: "ELITE STORE",
    category: "store",
    shortDescription: "الحل الشامل للعلامات الطموحة حتى 200 منتج وتدريب كامل",
    localPrice: 4500,
    localOriginalPrice: 5500,
    globalPrice: 9000,
    globalOriginalPrice: 11000,
    badgeText: "الخيار الأقوى",
    image: "/images/international_store_showcase.jpg",
    features: [
      "إضافة وعرض حتى 200 منتج.",
      "تصنيفات متعددة للمنتجات.",
      "سلة المشتريات وإدارة الطلبات.",
      "كوبونات الخصم والعروض.",
      "إعداد خيارات الشحن وتكاليفه.",
      "إعداد SEO وتحليلات الزيارات.",
      "دعم فني لمدة 30 يوماً.",
      "تصميم احترافي مخصص.",
      "صفحات منتجات مميزة.",
      "بحث وفلاتر متقدمة.",
      "إدارة المخزون.",
      "إعداد طرق الدفع المتاحة.",
      "تحسين السرعة وتجربة المستخدم.",
      "تدريب العميل على إدارة متجره.",
    ],
    theme: {
      border: "border-2 border-amber-400/80 hover:border-amber-500",
      glow: "shadow-[0_14px_42px_rgba(245,158,11,0.22)] hover:shadow-[0_20px_54px_rgba(245,158,11,0.38)]",
      accentBar: "from-amber-400 via-yellow-400 to-orange-500",
      badgeBg: "from-amber-400 via-yellow-300 to-amber-500 text-[#0b1739]",
      checkBg: "bg-amber-500/15 text-amber-800 border border-amber-400/50",
      priceText: "text-amber-700",
      pricePod: "from-amber-500 via-yellow-400 to-amber-500 text-[#0b1739] shadow-[0_6px_22px_rgba(245,158,11,0.42)]",
      buttonBg: "from-amber-500 via-yellow-400 to-amber-500 text-[#0b1739] hover:shadow-[0_8px_26px_rgba(245,158,11,0.55)]",
      discountPill: "bg-amber-50 text-amber-800 border-amber-300",
      titleAccent: "text-amber-700",
    },
  },
];

export interface PackagePricingResult {
  price: number;
  originalPrice: number;
  savings: number;
  discountPercent: number;
  currency: "MAD" | "USD";
  formattedPrice: string;
  formattedOriginalPrice: string;
  formattedSavings: string;
}

export function getPackagePricing(pkg: ServicePackage, market: MarketId): PackagePricingResult {
  const isGlobal = market === "global";
  const price = isGlobal ? pkg.globalPrice : pkg.localPrice;
  const originalPrice = isGlobal ? pkg.globalOriginalPrice : pkg.localOriginalPrice;
  const savings = Math.max(0, originalPrice - price);
  const discountPercent = originalPrice > 0 ? Math.round((savings / originalPrice) * 100) : 0;
  const currency = isGlobal ? "USD" : "MAD";

  const formatAmount = (amount: number) => `${amount.toLocaleString("en-US")} ${currency}`;

  return {
    price,
    originalPrice,
    savings,
    discountPercent,
    currency,
    formattedPrice: formatAmount(price),
    formattedOriginalPrice: formatAmount(originalPrice),
    formattedSavings: formatAmount(savings),
  };
}

export function findPackageByQuery(planName?: string | null): ServicePackage | undefined {
  if (!planName) return undefined;
  const normalized = planName.toLowerCase();

  // Match longer / more specific names first so "BASIC STORE" doesn't match "BASIC"
  const sorted = [...PACKAGES].sort((a, b) => b.name.length - a.name.length);
  return sorted.find(
    (pkg) => normalized.includes(pkg.name.toLowerCase()) || normalized.includes(pkg.id.toLowerCase())
  );
}
