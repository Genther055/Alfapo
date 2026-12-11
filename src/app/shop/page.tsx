"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X, Sparkles } from "lucide-react";
import {
  ALL_SHOP_BOOKS,
  BESTSELLERS_BOOKS_ITEMS,
  BookItem,
  KORNII_BOOKS_ITEMS,
} from "@/data/shopData";

type TabKey = "all" | "kornii" | "bestsellers";

function BookCard({ book }: { book: BookItem }) {
  return (
    <Link
      href={`/shop/${book.id}`}
      className="group flex flex-col bg-white rounded-xl p-3.5 sm:p-4 border border-[#EFECE6] hover:border-[#D9CEB8] hover:shadow-[0_16px_40px_-16px_rgba(16,18,21,0.12)] transition-all duration-300 cursor-pointer"
    >
      {/* Чиста обкладинка без жодних наліпок і плашок поверх фото */}
      <div className="relative aspect-[3/4] w-full rounded-lg bg-[#FAF8F4] overflow-hidden mb-4">
        <Image
          src={book.image}
          alt={`${book.title} – ${book.author}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
      </div>

      {/* Легка, приємна для очей книжкова картка (як у сучасній книгарні) */}
      <div className="flex-1 flex flex-col justify-between px-0.5">
        <div>
          <h3 className="font-sans text-[15px] sm:text-base font-medium text-[#141619] leading-snug line-clamp-2 group-hover:text-[#9F7E42] transition-colors">
            {book.title}
          </h3>
          <p className="font-sans text-xs sm:text-[13px] text-slate-500 mt-1.5 line-clamp-1">
            {book.author}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F3EFE8] flex items-center justify-between gap-2">
          {book.price !== null ? (
            <span className="font-sans text-base font-semibold text-[#141619]">
              {book.price.toLocaleString("uk-UA")} ₴
            </span>
          ) : (
            <span className="font-sans text-xs text-slate-500">
              Ціна за запитом
            </span>
          )}

          <span className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#9F7E42] group-hover:text-[#141619] transition-colors">
            <span>Детальніше</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ShopPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();

  const filteredKornii = useMemo(() => {
    if (!q) return KORNII_BOOKS_ITEMS;
    return KORNII_BOOKS_ITEMS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.desc.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredBestsellers = useMemo(() => {
    if (!q) return BESTSELLERS_BOOKS_ITEMS;
    return BESTSELLERS_BOOKS_ITEMS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.desc.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q)
    );
  }, [q]);

  const totalMatches =
    activeTab === "kornii"
      ? filteredKornii.length
      : activeTab === "bestsellers"
      ? filteredBestsellers.length
      : filteredKornii.length + filteredBestsellers.length;

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "all", label: "Усі книги", count: ALL_SHOP_BOOKS.length },
    { key: "kornii", label: "Дара Корній", count: KORNII_BOOKS_ITEMS.length },
    { key: "bestsellers", label: "Бестселери", count: BESTSELLERS_BOOKS_ITEMS.length },
  ];

  return (
    <div className="bg-white min-h-screen text-[#141619] selection:bg-[#9F7E42] selection:text-white">
      {/* Компактна, затишна шапка книгарні без зайвих підписів */}
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-12 bg-[#FAF8F4] border-b border-[#EFECE6]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#141619] leading-[1.08]">
                Книги, які хочеться <span className="italic text-[#9F7E42]">дарувати</span>
              </h1>
              <p className="font-sans text-sm sm:text-base text-slate-600 font-normal mt-4 max-w-2xl leading-relaxed">
                Авторська полиця Дари Корній (зокрема видання з автографом авторки)
                та добірка світових і українських бестселерів. Кожну книгу можна
                замовити у святковому подарунковому оформленні з вітальною листівкою.
              </p>
            </div>

            <div className="font-sans text-xs text-slate-600 shrink-0">
              <span className="uppercase tracking-[0.16em] text-[#9F7E42] font-semibold block mb-1">
                Самовивіз
              </span>
              <span className="text-sm text-[#141619]">
                Вінниця, вул. 600-річчя, 17
              </span>
            </div>
          </div>

          {/* Спокійна не-sticky панель фільтрів і пошуку (без жодних багів при скролі) */}
          <div className="mt-8 pt-6 border-t border-[#E8E2D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 rounded-full font-sans text-sm transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                      isActive
                        ? "bg-[#141619] text-white font-medium"
                        : "bg-white text-slate-700 border border-[#E8E2D7] hover:border-[#9F7E42] hover:text-[#141619]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-xs ${
                        isActive ? "text-[#C8A962]" : "text-slate-400"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук книги або автора..."
                className="w-full pl-10 pr-9 py-2.5 text-sm font-sans bg-white border border-[#E8E2D7] rounded-full focus:border-[#9F7E42] focus:outline-none text-[#141619] placeholder:text-slate-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Очистити пошук"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#141619] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Книжкові полиці */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {totalMatches === 0 && (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl font-light text-[#141619]">
              За вашим запитом книг не знайдено
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-4 px-5 py-2 rounded-full border border-[#E8E2D7] text-xs font-sans font-medium text-[#9F7E42] hover:border-[#9F7E42] transition-colors cursor-pointer"
            >
              Показати всі книги
            </button>
          </div>
        )}

        {/* ПОЛИЦЯ 1: КНИГИ ДАРИ КОРНІЙ */}
        {(activeTab === "all" || activeTab === "kornii") &&
          filteredKornii.length > 0 && (
            <section id="dara-kornii">
              <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#141619] leading-tight">
                    Книги Дари Корній
                  </h2>
                  <p className="font-sans text-sm text-slate-500 mt-1.5">
                    Українське містичне фентезі, родинні саги та ілюстровані видання – доступні також примірники з автографом.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-sans text-[#9F7E42] shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Є видання з автографом</span>
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredKornii.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>
          )}

        {/* ПОЛИЦЯ 2: БЕСТСЕЛЕРИ */}
        {(activeTab === "all" || activeTab === "bestsellers") &&
          filteredBestsellers.length > 0 && (
            <section id="bestsellers">
              <div className="mb-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#141619] leading-tight">
                  Бестселери
                </h2>
                <p className="font-sans text-sm text-slate-500 mt-1.5">
                  Популярні трилери, романтичні хіти, світова класика та сучасна українська проза.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredBestsellers.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>
          )}
      </div>
    </div>
  );
}
