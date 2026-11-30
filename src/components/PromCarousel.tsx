"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export interface PromCarouselItem {
  id: string;
  title: string;
  image: string;
  category?: string;
  badge?: string;
  link?: string;
}

interface PromCarouselProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  items: PromCarouselItem[];
  viewAllLink?: string;
  className?: string;
}

export default function PromCarousel({
  title,
  subtitle,
  badgeText,
  items,
  viewAllLink = "/products",
  className = "",
}: PromCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [items]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.7;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Заголовок блоку у стилі скріншоту Prom: «назва» з посиланням та стрілками навігації */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-slate-900 tracking-tight">
            «{title}»
          </h2>
          {badgeText && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-sans font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200">
              <Sparkles className="w-3 h-3 text-blue-600" />
              {badgeText}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="text-xs sm:text-sm font-sans font-semibold text-blue-600 hover:text-blue-800 transition-colors mr-2"
            >
              Переглянути всі ({items.length})
            </Link>
          )}

          {/* Стрілки керування скролом */}
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Гортати вліво"
            className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center transition-all ${
              canScrollLeft
                ? "bg-white hover:bg-slate-100 text-slate-800 shadow-sm cursor-pointer"
                : "bg-slate-100 text-slate-300 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Гортати вправо"
            className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center transition-all ${
              canScrollRight
                ? "bg-white hover:bg-slate-100 text-slate-800 shadow-sm cursor-pointer"
                : "bg-slate-100 text-slate-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {subtitle && (
        <p className="text-xs sm:text-sm text-slate-500 font-sans mb-3 -mt-2">
          {subtitle}
        </p>
      )}

      {/* Горизонтальна стрічка плиток (стиль Prom.ua: білий фон, тонка рамка, фото зверху, текст знизу) */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto scroll-smooth pb-3 pt-1 px-0.5 no-scrollbar select-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item) => {
          const CardContent = (
            <div className="w-[136px] sm:w-[155px] md:w-[172px] shrink-0 bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all duration-200 rounded-lg p-2.5 sm:p-3 flex flex-col items-center justify-between text-center group cursor-pointer h-full">
              {/* Фото товару / категорії */}
              <div className="w-full aspect-square relative mb-2.5 rounded-md overflow-hidden bg-slate-50 flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-200">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 136px, (max-width: 768px) 155px, 172px"
                  className="object-contain p-1"
                />
                {item.badge && (
                  <span className="absolute top-1 left-1 text-[9px] font-sans font-bold uppercase bg-blue-600 text-white px-1.5 py-0.5 rounded-xs shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Назва товару */}
              <div className="w-full">
                <h3 className="text-xs sm:text-[13px] font-sans font-medium text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                {item.category && (
                  <span className="text-[10px] text-slate-400 mt-1 block line-clamp-1">
                    {item.category}
                  </span>
                )}
              </div>
            </div>
          );

          return item.link ? (
            <Link key={item.id} href={item.link} className="block shrink-0">
              {CardContent}
            </Link>
          ) : (
            <div key={item.id} className="block shrink-0">
              {CardContent}
            </div>
          );
        })}
      </div>
    </div>
  );
}
