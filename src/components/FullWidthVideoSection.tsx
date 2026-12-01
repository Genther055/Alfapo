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
    <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Ліва колонка: чистий опис продукції */}
          <div className="lg:col-span-5 space-y-4">
            {eyebrow && (
              <span className="font-sans text-xs font-bold tracking-[0.22em] text-edelvin-blue uppercase block">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-slate-950 font-normal tracking-tight leading-[1.12]">
              {title}
            </h2>
            {description && (
              <p className="font-sans text-sm sm:text-base text-slate-600 font-normal leading-relaxed pt-1">
                {description}
              </p>
            )}
          </div>

          {/* Права колонка: чіткий відеоплеєр без розтягування на весь екран */}
          <div className="lg:col-span-7">
            <ProductionVideoPlayer
              videoSrc={videoSrc}
              posterSrc={posterSrc}
              title={title}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
