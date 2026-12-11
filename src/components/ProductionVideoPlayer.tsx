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
        className={`relative aspect-[9/16] w-full max-w-[310px] sm:max-w-[340px] rounded-sm overflow-hidden bg-[#0B0C0E] border border-[#C8A962]/25 shadow-[0_28px_64px_-18px_rgba(0,0,0,0.45)] group select-none ${className}`}
      >
        <Image
          src={posterSrc}
          alt={title}
          fill
          sizes="340px"
          className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0C0E]/55 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
