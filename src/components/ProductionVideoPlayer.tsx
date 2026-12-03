"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Maximize2 } from "lucide-react";

interface ProductionVideoPlayerProps {
  videoSrc: string;
  posterSrc: string;
  title: string;
  badge?: string;
  processName?: string;
  className?: string;
}

export default function ProductionVideoPlayer({
  videoSrc,
  posterSrc,
  title,
  className = "",
}: ProductionVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [videoSrc]);

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.muted = true;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  };

  return (
    <div className="flex justify-center w-full">
      <div
        onClick={() => togglePlay()}
        className={`relative aspect-[9/16] w-full max-w-[310px] sm:max-w-[340px] rounded-sm overflow-hidden bg-[#0B0C0E] border border-[#C8A962]/25 shadow-[0_28px_64px_-18px_rgba(0,0,0,0.45)] group cursor-pointer select-none ${className}`}
      >
        {/* 1. Початковий постер (повний вертикальний кадр 9:16 без обрізання) */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Image
            src={posterSrc}
            alt={title}
            fill
            sizes="340px"
            className="object-cover object-center"
            priority
          />
        </div>

        {/* 2. Беззвучний вертикальний відеопотік 9:16 */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
          className="relative z-[1] w-full h-full object-cover object-center"
        />

        {/* 3. Делікатна віньєтка по нижньому краю */}
        <div className="absolute inset-x-0 bottom-0 h-24 z-[2] bg-gradient-to-t from-[#0B0C0E]/65 to-transparent pointer-events-none" />

        {/* 4. Центральна кнопка Play, якщо на паузі */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="w-14 h-14 rounded-full bg-[#101215]/85 border border-[#C8A962]/50 text-white flex items-center justify-center shadow-2xl backdrop-blur-md">
              <Play className="w-6 h-6 fill-white text-white ml-0.5" />
            </div>
          </div>
        )}

        {/* 5. Мінімалістичні кнопки керування (без звуку – лише пауза та повний екран) */}
        <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Пауза" : "Відтворити"}
            className="w-8 h-8 rounded-full bg-[#101215]/75 hover:bg-[#101215] text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-white" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="На весь екран"
            className="w-8 h-8 rounded-full bg-[#101215]/75 hover:bg-[#101215] text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs"
          >
            <Maximize2 className="w-3.5 h-3.5 text-slate-200" />
          </button>
        </div>
      </div>
    </div>
  );
}
