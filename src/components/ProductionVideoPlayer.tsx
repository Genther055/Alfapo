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
      className={`relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-700/80 shadow-2xl group cursor-pointer select-none ${className}`}
    >
      {/* 1. Початковий постер-заглушка з плавною появою відео */}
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
          className="object-cover"
          priority
        />
      </div>

      {/* 2. Відеопотік HTML5 з універсальним H.264 MP4 */}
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
        className="w-full h-full object-cover filter brightness-95 contrast-105 transition-transform duration-700 group-hover:scale-[1.01]"
      />

      {/* 3. Градієнтні затемнення для читабельності інтерфейсу */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/40 pointer-events-none" />

      {/* 4. Верхня панель: фірмовий бейдж та статус запису */}
      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between pointer-events-none z-10">
        <div className="inline-flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-white shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-sans font-bold uppercase tracking-wider text-slate-200">
            {badge}
          </span>
        </div>

        {/* Кнопки керування звуком та повним екраном */}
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
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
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

      {/* 6. Нижня панель: назва процесу та стан відтворення */}
      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-end justify-between z-10 pointer-events-none">
        <div className="space-y-0.5 max-w-[80%]">
          {processName && (
            <span className="text-[10px] sm:text-xs font-sans uppercase font-bold tracking-widest text-emerald-400 block drop-shadow-xs">
              {processName}
            </span>
          )}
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
