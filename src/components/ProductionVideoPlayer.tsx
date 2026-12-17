"use client";

import React from "react";
import Image from "next/image";

interface ProductionVideoPlayerProps {
  videoSrc?: string;
  posterSrc: string;
  title: string;
  badge?: string;
  processName?: string;
  className?: string;
}

export default function ProductionVideoPlayer({
  posterSrc,
  title,
  className = "",
}: ProductionVideoPlayerProps) {
  return (
    <div className="flex justify-center w-full">
      <div
        className={`relative aspect-[4/3] w-full max-w-[560px] rounded-xl overflow-hidden bg-[#FAF8F4] border border-[#E8E2D7] shadow-[0_24px_56px_-22px_rgba(16,18,21,0.18)] group select-none ${className}`}
      >
        <Image
          src={posterSrc}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
      </div>
    </div>
  );
}
