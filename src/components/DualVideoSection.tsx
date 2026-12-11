"use client";

import React from "react";
import Image from "next/image";

interface ShowcaseCardProps {
  id: string;
  posterSrc: string;
  title: string;
  description: string;
}

export default function DualVideoSection() {
  const items: ShowcaseCardProps[] = [
    {
      id: "showcase-1-plant",
      posterSrc: "/videos/plant-hero-poster.jpg",
      title: "Виробничі лінії та комплекси твердої палітурки",
      description:
        "Вінниця, вул. 600-річчя, 17. Лінія твердої палітурки 7БЦ Horizon, ниткошвейні машини, цифровий та офсетний друк Dominant.",
    },
    {
      id: "showcase-2-labels",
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
            Виробництво «Альфа і Омега»
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Виробничі процеси друку та пакування у Вінниці.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-xl flex flex-col group transition-all duration-300 hover:border-slate-700"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <Image
                  src={item.posterSrc}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-[#101215] text-white">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-normal mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
