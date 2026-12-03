"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";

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
  badge = "Відео з виробництва",
  processName,
  className = "",
}: ProductionVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showCenterPlay, setShowCenterPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Autoplay when mounted
    video
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [videoSrc]);

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
      setShowCenterPlay(true);
    } else {
      video.play().then(() => {
        setIsPlaying(true);
        setShowCenterPlay(false);
      });
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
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
    <div
      onClick={() => togglePlay()}
      className={`relative aspect-[16/10] w-full rounded-sm overflow-hidden bg-[#0B0C0E] border border-white/15 shadow-xl group cursor-pointer select-none ${className}`}
    >
      {/* 0. М'який темний фоновий бекдроп для вертикальних відео (щоб відео не обрізалося і не приближалося) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={posterSrc}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover scale-110 blur-2xl opacity-25 brightness-75"
          aria-hidden="true"
        />
      </div>

      {/* 1. Початковий постер-заглушка (повний кадр без приближення) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Image
          src={posterSrc}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
          priority
        />
      </div>

      {/* 2. Відеопотік HTML5: повний чіткий кадр без зуму й обрізання */}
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
        className="relative z-[1] w-full h-full object-contain"
      />

      {/* 3. Легке нижнє затемнення для читабельності підпису */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0B0C0E]/80 via-transparent to-[#0B0C0E]/25 pointer-events-none" />

      {/* 4. Верхня панель: лише мінімалістичні кнопки керування звуком та повним екраном */}
      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center justify-end pointer-events-none z-10">
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Увімкнути звук" : "Вимкнути звук"}
            className="w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-slate-300" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-white" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="На весь екран"
            className="w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105"
          >
            <Maximize2 className="w-3.5 h-3.5 text-slate-300" />
          </button>
        </div>
      </div>

      {/* 5. Центральна кнопка відтворення (якщо відео на паузі або при наведенні) */}
      {(!isPlaying || showCenterPlay) && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-950/90 border border-white/30 text-white flex items-center justify-center shadow-2xl backdrop-blur-md transform transition-transform group-hover:scale-110">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white text-white ml-1" />
          </div>
        </div>
      )}

      {/* 6. Нижня панель: лише лаконічна назва та кнопка паузи/запуску */}
      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-end justify-between z-10 pointer-events-none">
        <div className="max-w-[82%]">
          <span className="text-xs sm:text-sm font-sans font-medium text-white block drop-shadow-md truncate">
            {title}
          </span>
        </div>

        {/* Кнопка Play/Pause у кутку */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Пауза" : "Відтворити"}
          className="pointer-events-auto w-9 h-9 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white" />
          ) : (
            <Play className="w-4 h-4 fill-white text-white ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
}
