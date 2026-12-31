"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X, Sparkles, Gift, Truck, Feather } from "lucide-react";
import {
  ALL_SHOP_BOOKS,
  BESTSELLERS_BOOKS_ITEMS,
  BookItem,
  DIDACTICS_ITEMS,
  KORNII_BOOKS_ITEMS,
} from "@/data/shopData";

type TabKey = "all" | "kornii" | "bestsellers" | "didactics";

function BookCard({ book }: { book: BookItem }) {
  return (
    <Link
      href={`/shop/${book.id}`}
      className="group flex flex-col bg-white rounded-2xl p-3 sm:p-4 border border-[#EFECE6] hover:border-[#D4C3A1] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(16,18,21,0.14)] transition-all duration-500 ease-out cursor-pointer"
    >
      {/* Чиста книжкова обкладинка без плашок і спливаючих кнопок */}
      <div className="relative aspect-[3/4] w-full rounded-xl bg-white overflow-hidden mb-4">
        <Image
          src={book.image}
          alt={`${book.title} – ${book.author}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 290px"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
      </div>

      {/* Вишукана книгарнева типографіка */}
      <div className="flex-1 flex flex-col justify-between px-1">
        <div>
          <span className="font-sans text-[11px] text-[#9F7E42] block mb-1 line-clamp-1">
            {book.author}
          </span>
          <h3 className="font-serif text-lg sm:text-[21px] font-normal text-[#141619] leading-[1.2] line-clamp-2 group-hover:text-[#9F7E42] transition-colors">
            {book.title}
          </h3>
          <p className="font-sans text-[11.5px] text-slate-400 mt-1.5 line-clamp-1">
            {book.genre}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F4F0E8] flex items-center justify-between gap-2">
          {book.price !== null ? (
            <div className="font-sans text-[#141619] flex items-baseline gap-1">
              <span className="text-base font-semibold">
                {book.price.toLocaleString("uk-UA")} ₴
              </span>
              {book.unit !== "шт" && (
                <span className="text-[11px] text-slate-400">
                  / {book.unit}
                </span>
              )}
            </div>
          ) : (
            <span className="font-sans text-xs text-slate-500">
              Ціна за запитом
            </span>
          )}

          <span className="w-7 h-7 rounded-full bg-[#FAF8F4] border border-[#E8E2D7] group-hover:bg-[#9F7E42] group-hover:border-[#9F7E42] flex items-center justify-center transition-colors">
            <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42] group-hover:text-white transition-colors" />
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

  const filteredDidactics = useMemo(() => {
    if (!q) return DIDACTICS_ITEMS;
    return DIDACTICS_ITEMS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q)
    );
  }, [q]);

  const totalMatches =
    activeTab === "kornii"
      ? filteredKornii.length
      : activeTab === "bestsellers"
      ? filteredBestsellers.length
      : activeTab === "didactics"
      ? filteredDidactics.length
      : filteredKornii.length + filteredBestsellers.length + filteredDidactics.length;

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "all", label: "Усі книги", count: ALL_SHOP_BOOKS.length },
    { key: "kornii", label: "Дара Корній", count: KORNII_BOOKS_ITEMS.length },
    { key: "bestsellers", label: "Бестселери", count: BESTSELLERS_BOOKS_ITEMS.length },
    { key: "didactics", label: "Дидактика", count: DIDACTICS_ITEMS.length },
  ];

  // 3 візуальні акценти для вітрини у верхньому блоці
  const featuredTrio = [
    {
      id: "book-kornii-5",
      image: "/images/shop/books/kornii-5.webp",
      alt: "Книги Дари Корній у подарунковому оформленні",
    },
    {
      id: "bestseller-ferma-rizdviana-yalynka",
      image: "/images/shop/books/bestseller-12-ferma-rizdviana-yalynka.webp",
      alt: "Ферма Різдвяна ялинка з кольоровим зрізом",
    },
    {
      id: "bestseller-vy-varti-odne-odnoho",
      image: "/images/shop/books/bestseller-05-vy-varti-odne-odnoho.webp",
      alt: "Ви варті одне одного у подарунковому пакуванні",
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#141619] selection:bg-[#9F7E42] selection:text-white">
      {/* Тепла атмосферна вітрина книгарні (Editorial Split Hero) */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 bg-gradient-to-b from-[#FAF8F4] via-[#FAF8F4] to-white border-b border-[#EFECE6] overflow-hidden">
        {/* Ледь помітне тепле золоте сяйво фону */}
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(200,169,98,0.18) 0%, rgba(250,248,244,0) 70%)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Ліва колонка: заголовок і живий опис */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-light tracking-tight text-[#141619] leading-[1.04]">
                Книги, які хочеться{" "}
                <span className="italic text-[#9F7E42]">тримати в руках</span>{" "}
                і дарувати
              </h1>

              <p className="font-sans text-sm sm:text-base text-slate-600 font-light max-w-xl leading-relaxed">
                Авторська полиця Дари Корній – у тому числі видання з автографом
                авторки – та добірка найпопулярніших світових і українських
                бестселерів. Кожну книгу можемо оформити у святкову стрічку з
                вітальною листівкою.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#dara-kornii"
                  onClick={() => setActiveTab("kornii")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141619] hover:bg-[#9F7E42] text-white font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors"
                >
                  <span>Полиця Дари Корній</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#bestsellers"
                  onClick={() => setActiveTab("bestsellers")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:border-[#9F7E42] text-[#141619] hover:text-[#9F7E42] border border-[#E2D9C8] font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors"
                >
                  <span>Бестселери</span>
                </a>
              </div>
            </div>

            {/* Права колонка: на вкладці «Дара Корній» показуємо повну полицю її книг, на інших – 3 книги */}
            <div className="lg:col-span-5 hidden sm:block">
              {activeTab === "kornii" ? (
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#E8E2D7] bg-white shadow-[0_22px_50px_-20px_rgba(16,18,21,0.18)]">
                  <Image
                    src="/images/shop/books/kornii-shelf-banner.webp"
                    alt="Повна книжкова полиця Дари Корній у магазині Альфа і Омега"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    priority
                    className="object-cover object-center"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3.5 items-end">
                  {featuredTrio.map((item, idx) => (
                    <Link
                      key={item.id}
                      href={`/shop/${item.id}`}
                      className={`group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#E8E2D7] bg-white shadow-[0_18px_40px_-18px_rgba(16,18,21,0.18)] hover:shadow-[0_24px_50px_-16px_rgba(159,126,66,0.28)] hover:-translate-y-2 transition-all duration-500 ${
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
              )}
            </div>
          </div>

          {/* Спокійна не-sticky панель фільтрів і пошуку */}
          <div className="mt-10 sm:mt-12 pt-6 border-t border-[#E8E2D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                        ? "bg-[#9F7E42] text-white font-medium shadow-xs"
                        : "bg-white text-slate-700 border border-[#E8E2D7] hover:border-[#9F7E42] hover:text-[#141619]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-xs ${
                        isActive ? "text-white/80" : "text-slate-400"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#141619] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Книжкові полиці */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16 sm:space-y-24">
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
            <section id="dara-kornii" className="scroll-mt-28">
              <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#141619] leading-tight">
                    Книги Дари Корній
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-500 font-light mt-2 max-w-2xl">
                    Українське містичне фентезі, родинні саги та ілюстровані
                    видання про прадавніх духів і легенди.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8F4] border border-[#E8E2D7] text-xs font-sans text-[#9F7E42] shrink-0 self-start sm:self-end">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Доступні примірники з автографом</span>
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredKornii.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>
          )}

        {/* Атмосферна світла пауза-переваги між полицями */}
        {activeTab === "all" && !q && (
          <section className="rounded-2xl bg-[#FAF8F4] border border-[#EFECE6] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shrink-0">
                <Gift className="w-4 h-4 text-[#9F7E42]" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#141619]">
                  Подарункове оформлення
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                  Охайно перев&apos;яжемо книгу атласною стрічкою та додамо
                  фірмову вітальну листівку-комплімент.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shrink-0">
                <Feather className="w-4 h-4 text-[#9F7E42]" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#141619]">
                  Видання з автографом
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                  Для поціновувачів української прози маємо особливі примірники
                  Дари Корній із живим автографом авторки.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4 text-[#9F7E42]" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#141619]">
                  Самовивіз і доставка
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                  Забирайте особисто у Вінниці (вул. 600-річчя, 17) або
                  отримуйте Новою Поштою по всій Україні.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ПОЛИЦЯ 2: БЕСТСЕЛЕРИ */}
        {(activeTab === "all" || activeTab === "bestsellers") &&
          filteredBestsellers.length > 0 && (
            <section id="bestsellers" className="scroll-mt-28">
              <div className="mb-8 sm:mb-10">
                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#141619] leading-tight">
                  Бестселери
                </h2>
                <p className="font-sans text-sm sm:text-base text-slate-500 font-light mt-2 max-w-2xl">
                  Захопливі трилери, романтичні хіти BookTok, світова класика та
                  сучасна українська проза.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredBestsellers.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>
          )}

        {/* ПОЛИЦЯ 3: ДИДАКТИКА */}
        {(activeTab === "all" || activeTab === "didactics") &&
          filteredDidactics.length > 0 && (
            <section id="didactics" className="scroll-mt-28 mt-16">
              <div className="mb-8 sm:mb-10">
                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#141619] leading-tight">
                  Дидактика
                </h2>
                <p className="font-sans text-sm sm:text-base text-slate-500 font-light mt-2 max-w-2xl">
                  Навчальні колекції, гербарії та наочні посібники для шкіл і закладів освіти.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredDidactics.map((item) => (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between bg-white rounded-2xl p-4 border border-[#EFECE6] hover:border-[#C8A962] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(16,18,21,0.14)] transition-all duration-500 ease-out group ${!item.image ? "border-t-2 border-t-[#C8A962]/70" : ""}`}
                  >
                    <div>
                      {item.image && (
                        <div className="relative aspect-[4/3] w-full rounded-xl bg-[#FAF8F4] overflow-hidden mb-4">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 290px"
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                          />
                        </div>
                      )}
                      <span className="font-sans text-[11px] text-[#9F7E42] block mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-lg sm:text-[20px] font-normal text-[#141619] leading-[1.25] group-hover:text-[#9F7E42] transition-colors">
                        {item.title}
                      </h3>
                      {item.size && (
                        <p className="font-sans text-[11.5px] text-slate-400 mt-1">
                          {item.size}
                        </p>
                      )}
                      <p className="font-sans text-xs text-slate-600 mt-2.5 leading-relaxed line-clamp-4">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F4F0E8] flex items-center justify-between gap-2">
                      <span className="font-sans text-base font-semibold text-[#141619]">
                        {item.price.toLocaleString("uk-UA")} ₴
                      </span>
                      <span className="font-sans text-[11px] text-slate-400">
                        В наявності
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
      </div>
    </div>
  );
}
