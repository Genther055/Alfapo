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
  const [isPaused, setIsPaused] = useState(false);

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

  // Автоматичний циклічний скролінг каруселі з паузою при наведенні або дотику
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;

      const cardWidth = 180;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 15) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [isPaused, items]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.7;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleItemClick = (e: React.MouseEvent, itemTitle: string) => {
    e.preventDefault();
    const contactSection =
      document.getElementById("direct-contact") ||
      document.getElementById("quote-request") ||
      document.getElementById("inquiry");

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      const messageInput = contactSection.querySelector("textarea") as HTMLTextAreaElement | null;
      if (messageInput) {
        messageInput.value = `Доброго дня! Цікавить розрахунок вартості: «${itemTitle}».`;
        const ev = new Event("input", { bubbles: true });
        messageInput.dispatchEvent(ev);
        messageInput.focus();
      }
    } else {
      window.location.href = `/#direct-contact`;
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Заголовок блоку: елегантна типографіка font-normal під стиль усього сайту та стрілки навігації */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-slate-950 tracking-tight">
          «{title}»
        </h2>

        {/* Стрілки керування скролом */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Гортати вліво"
            className={`w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center transition-all ${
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
            className={`w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center transition-all ${
              canScrollRight
                ? "bg-white hover:bg-slate-100 text-slate-800 shadow-xs cursor-pointer"
                : "bg-slate-100 text-slate-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Горизонтальна стрічка плиток: рівні квадратні фото без білих полів, плавний автоскрол */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto scroll-smooth pb-2 pt-1 px-0.5 no-scrollbar select-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item) => {
          const CardContent = (
            <div className="w-[140px] sm:w-[158px] md:w-[174px] shrink-0 bg-white border border-slate-200 hover:border-slate-400 hover:shadow-xs transition-all duration-200 rounded-lg p-2 sm:p-2.5 flex flex-col items-center justify-between text-center group cursor-pointer h-full">
              {/* Фото товару — ідеальний квадрат як у блоці з шуберами, без порожніх білих смуг */}
              <div className="w-full aspect-square relative mb-2.5 rounded-md overflow-hidden bg-slate-100 group-hover:scale-103 transition-transform duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 140px, (max-width: 768px) 158px, 174px"
                  className="object-cover"
                />
              </div>

              {/* Лише повний пропис назви товару без обрізання крапками */}
              <div className="w-full min-h-[2.85rem] flex items-center justify-center">
                <h3 className="text-[11px] sm:text-xs font-sans font-medium text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-3 leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          );

          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleItemClick(e, item.title)}
              className="block shrink-0 text-left bg-transparent border-none p-0 cursor-pointer"
            >
              {CardContent}
            </button>
          );
        })}
      </div>
    </div>
  );
}
