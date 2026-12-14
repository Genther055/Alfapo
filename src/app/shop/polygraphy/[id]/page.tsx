import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, FileText } from "lucide-react";
import {
  POLYGRAPHY_CATEGORIES,
  POLYGRAPHY_SHOP_ITEMS,
} from "@/data/polygraphyShopData";
import ShopContactSection from "@/components/ShopContactSection";

export function generateStaticParams() {
  return POLYGRAPHY_SHOP_ITEMS.map((item) => ({
    id: item.id,
  }));
}

export default async function PolygraphyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = POLYGRAPHY_SHOP_ITEMS.find((x) => x.id === id);

  if (!item) {
    notFound();
  }

  const categoryInfo = POLYGRAPHY_CATEGORIES.find(
    (c) => c.key === item.category
  );

  const relatedItems = POLYGRAPHY_SHOP_ITEMS.filter(
    (x) => x.category === item.category && x.id !== item.id
  ).slice(0, 4);

  return (
    <div className="bg-[#FAF8F4] min-h-screen text-[#141619] pt-24 sm:pt-28 selection:bg-[#9F7E42] selection:text-white">
      {/* Навігація назад */}
      <div className="border-b border-[#E8E2D7] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link
            href="/shop/polygraphy"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#141619] hover:text-[#9F7E42] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#9F7E42]" />
            <span>Повернутися до поліграфії</span>
          </Link>

          {categoryInfo && (
            <span className="hidden sm:inline font-sans text-xs text-slate-400">
              {categoryInfo.label}
            </span>
          )}
        </div>
      </div>

      {/* Детальна картка виробу */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white border border-[#EFECE6] rounded-2xl p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Ліва колонка – чисте фото без обрізання */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full rounded-xl bg-[#F8F6F1] border border-[#EFECE6] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                priority
                className="object-contain p-5"
              />
            </div>
          </div>

          {/* Права колонка – опис і характеристики */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              {categoryInfo && (
                <span className="font-sans text-xs font-medium text-[#9F7E42] block mb-2">
                  {categoryInfo.label}
                </span>
              )}
              <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#141619] leading-[1.1]">
                {item.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-5 py-5 border-y border-[#EFECE6]">
              {item.price !== null ? (
                <div className="font-sans text-[#141619]">
                  <span className="text-2xl sm:text-3xl font-semibold">
                    {item.price.toLocaleString("uk-UA")} ₴
                  </span>
                  <span className="text-sm text-slate-500 ml-1.5">
                    / {item.unit}
                  </span>
                </div>
              ) : (
                <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#9F7E42]">
                  Ціна за запитом
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-emerald-800 bg-emerald-50/80 border border-emerald-200/80 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                В наявності · Власне виробництво
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-1 font-sans text-xs">
              <div>
                <span className="uppercase tracking-[0.14em] text-slate-400 block mb-1">
                  Виконання
                </span>
                <span className="text-[#141619] font-medium">{item.format}</span>
              </div>
              <div>
                <span className="uppercase tracking-[0.14em] text-slate-400 block mb-1">
                  Виробник
                </span>
                <span className="text-[#141619] font-medium">Альфа і Омега</span>
              </div>
              <div>
                <span className="uppercase tracking-[0.14em] text-slate-400 block mb-1">
                  Тираж
                </span>
                <span className="text-[#141619] font-medium">Від 1 шт та опт</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Опис продукції
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-700 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F4] border border-[#EFECE6] flex items-start gap-3.5">
              <FileText className="w-5 h-5 text-[#9F7E42] shrink-0 mt-0.5" />
              <p className="font-sans text-xs sm:text-sm text-slate-700 font-light leading-relaxed">
                Працюємо з навчальними закладами, бюджетними установами
                (казначейство, безготівка) та приватними замовниками. Можливе
                виготовлення нестандартної кількості сторінок чи брендування.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#order-section"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#141619] hover:bg-[#9F7E42] text-white font-sans text-xs font-semibold uppercase tracking-[0.18em] px-8 py-4 transition-colors"
              >
                <span>Замовити або уточнити ціну</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Схожі позиції */}
      {relatedItems.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#E8E2D7]">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#141619]">
              Ще з цього розділу
            </h2>
            <Link
              href="/shop/polygraphy"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#141619] hover:text-[#9F7E42] transition-colors"
            >
              <span>Уся поліграфія</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9F7E42]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedItems.map((rel) => (
              <Link
                key={rel.id}
                href={`/shop/polygraphy/${rel.id}`}
                className="group bg-white rounded-2xl border border-[#EFECE6] hover:border-[#D4C3A1] transition-all p-3.5 flex flex-col"
              >
                <div className="relative aspect-[4/5] w-full rounded-xl bg-[#F8F6F1] overflow-hidden mb-3.5">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-contain p-3 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>
                <span className="font-sans text-[11px] text-[#9F7E42]">
                  {rel.format}
                </span>
                <h3 className="font-serif text-base sm:text-lg text-[#141619] group-hover:text-[#9F7E42] transition-colors mt-1 leading-snug line-clamp-2">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Форма замовлення / уточнення ціни в Telegram */}
      <ShopContactSection productName={`${item.title} (${item.format})`} />
    </div>
  );
}
