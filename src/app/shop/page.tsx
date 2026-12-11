"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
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
      className="group bg-white border border-[#E8E2D7] hover:border-[#9F7E42] transition-all duration-300 flex flex-col p-5 cursor-pointer"
    >
      {/* Вертикальна книжкова вітрина 3:4 */}
      <div className="relative aspect-[3/4] w-full bg-[#FAF8F4] overflow-hidden mb-5">
        <Image
          src={book.image}
          alt={`${book.title} – ${book.author}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        {book.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-xs border border-[#E8E2D7] text-[#101215] font-sans text-[10px] font-semibold uppercase tracking-[0.14em]">
            {book.badge}
          </span>
        )}
      </div>

      {/* Типографіка книгарні */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#9F7E42] block mb-1.5">
            {book.author}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#101215] leading-snug group-hover:text-[#9F7E42] transition-colors">
            {book.title}
          </h3>
          <p className="font-sans text-xs sm:text-[13.5px] text-slate-600 font-light mt-2.5 leading-relaxed line-clamp-3">
            {book.desc}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#F0EBE1] flex items-baseline justify-between gap-3">
          {book.price !== null ? (
            <div className="font-sans text-[#101215]">
              <span className="text-lg font-semibold">
                {book.price.toLocaleString("uk-UA")} ₴
              </span>
              <span className="text-xs text-slate-500 font-normal ml-1">
                / {book.unit}
              </span>
            </div>
          ) : (
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9F7E42]">
              Ціна за запитом
            </span>
          )}

          <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101215] group-hover:text-[#9F7E42] transition-colors">
            <span>Детальніше</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42] group-hover:translate-x-0.5 transition-transform" />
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
    { key: "kornii", label: "Книги Дари Корній", count: KORNII_BOOKS_ITEMS.length },
    { key: "bestsellers", label: "Бестселери", count: BESTSELLERS_BOOKS_ITEMS.length },
  ];

  return (
    <div className="bg-[#FAF8F4] min-h-screen text-[#101215] selection:bg-[#9F7E42] selection:text-white">
      {/* Світлий книжковий Editorial Hero */}
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-20 border-b border-[#E8E2D7] bg-[#FAF8F4]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="font-sans text-[11px] font-semibold tracking-[0.32em] text-[#9F7E42] uppercase inline-block mb-3">
                АЛЬФА І ОМЕГА · КНИЖКОВИЙ МАГАЗИН
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#101215] leading-[1.05]">
                Книги, які хочеться <span className="italic text-[#9F7E42]">дарувати</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-light mt-5 max-w-2xl leading-relaxed">
                Авторська полиця української письменниці Дари Корній та добірка
                світових і українських бестселерів. Кожну книгу можна замовити у
                святковому подарунковому оформленні з вітальною листівкою.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-sans text-xs text-slate-600 lg:pb-1">
              <div>
                <span className="uppercase tracking-[0.2em] text-[#9F7E42] font-semibold block mb-0.5">
                  Самовивіз
                </span>
                <span>Вінниця, вул. 600-річчя, 17</span>
              </div>
              <div className="h-7 w-px bg-[#E8E2D7] hidden sm:block" />
              <div>
                <span className="uppercase tracking-[0.2em] text-[#9F7E42] font-semibold block mb-0.5">
                  Оформлення
                </span>
                <span>Подарункова стрічка та листівка</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Чиста журнальна панель вкладок і пошуку */}
      <section className="border-b border-[#E8E2D7] bg-white sticky top-20 sm:top-24 z-30">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pt-4">
          <nav className="flex items-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-4 text-left whitespace-nowrap transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                    isActive
                      ? "border-[#9F7E42] text-[#101215]"
                      : "border-transparent text-slate-500 hover:text-[#101215]"
                  }`}
                >
                  <span className="font-serif text-lg sm:text-xl font-normal">
                    {tab.label}
                  </span>
                  <span className="ml-2 font-sans text-[11px] text-[#9F7E42]">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="relative w-full md:w-80 pb-3">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-0 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Пошук за назвою або автором..."
              className="w-full pl-6 pr-6 py-1.5 text-sm font-sans font-light bg-transparent border-b border-[#E8E2D7] focus:border-[#9F7E42] focus:outline-none text-[#101215] placeholder:text-slate-400 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Очистити пошук"
                className="absolute right-0 top-2 text-slate-400 hover:text-[#101215] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Основний контент */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-20 space-y-20">
        {totalMatches === 0 && (
          <div className="py-20 text-center border-y border-[#E8E2D7]">
            <p className="font-serif text-2xl font-light text-[#101215]">
              За вашим запитом книг не знайдено
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-4 text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#9F7E42] hover:text-[#101215] transition-colors cursor-pointer"
            >
              Скинути пошук
            </button>
          </div>
        )}

        {/* БЛОК 1: КНИГИ ДАРИ КОРНІЙ */}
        {(activeTab === "all" || activeTab === "kornii") &&
          filteredKornii.length > 0 && (
            <section id="dara-kornii">
              <div className="mb-10 pb-7 border-b border-[#E8E2D7] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9F7E42] block mb-2">
                    01 · Авторська полиця
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101215] leading-tight">
                    Книги Дари Корній
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-600 font-light mt-2.5 leading-relaxed">
                    Сучасне українське містичне фентезі, родинні саги та ілюстровані
                    видання про світ української міфології.
                  </p>
                </div>

                <Link
                  href="/cart"
                  className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#101215] hover:text-[#9F7E42] pb-1 border-b border-[#101215] hover:border-[#9F7E42] transition-colors self-start lg:self-end"
                >
                  <span>Запитати оптовий прайс</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42]" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredKornii.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>
          )}

        {/* БЛОК 2: БЕСТСЕЛЕРИ */}
        {(activeTab === "all" || activeTab === "bestsellers") &&
          filteredBestsellers.length > 0 && (
            <section id="bestsellers">
              <div className="mb-10 pb-7 border-b border-[#E8E2D7] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9F7E42] block mb-2">
                    02 · Добірка хітів · КСД
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101215] leading-tight">
                    Бестселери
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-600 font-light mt-2.5 leading-relaxed">
                    Найпопулярніші трилери, романтичні бестселери, світова класика та
                    сучасна українська проза у наявності та під замовлення.
                  </p>
                </div>

                <Link
                  href="/cart"
                  className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#101215] hover:text-[#9F7E42] pb-1 border-b border-[#101215] hover:border-[#9F7E42] transition-colors self-start lg:self-end"
                >
                  <span>Корпоративні книжкові подарунки</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42]" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
