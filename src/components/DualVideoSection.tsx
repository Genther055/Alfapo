"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

interface VideoCardProps {
  id: string;
  videoSrc: string;
  posterSrc: string;
  title: string;
  description: string;
}

function VideoPlayerCard({
  videoSrc,
  posterSrc,
  title,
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
    <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-xl flex flex-col group transition-all duration-300 hover:border-slate-700">
      {/* Контейнер відео 16:9 */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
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

        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setIsLoaded(true)}
          className="w-full h-full object-cover scale-102 filter brightness-90 contrast-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Кнопки керування */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Пауза" : "Відтворити"}
            className="w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-white" />
            ) : (
              <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Увімкнути звук" : "Вимкнути звук"}
            className="w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-slate-300" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#C8A962]" />
            )}
          </button>
        </div>
      </div>

      {/* Текстовий блок під відео */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-[#101215] text-white">
        <div>
          <h3 className="font-serif text-lg sm:text-xl font-normal text-white leading-snug">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-normal mt-2 leading-relaxed">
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
      title: "Виробничі лінії та комплекси твердої палітурки",
      description:
        "Вінниця, вул. 600-річчя, 17. Лінія твердої палітурки 7БЦ Horizon, ниткошвейні машини, цифровий та офсетний друк Dominant.",
    },
    {
      id: "video-2-labels",
      videoSrc: "/videos/roll-label-vorey.mp4",
      posterSrc: "/videos/roll-label-vorey-poster.jpg",
      title: "Рулонний друк етикетки та контурна висічка",
      description:
        "Konica Minolta AccurioLabel 400 та Scorpio Vorey. Друк рулонної етикетки з білилами та плотерна висічка під лінії розливу.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-slate-900 border-b border-slate-800 text-white">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="max-w-2xl mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
            Відео виробництва «Альфа і Омега»
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Виробничі процеси друку та пакування у Вінниці.
          </p>
        </div>

        {/* 2 відео */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {videos.map((vid) => (
            <VideoPlayerCard key={vid.id} {...vid} />
          ))}
        </div>
      </div>
    </section>
  );
}
