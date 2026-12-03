"use client";

import React from "react";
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
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Ліва колонка: контрастна секція з чистим текстом та теплим золотим акцентом */}
          <div className="lg:col-span-5 space-y-5">
            {eyebrow && (
              <span className="font-sans text-[11px] font-semibold tracking-[0.26em] text-[#C8A962] uppercase block">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-light tracking-tight leading-[1.12]">
              {title}
            </h2>
            {description && (
              <p className="font-sans text-sm sm:text-base text-slate-300/90 font-light leading-relaxed pt-1">
                {description}
              </p>
            )}
          </div>

          {/* Права колонка: чіткий Full HD відеоплеєр */}
          <div className="lg:col-span-7">
            <ProductionVideoPlayer
              videoSrc={videoSrc}
              posterSrc={posterSrc}
              title={title}
              className="border-white/15 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
