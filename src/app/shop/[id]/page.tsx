import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, Gift } from "lucide-react";
import { ALL_SHOP_BOOKS } from "@/data/shopData";
import ShopContactSection from "@/components/ShopContactSection";

export function generateStaticParams() {
  return ALL_SHOP_BOOKS.map((book) => ({
    id: book.id,
  }));
}

export default async function ShopBookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = ALL_SHOP_BOOKS.find((x) => x.id === id);

  if (!book) {
    notFound();
  }

  const collectionLabel =
    book.collection === "kornii"
      ? "Авторська полиця · Книги Дари Корній"
      : "Бестселери · Добірка КСД";

  const relatedBooks = ALL_SHOP_BOOKS.filter(
    (b) => b.collection === book.collection && b.id !== book.id
  ).slice(0, 4);

  return (
    <div className="bg-[#FAF8F4] min-h-screen text-[#101215] pt-24 sm:pt-28 selection:bg-[#9F7E42] selection:text-white">
      {/* Навігація назад */}
      <div className="border-b border-[#E8E2D7] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#101215] hover:text-[#9F7E42] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#9F7E42]" />
            <span>Повернутися до магазину</span>
          </Link>

          <span className="hidden sm:inline font-sans text-[11px] uppercase tracking-[0.2em] text-slate-400">
            {book.publisher}
          </span>
        </div>
      </div>

      {/* Детальна картка книги */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white border border-[#E8E2D7] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Ліва колонка – фото книги */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full bg-[#FAF8F4] border border-[#E8E2D7] overflow-hidden">
              <Image
                src={book.image}
                alt={`${book.title} – ${book.author}`}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                priority
                className="object-cover"
              />
              {book.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur-xs border border-[#E8E2D7] text-[#101215] font-sans text-[10px] font-semibold uppercase tracking-[0.16em]">
                  {book.badge}
                </span>
              )}
            </div>
          </div>

          {/* Права колонка – повна інформація про книгу */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9F7E42] block mb-2.5">
                {collectionLabel}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#101215] leading-[1.08]">
                {book.title}
              </h1>
              <p className="font-serif text-xl sm:text-2xl italic text-[#9F7E42] mt-2">
                {book.author}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 py-5 border-y border-[#E8E2D7]">
              {book.price !== null ? (
                <div className="font-sans text-[#101215]">
                  <span className="text-2xl sm:text-3xl font-semibold">
                    {book.price.toLocaleString("uk-UA")} ₴
                  </span>
                  <span className="text-sm text-slate-500 ml-1.5">
                    / {book.unit}
                  </span>
                </div>
              ) : (
                <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#9F7E42]">
                  Ціна за запитом
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-emerald-800 bg-emerald-50/80 border border-emerald-200/80 px-3 py-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                В наявності · Альфа і Омега
              </span>
            </div>

            {/* Метадані видання */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-1 font-sans text-xs">
              <div>
                <span className="uppercase tracking-[0.16em] text-slate-400 block mb-1">
                  Жанр
                </span>
                <span className="text-[#101215] font-medium">{book.genre}</span>
              </div>
              <div>
                <span className="uppercase tracking-[0.16em] text-slate-400 block mb-1">
                  Видавництво
                </span>
                <span className="text-[#101215] font-medium">{book.publisher}</span>
              </div>
              <div>
                <span className="uppercase tracking-[0.16em] text-slate-400 block mb-1">
                  Формат
                </span>
                <span className="text-[#101215] font-medium">Тверда палітурка</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Про книгу
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-700 font-light leading-relaxed whitespace-pre-line">
                {book.desc}
              </p>
            </div>

            {/* Подарункове оформлення */}
            <div className="p-4 sm:p-5 bg-[#FAF8F4] border border-[#E8E2D7] flex items-start gap-3.5">
              <Gift className="w-5 h-5 text-[#9F7E42] shrink-0 mt-0.5" />
              <p className="font-sans text-xs sm:text-sm text-slate-700 font-light leading-relaxed">
                За бажанням оформимо книгу як готовий подарунок – зі святковою
                стрічкою та фірмовою вітальною листівкою-компліментом від «Альфа і
                Омега».
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#order-section"
                className="inline-flex items-center gap-2.5 bg-[#101215] hover:bg-[#9F7E42] text-white font-sans text-xs font-semibold uppercase tracking-[0.22em] px-8 py-4 transition-colors"
              >
                <span>Замовити або уточнити ціну</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Схожі видання з цієї полиці */}
      {relatedBooks.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#E8E2D7]">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#101215]">
              Ще з цієї полиці
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#101215] hover:text-[#9F7E42] transition-colors"
            >
              <span>Увесь магазин</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBooks.map((item) => (
              <Link
                key={item.id}
                href={`/shop/${item.id}`}
                className="group bg-white border border-[#E8E2D7] hover:border-[#9F7E42] transition-colors p-4 flex flex-col"
              >
                <div className="relative aspect-[3/4] w-full bg-[#FAF8F4] overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={`${item.title} – ${item.author}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#9F7E42]">
                  {item.author}
                </span>
                <h3 className="font-serif text-lg text-[#101215] group-hover:text-[#9F7E42] transition-colors mt-1 leading-snug">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Форма замовлення / уточнення ціни в Telegram */}
      <ShopContactSection productName={`${book.title} – ${book.author}`} />
    </div>
  );
}
