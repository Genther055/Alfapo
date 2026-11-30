"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Sparkles } from "lucide-react";

interface VideoCardProps {
  id: string;
  videoSrc: string;
  posterSrc: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
}

function VideoPlayerCard({
  videoSrc,
  posterSrc,
  badge,
  title,
  subtitle,
  description,
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col group transition-all duration-300 hover:border-blue-500/50">
      {/* Контейнер відео 16:9 */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        {/* Постер доки вантажиться відео */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Image
            src={posterSrc}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Тег Video */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setIsLoaded(true)}
          className="w-full h-full object-cover scale-102 filter brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Градієнтне затемнення */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Верхній бейдж */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-blue-400 px-3 py-1 rounded-full border border-blue-500/30 shadow-md">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            {badge}
          </span>
        </div>

        {/* Кнопки керування (Play / Pause, Mute / Unmute) */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Пауза" : "Відтворити"}
            className="w-9 h-9 rounded-full bg-slate-950/75 hover:bg-slate-900 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Увімкнути звук" : "Вимкнути звук"}
            className="w-9 h-9 rounded-full bg-slate-950/75 hover:bg-slate-900 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-slate-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-blue-400" />
            )}
          </button>
        </div>
      </div>

      {/* Текстовий блок під відео */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-slate-950 text-white">
        <div>
          <span className="text-xs font-sans font-semibold tracking-wider text-blue-400 uppercase block mb-1">
            {subtitle}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-white group-hover:text-blue-300 transition-colors leading-snug">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-light mt-3 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function DualVideoSection() {
  const videos: VideoCardProps[] = [
    {
      id: "video-1-plant",
      videoSrc: "/videos/plant-hero.mp4",
      posterSrc: "/videos/plant-hero-poster.jpg",
      badge: "ВІДЕО 1 • ІНДУСТРІАЛЬНИЙ ПАРК",
      subtitle: "Власне виробництво у Вінниці • 2 500 м²",
      title: "Автоматизовані лінії та індустріальні комплекси",
      description:
        "Повний цикл поліграфії без посередників: автоматична лінія твердої палітурки 7БЦ Horizon, прецизійні ниткошвейні комплекси, цифровий та офсетний друк Dominant.",
    },
    {
      id: "video-2-labels",
      videoSrc: "/videos/roll-label-vorey.mp4",
      posterSrc: "/videos/roll-label-vorey-poster.jpg",
      badge: "ВІДЕО 2 • РУЛОННА ЕТИКЕТКА",
      subtitle: "Konica Minolta AccurioLabel 400 + Scorpio Vorey",
      title: "Промислова лінія рулонної етикетки та контурної висічки",
      description:
        "Високошвидкісний цифровий друк рулонної етикетки з білилами високої оптичної щільності та плотерна контурна висічка для автоматичних ліній розливу, напоїв, косметики та харчових продуктів.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-slate-900 border-b border-slate-800 text-white">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Заголовок блоку відео */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="font-sans text-xs font-bold tracking-[0.25em] text-blue-400 uppercase inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            ВІДЕО З ВИРОБНИЦТВА • «АЛЬФА І ОМЕГА»
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-tight">
            Повний цикл поліграфії та упаковки в дії
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light mt-3 leading-relaxed">
            Подивіться, як працюють наші промислові машини: від рулонного друку етикетки на Konica Minolta до збирання книг у твердій палітурці 7БЦ та новорічних календарів.
          </p>
        </div>

        {/* 2 відео в сітці (на мобільних одне за одним, на десктопі поруч) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {videos.map((vid) => (
            <VideoPlayerCard key={vid.id} {...vid} />
          ))}
        </div>
      </div>
    </section>
  );
}
