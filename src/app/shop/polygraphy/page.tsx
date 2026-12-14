"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X, BookOpen, ShieldCheck, Building2, Truck, ChevronDown, Check } from "lucide-react";
import {
  POLYGRAPHY_CATEGORIES,
  POLYGRAPHY_SHOP_ITEMS,
  PolygraphyCategory,
  PolygraphyItem,
} from "@/data/polygraphyShopData";

type TabKey = "all" | PolygraphyCategory;

function PolygraphyCard({ item }: { item: PolygraphyItem }) {
  return (
    <Link
      href={`/shop/polygraphy/${item.id}`}
      className="group flex flex-col bg-white rounded-2xl p-3 sm:p-4 border border-[#EFECE6] hover:border-[#D4C3A1] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(16,18,21,0.14)] transition-all duration-500 ease-out cursor-pointer"
    >
      {/* Чисте вертикальне фото виробу 3:4 на білому фоні */}
      <div className="relative aspect-[3/4] w-full rounded-xl bg-white overflow-hidden mb-4">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
      </div>

      {/* Чиста типографіка картки */}
      <div className="flex-1 flex flex-col justify-between px-1">
        <div>
          <span className="font-sans text-[11px] text-[#9F7E42] block mb-1 line-clamp-1">
            {item.format}
          </span>
          <h3 className="font-serif text-lg sm:text-[20px] font-normal text-[#141619] leading-[1.22] line-clamp-2 group-hover:text-[#9F7E42] transition-colors">
            {item.title}
          </h3>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F4F0E8] flex items-center justify-between gap-2">
          {item.price !== null ? (
            <span className="font-sans text-base font-semibold text-[#141619]">
              {item.price.toLocaleString("uk-UA")} ₴
            </span>
          ) : (
            <span className="font-sans text-xs text-slate-500">
              Ціна за запитом
            </span>
          )}

          <span className="w-7 h-7 rounded-full bg-[#FAF8F4] border border-[#E8E2D7] group-hover:bg-[#9F7E42] group-hover:border-[#9F7E42] flex items-center justify-center transition-colors shrink-0">
            <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42] group-hover:text-white transition-colors" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function PolygraphyShopPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const activeCategoryLabel =
    activeTab === "all"
      ? "Усі позиції"
      : POLYGRAPHY_CATEGORIES.find((c) => c.key === activeTab)?.label || "Усі позиції";

  const q = searchQuery.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: POLYGRAPHY_SHOP_ITEMS.length };
    for (const c of POLYGRAPHY_CATEGORIES) {
      map[c.key] = POLYGRAPHY_SHOP_ITEMS.filter((i) => i.category === c.key).length;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const base =
      activeTab === "all"
        ? POLYGRAPHY_SHOP_ITEMS
        : POLYGRAPHY_SHOP_ITEMS.filter((i) => i.category === activeTab);

    if (!q) return base;
    return base.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.desc.toLowerCase().includes(q) ||
        i.format.toLowerCase().includes(q)
    );
  }, [activeTab, q]);

  const groupedSections = useMemo(() => {
    const cats =
      activeTab === "all"
        ? POLYGRAPHY_CATEGORIES
        : POLYGRAPHY_CATEGORIES.filter((c) => c.key === activeTab);

    return cats
      .map((cat) => ({
        ...cat,
        items: filteredItems.filter((i) => i.category === cat.key),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [activeTab, filteredItems]);

  // 3 візуальні акценти для верхньої вітрини
  const featuredTrio = [
    {
      id: "poly-074",
      image: "/images/shop/polygraphy/poly-074.webp",
      alt: "Класний журнал МОН України",
    },
    {
      id: "poly-120",
      image: "/images/shop/polygraphy/poly-120.webp",
      alt: "Свідоцтво із золотим тисненням",
    },
    {
      id: "poly-137",
      image: "/images/shop/polygraphy/poly-137.webp",
      alt: "Диплом із традиційною вишивкою",
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#141619] selection:bg-[#9F7E42] selection:text-white">
      {/* Тепла світла вітрина магазину поліграфії */}
      <section className="relative pt-24 pb-8 sm:pt-36 sm:pb-16 bg-gradient-to-b from-[#FAF8F4] via-[#FAF8F4] to-white border-b border-[#EFECE6] overflow-x-clip">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(200,169,98,0.18) 0%, rgba(250,248,244,0) 70%)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[66px] font-light tracking-tight text-[#141619] leading-[1.04]">
                Поліграфія та{" "}
                <span className="italic text-[#9F7E42]">офіційні видання</span>{" "}
                зі складу
              </h1>

              <p className="font-sans text-sm sm:text-base text-slate-600 font-light max-w-xl leading-relaxed">
                Повний перелік готової продукції власного виробництва: класні
                журнали МОН, книги наказів і протоколів у твердій палітурці 7БЦ,
                медичні журнали, бланки, свідоцтва, дипломи та грамоти.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog-shelves"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141619] hover:bg-[#9F7E42] text-white font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors"
                >
                  <span>Переглянути асортимент</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:border-[#9F7E42] text-[#141619] hover:text-[#9F7E42] border border-[#E2D9C8] font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#9F7E42]" />
                  <span>Перейти до книг</span>
                </Link>
              </div>
            </div>

            {/* Вітрина 3 реальних виробів */}
            <div className="lg:col-span-5 hidden sm:block">
              <div className="grid grid-cols-3 gap-3.5 items-end">
                {featuredTrio.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={`/shop/polygraphy/${item.id}`}
                    className={`group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#E8E2D7] bg-white shadow-[0_18px_40px_-18px_rgba(16,18,21,0.16)] hover:shadow-[0_24px_50px_-16px_rgba(159,126,66,0.26)] hover:-translate-y-2 transition-all duration-500 ${
                      idx === 1 ? "-translate-y-4" : ""
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="220px"
                      priority
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Спокійна не-sticky панель категорій і пошуку */}
          <div
            id="catalog-shelves"
            className="mt-10 sm:mt-12 pt-6 border-t border-[#E8E2D7] space-y-4 scroll-mt-28"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Пошук журналу, книги чи бланка..."
                  className="w-full pl-10 pr-9 py-2.5 text-sm font-sans bg-white border border-[#E8E2D7] rounded-full focus:border-[#9F7E42] focus:outline-none text-[#141619] placeholder:text-slate-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Очистити пошук"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#141619] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <span className="font-sans text-xs text-slate-500">
                Показано позицій:{" "}
                <strong className="text-[#141619] font-medium">
                  {filteredItems.length}
                </strong>
              </span>
            </div>

            {/* Мобільна версія: компактне випадаюче меню категорій (не займає весь екран) */}
            <div className="relative md:hidden">
              <button
                type="button"
                onClick={() => setMobileCatOpen((v) => !v)}
                aria-expanded={mobileCatOpen}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8E2D7] hover:border-[#9F7E42] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#9F7E42] font-semibold block">
                    Категорія
                  </span>
                  <span className="font-sans text-sm font-medium text-[#141619] truncate block">
                    {activeCategoryLabel}{" "}
                    <span className="text-slate-400 font-normal">
                      ({categoryCounts[activeTab]})
                    </span>
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#9F7E42] shrink-0 transition-transform duration-300 ${
                    mobileCatOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileCatOpen && (
                <div className="mt-2 bg-white border border-[#E8E2D7] rounded-2xl shadow-[0_20px_50px_-15px_rgba(16,18,21,0.16)] p-1.5 space-y-0.5 relative z-30">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("all");
                      setMobileCatOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl font-sans text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      activeTab === "all"
                        ? "bg-[#FAF8F4] text-[#9F7E42] font-medium"
                        : "text-[#141619] hover:bg-[#FAF8F4]"
                    }`}
                  >
                    <span>Усі позиції</span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <span>{categoryCounts.all}</span>
                      {activeTab === "all" && (
                        <Check className="w-3.5 h-3.5 text-[#9F7E42]" />
                      )}
                    </span>
                  </button>

                  {POLYGRAPHY_CATEGORIES.map((cat) => {
                    const isActive = activeTab === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => {
                          setActiveTab(cat.key);
                          setMobileCatOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl font-sans text-sm flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#FAF8F4] text-[#9F7E42] font-medium"
                            : "text-[#141619] hover:bg-[#FAF8F4]"
                        }`}
                      >
                        <span className="truncate">{cat.label}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 shrink-0">
                          <span>{categoryCounts[cat.key]}</span>
                          {isActive && (
                            <Check className="w-3.5 h-3.5 text-[#9F7E42]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Десктопна версія: зручні вкладки-пігулки */}
            <div className="hidden md:flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === "all"
                    ? "bg-[#9F7E42] text-white font-medium shadow-xs"
                    : "bg-white text-slate-700 border border-[#E8E2D7] hover:border-[#9F7E42] hover:text-[#141619]"
                }`}
              >
                <span>Усі позиції</span>
                <span
                  className={`text-xs ${
                    activeTab === "all" ? "text-white/80" : "text-slate-400"
                  }`}
                >
                  {categoryCounts.all}
                </span>
              </button>

              {POLYGRAPHY_CATEGORIES.map((cat) => {
                const isActive = activeTab === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveTab(cat.key)}
                    className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? "bg-[#9F7E42] text-white font-medium shadow-xs"
                        : "bg-white text-slate-700 border border-[#E8E2D7] hover:border-[#9F7E42] hover:text-[#141619]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-xs ${
                        isActive ? "text-white/80" : "text-slate-400"
                      }`}
                    >
                      {categoryCounts[cat.key]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Секції поліграфічної продукції */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16 sm:space-y-24">
        {groupedSections.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl font-light text-[#141619]">
              За вашим запитом позицій не знайдено
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="mt-4 px-5 py-2 rounded-full border border-[#E8E2D7] text-xs font-sans font-medium text-[#9F7E42] hover:border-[#9F7E42] transition-colors cursor-pointer"
            >
              Показати весь асортимент
            </button>
          </div>
        ) : (
          groupedSections.map((section, secIdx) => (
            <React.Fragment key={section.key}>
              <section id={section.key} className="scroll-mt-28">
                <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#141619] leading-tight">
                      {section.label}
                    </h2>
                    <p className="font-sans text-sm sm:text-base text-slate-500 font-light mt-2 max-w-2xl">
                      {section.subtitle}
                    </p>
                  </div>
                  <span className="font-sans text-xs text-slate-400 shrink-0">
                    {section.items.length} позицій
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {section.items.map((item) => (
                    <PolygraphyCard key={item.id} item={item} />
                  ))}
                </div>
              </section>

              {/* Тепла світла пауза-переваги після 2-го розділу */}
              {secIdx === 1 && activeTab === "all" && !q && (
                <section className="rounded-2xl bg-[#FAF8F4] border border-[#EFECE6] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-[#9F7E42]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-[#141619]">
                        Офіційні зразки МОН та МОЗ
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                        Усі журнали, книги наказів і бланки відповідають чинним
                        державним стандартам та вимогам перевірок.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4 text-[#9F7E42]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-[#141619]">
                        Робота з установами
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                        Безготівковий розрахунок, казначейський супровід та
                        спеціальні оптові умови для шкіл, ЗДО і громад.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4 text-[#9F7E42]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-[#141619]">
                        Власний склад у Вінниці
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                        Самовивіз із вул. 600-річчя, 17 або швидка відправка
                        Новою Поштою по всій Україні.
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </React.Fragment>
          ))
        )}
      </div>
    </div>
  );
}
