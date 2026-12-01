"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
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
  direction?: "left" | "right";
  className?: string;
}

export default function PromCarousel({
  title,
  items,
  direction = "left",
  className = "",
}: PromCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const posRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const pauseCarousel = () => {
    isPausedRef.current = true;
    setIsPaused(true);
  };

  const resumeCarousel = () => {
    const el = scrollRef.current;
    if (el) {
      posRef.current = el.scrollLeft;
    }
    isPausedRef.current = false;
    setIsPaused(false);
  };

  // Безперервний плавний рух (з float-акумулятором, щоб працювало ідеально на 60Hz/120Hz екранах)
  useEffect(() => {
    let animationId: number;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = scrollRef.current;
      if (el && !isPausedRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          if (posRef.current === null) {
            posRef.current = direction === "right" ? halfWidth : 0;
            el.scrollLeft = posRef.current;
          }

          if (direction === "right") {
            // Елементи плавно рухаються вправо (→)
            posRef.current -= speedPxPerSec * dt;
            if (posRef.current <= 0) {
              posRef.current += halfWidth;
            }
          } else {
            // Елементи плавно рухаються вліво (←)
            posRef.current += speedPxPerSec * dt;
            if (posRef.current >= halfWidth) {
              posRef.current -= halfWidth;
            }
          }

          el.scrollLeft = posRef.current;
        }
      }

      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [items, direction]);

  const scrollManual = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const delta = dir === "left" ? -340 : 340;

    if (dir === "left" && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
    }

    el.scrollBy({
      left: delta,
      behavior: "smooth",
    });

    setTimeout(() => {
      if (scrollRef.current) {
        posRef.current = scrollRef.current.scrollLeft;
      }
    }, 400);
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

  // Дублюємо елементи для абсолютно безшовного нескінченного руху
  const loopItems = [...items, ...items];

  return (
    <div className={`w-full ${className}`}>
      {/* Заголовок блоку та стрілки */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-slate-950 tracking-tight">
          {title}
        </h2>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollManual("left")}
            onMouseEnter={pauseCarousel}
            onMouseLeave={resumeCarousel}
            aria-label="Гортати вліво"
            className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-slate-950 hover:text-white hover:border-slate-950 text-slate-800 shadow-xs flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollManual("right")}
            onMouseEnter={pauseCarousel}
            onMouseLeave={resumeCarousel}
            aria-label="Гортати вправо"
            className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-slate-950 hover:text-white hover:border-slate-950 text-slate-800 shadow-xs flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Безперервна стрічка з елегантною анімацією наведення та миттєвою зупинкою */}
      <div
        ref={scrollRef}
        onMouseEnter={pauseCarousel}
        onMouseLeave={resumeCarousel}
        onTouchStart={pauseCarousel}
        onTouchEnd={resumeCarousel}
        data-paused={isPaused ? "true" : "false"}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto pb-4 pt-3 px-1.5 no-scrollbar select-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {loopItems.map((item, idx) => (
          <button
            key={`${item.id}-${idx}`}
            type="button"
            onClick={(e) => handleItemClick(e, item.title)}
            className="block shrink-0 text-left bg-transparent border-none p-0 cursor-pointer"
          >
            <div className="w-[146px] sm:w-[164px] md:w-[180px] shrink-0 bg-white border border-slate-200 hover:border-slate-950 hover:shadow-[0_16px_32px_-10px_rgba(15,23,42,0.22)] hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 ease-out rounded-sm p-2 sm:p-2.5 flex flex-col items-center justify-between text-center group cursor-pointer h-full">
              {/* Фото товару */}
              <div className="w-full aspect-square relative mb-2.5 rounded-xs overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 146px, (max-width: 768px) 164px, 180px"
                  className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Повна назва без обрізання */}
              <div className="w-full min-h-[3rem] flex items-center justify-center px-1">
                <h3 className="text-[11px] sm:text-xs font-sans font-medium text-slate-900 group-hover:text-edelvin-blue transition-colors duration-200 leading-tight text-center">
                  {item.title}
                </h3>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
