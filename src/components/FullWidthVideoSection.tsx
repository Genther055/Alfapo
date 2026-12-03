"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductionVideoPlayer from "@/components/ProductionVideoPlayer";

interface FullWidthVideoSectionProps {
  videoSrc: string;
  posterSrc: string;
  title: string;
  eyebrow?: string;
  description?: string;
  stats?: { label: string; value: string }[];
  accentColor?: "gold" | "blue";
  badges?: string[];
}

export default function FullWidthVideoSection({
  videoSrc,
  posterSrc,
  title,
  eyebrow,
  description,
}: FullWidthVideoSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#101215] text-white border-y border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Ліва колонка: вишукана едиторіал-подача тексту */}
          <div className="lg:col-span-6 space-y-6">
            {eyebrow && (
              <span className="font-sans text-[11px] font-semibold tracking-[0.28em] text-[#C8A962] uppercase block">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-white font-light tracking-tight leading-[1.08]">
              {title}
            </h2>
            {description && (
              <p className="font-sans text-sm sm:text-base text-slate-300/90 font-light leading-relaxed max-w-xl">
                {description}
              </p>
            )}

            {/* Делікатна лінія стандартів якості для візуального балансу з вертикальним відео */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 font-sans">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A962] block mb-1">
                  Стандарт
                </span>
                <span className="text-xs sm:text-sm text-white/90 font-light">
                  Сертифікований ISO
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A962] block mb-1">
                  Матеріали
                </span>
                <span className="text-xs sm:text-sm text-white/90 font-light">
                  Європейський картон і фольга
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A962] block mb-1">
                  Виробництво
                </span>
                <span className="text-xs sm:text-sm text-white/90 font-light">
                  Повний цикл у Вінниці
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/cart"
                className="luxury-link text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#FAF8F4] hover:text-[#C8A962] pb-1.5 transition-colors duration-500"
              >
                <span>Замовити прорахунок</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8A962]" />
              </Link>
            </div>
          </div>

          {/* Права колонка: гармонійна вертикальна рамка 9:16 без полів по боках */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative p-2.5 sm:p-3 border border-white/10 rounded-sm bg-white/[0.02]">
              <ProductionVideoPlayer
                videoSrc={videoSrc}
                posterSrc={posterSrc}
                title={title}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
