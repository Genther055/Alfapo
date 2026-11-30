"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PromCarouselItem {
  id: string;
  title: string;
  image: string;
  link?: string;
}

interface PromCarouselProps {
  title: string;
  items: PromCarouselItem[];
  className?: string;
}

export default function PromCarousel({
  title,
  items,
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
      {/* Заголовок блоку: лише назва «...» та стрілки навігації, без бейджів, без посилання переглянути всі */}
      <div className="flex items-center justify-between gap-4 mb-3">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-slate-900 tracking-tight">
          «{title}»
        </h2>

        {/* Стрілки керування скролом */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Гортати вліво"
            className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center transition-all ${
              canScrollLeft
                ? "bg-white hover:bg-slate-100 text-slate-800 shadow-xs cursor-pointer"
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
                ? "bg-white hover:bg-slate-100 text-slate-800 shadow-xs cursor-pointer"
                : "bg-slate-100 text-slate-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Горизонтальна стрічка плиток: білий фон, тонка рамка, фото зверху, чистий пропис назви знизу */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto scroll-smooth pb-2 pt-1 px-0.5 no-scrollbar select-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item) => {
          const CardContent = (
            <div className="w-[136px] sm:w-[155px] md:w-[172px] shrink-0 bg-white border border-slate-200 hover:border-slate-400 hover:shadow-xs transition-all duration-200 rounded-lg p-2.5 sm:p-3 flex flex-col items-center justify-between text-center group cursor-pointer h-full">
              {/* Фото товару */}
              <div className="w-full aspect-square relative mb-2.5 rounded-md overflow-hidden bg-slate-50 flex items-center justify-center p-2 group-hover:scale-103 transition-transform duration-200">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 136px, (max-width: 768px) 155px, 172px"
                  className="object-contain p-1"
                />
              </div>

              {/* Лише пропис назви товару */}
              <div className="w-full">
                <h3 className="text-xs sm:text-[13px] font-sans font-medium text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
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
