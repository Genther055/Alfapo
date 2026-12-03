"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductImageGalleryProps {
  images: string[];
  alt: string;
  fit?: "cover" | "contain";
  compact?: boolean;
}

export default function ProductImageGallery({
  images,
  alt,
  fit = "cover",
  compact = false,
}: ProductImageGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const slides = images.length > 0 ? images : ["/images/branding/alfa-omega-showcase.jpg"];
  const isGallery = slides.length > 1;

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
  };

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((i) => (i + 1) % slides.length);
  };

  return (
    <div className="space-y-3 w-full">
      <div
        className={`relative aspect-square w-full ${
          compact ? "" : "max-w-[640px]"
        } bg-[#FAF8F4] overflow-hidden rounded-xs border border-[#E8E2D7] shadow-xs group`}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `translateX(-${activeIdx * 100}%)` }}
        >
          {slides.map((src, idx) => (
            <div key={`${src}-${idx}`} className="relative h-full w-full shrink-0">
              <Image
                src={src}
                alt={`${alt} – варіант ${idx + 1}`}
                fill
                priority={idx === 0 && !compact}
                sizes={compact ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 1024px) 100vw, 50vw"}
                className={
                  fit === "contain"
                    ? "object-contain object-center p-2 transition-transform duration-700 ease-out"
                    : "object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                }
              />
            </div>
          ))}
        </div>

        {isGallery && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Попередній варіант"
              className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                compact ? "w-8 h-8" : "w-10 h-10"
              } rounded-full bg-white/90 hover:bg-[#101215] text-slate-900 hover:text-white border border-[#E8E2D7] shadow-md flex items-center justify-center transition-all duration-300 cursor-pointer z-10`}
            >
              <ChevronLeft className={compact ? "w-4 h-4" : "w-5 h-5"} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Наступний варіант"
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                compact ? "w-8 h-8" : "w-10 h-10"
              } rounded-full bg-white/90 hover:bg-[#101215] text-slate-900 hover:text-white border border-[#E8E2D7] shadow-md flex items-center justify-center transition-all duration-300 cursor-pointer z-10`}
            >
              <ChevronRight className={compact ? "w-4 h-4" : "w-5 h-5"} />
            </button>

            {/* Лічильник слайдів */}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-xs bg-[#101215]/75 backdrop-blur-xs text-white font-sans text-[11px] font-medium tracking-wider z-10">
              {activeIdx + 1} / {slides.length}
            </div>

            {/* Точки для компактного режиму */}
            {compact && (
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 z-10">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActiveIdx(idx);
                    }}
                    aria-label={`Варіант ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIdx ? "w-5 bg-[#C8A962]" : "w-1.5 bg-white/75 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Стрічка мініатюр для сторінки товару */}
      {isGallery && !compact && (
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 max-w-[640px]">
          {slides.map((src, idx) => (
            <button
              key={`thumb-${src}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Переглянути варіант ${idx + 1}`}
              className={`relative aspect-[3/4] rounded-xs overflow-hidden border transition-all cursor-pointer bg-[#FAF8F4] ${
                idx === activeIdx
                  ? "border-edelvin-blue ring-1 ring-edelvin-blue opacity-100"
                  : "border-[#E8E2D7] opacity-65 hover:opacity-100 hover:border-slate-400"
              }`}
            >
              <Image
                src={src}
                alt={`${alt} мініатюра ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
