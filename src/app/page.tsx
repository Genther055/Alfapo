"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CATALOG_CLUSTERS,
  NEW_YEAR_GIFT_ITEMS,
  WELLBEING_MENTAL_ITEMS,
  HOME_CAROUSEL_ITEMS,
} from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import ScrollRevealText from "@/components/ScrollRevealText";
import ProductCarousel from "@/components/ProductCarousel";
import FullWidthVideoSection from "@/components/FullWidthVideoSection";
import PromCarousel from "@/components/PromCarousel";
import DualVideoSection from "@/components/DualVideoSection";
import { submitLeadToTelegram } from "@/lib/telegram";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Printer,
  BookOpen,
  Layers,
  Sparkles,
  Truck,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ChevronDown,
  X,
  ZoomIn,
} from "lucide-react";

// Scroll fade-in animation container
function ScrollFadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) {
      setIsVisible(false);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(el);
          }
        },
        { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const { t, setIsCatalogOpen } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const [zoomPoster, setZoomPoster] = useState<{ src: string; alt: string } | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    requestType: "",
    country: "",
    message: "",
    consent: false,
  });

  // Відстеження скролу для прогрес-лінії
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleQuickAdd = (itemName: string) => {
    setAddedItem(itemName);
    setTimeout(() => setAddedItem(null), 2200);
  };

  return (
    <div className="bg-white text-slate-900 selection:bg-edelvin-blue selection:text-white relative">
      
      {/* Top scroll progress bar */}
      <div
        style={{ width: `${scrollProgress}%` }}
        className="fixed top-0 left-0 h-[3px] bg-edelvin-blue z-50 pointer-events-none transition-all duration-150"
      />

            {/* Hero Section with Ambient Factory Video */}
            <section className="relative pt-24 pb-24 md:pt-36 md:pb-36 border-b border-[#E8E2D7] overflow-hidden bg-[#101215] text-white">
        {/* Subtle Ambient Video Background */}
        <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen filter contrast-115 brightness-90">
          <video
            src="/videos/plant-hero.mp4"
            poster="/videos/plant-hero-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#101215]/75 via-[#101215]/80 to-[#101215] pointer-events-none" />

        <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <div className="max-w-5xl mx-auto text-center space-y-7">
              <span className="font-sans text-[11px] font-semibold tracking-[0.34em] text-[#C8A962] uppercase inline-block animate-fade-in">
                ТОРГОВИЙ ДІМ «АЛЬФА І ОМЕГА»
              </span>

              <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-light tracking-tight text-white leading-[1.03] animate-slide-up">
                Якість друку. <br />
                <span className="italic font-light text-[#D4B87A]">
                  Традиції та інновації.
                </span>
              </h1>

              <div className="max-w-2xl mx-auto">
                <ScrollRevealText
                  theme="dark"
                  text="Одна виробнича база. Рішення для різних ринків: від макета до серійної лінійки."
                  className="font-sans text-sm sm:text-base md:text-lg leading-relaxed"
                />
              </div>

              {/* Action Links */}
              <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                <button
                  type="button"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setIsCatalogOpen(true);
                  }}
                  className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.24em] uppercase text-[#101215] bg-[#FAF8F4] hover:bg-[#C8A962] hover:text-[#101215] px-9 py-4 transition-all duration-500 cursor-pointer shadow-lg hover:shadow-2xl rounded-xs"
                >
                  <span>Каталог продукції</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#direct-contact"
                  className="luxury-link text-xs font-semibold tracking-[0.24em] uppercase text-[#FAF8F4] hover:text-[#C8A962] pb-1.5 transition-colors duration-500 cursor-pointer"
                >
                  <span>Консультація менеджера</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C8A962]" />
                </a>
              </div>
            </div>

        </div>
      </section>

      {/* ЕКСКЛЮЗИВНА РІЗДВЯНА ПРОПОЗИЦІЯ: КНИЖКОВІ ПОДАРУНКИ ТОП-30 (ЗВЕРХУ НА ГОЛОВНІЙ) */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <ScrollFadeIn>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-[#E8E2D7]">
              <div className="space-y-2.5 max-w-3xl">
                <span className="font-sans text-[11px] font-semibold tracking-[0.28em] text-edelvin-blue uppercase block">
                  Сезонна пропозиція • Кількість книг обмежена
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-slate-950 tracking-tight leading-[1.08]">
                  Ексклюзивні книжкові подарунки до Різдва та Нового року
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-slate-600 font-normal max-w-md leading-relaxed">
                Добірка <strong className="text-slate-950 font-semibold">ТОП-30</strong> книжкових хітів у готовому святковому пакуванні з вітальною листівкою-компліментом від ТД «Альфа і Омега».
              </p>
            </div>
          </ScrollFadeIn>

          {/* 2 великі постери поруч у повну пропорцію без обрізання + збільшення по кліку */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-start">
            <ScrollFadeIn delay={0}>
              <button
                type="button"
                onClick={() =>
                  setZoomPoster({
                    src: "/images/seasonal/christmas-books-offer.jpg",
                    alt: "Ексклюзивні книжкові подарунки до Різдва та Нового року від ТД Альфа і Омега",
                  })
                }
                className="group relative block w-full bg-[#FAF8F4] p-2.5 sm:p-3.5 border border-[#E8E2D7] hover:border-[#9F7E42] rounded-xs shadow-[0_24px_60px_-22px_rgba(18,19,22,0.16)] hover:shadow-[0_28px_70px_-20px_rgba(18,19,22,0.24)] transition-all duration-500 cursor-zoom-in text-left"
              >
                <div className="relative aspect-[721/1024] w-full overflow-hidden rounded-xs bg-white">
                  <Image
                    src="/images/seasonal/christmas-books-offer.jpg"
                    alt="Ексклюзивні книжкові подарунки до Різдва та Нового року від ТД Альфа і Омега"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-contain group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                  />
                </div>
                <span className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/90 text-slate-800 border border-[#E8E2D7] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>
            </ScrollFadeIn>

            <ScrollFadeIn delay={100}>
              <button
                type="button"
                onClick={() =>
                  setZoomPoster({
                    src: "/images/seasonal/christmas-books-price.jpg",
                    alt: "Добірка ТОП-30 книжкових хітів з цінами – Торговий Дім Альфа і Омега",
                  })
                }
                className="group relative block w-full bg-[#FAF8F4] p-2.5 sm:p-3.5 border border-[#E8E2D7] hover:border-[#9F7E42] rounded-xs shadow-[0_24px_60px_-22px_rgba(18,19,22,0.16)] hover:shadow-[0_28px_70px_-20px_rgba(18,19,22,0.24)] transition-all duration-500 cursor-zoom-in text-left"
              >
                <div className="relative aspect-[721/1024] w-full overflow-hidden rounded-xs bg-white">
                  <Image
                    src="/images/seasonal/christmas-books-price.jpg"
                    alt="Добірка ТОП-30 книжкових хітів з цінами – Торговий Дім Альфа і Омега"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-contain group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                  />
                </div>
                <span className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/90 text-slate-800 border border-[#E8E2D7] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>
            </ScrollFadeIn>
          </div>

          {/* Нижня панель швидкого замовлення */}
          <div className="mt-10 pt-8 border-t border-[#E8E2D7] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm font-sans text-slate-700">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-edelvin-blue" />
                <span>Готове святкове пакування зі стрічкою</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-edelvin-blue" />
                <span>Вітальна листівка-комплімент у комплекті</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-edelvin-blue" />
                <span>Клікніть на прайс для збільшення</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setFormData((prev) => ({
                  ...prev,
                  message:
                    prev.message ||
                    "Доброго дня! Хочу замовити книжковий подарунок із різдвяної добірки ТОП-30: ",
                }));
                document.getElementById("direct-contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#101215] text-white hover:bg-edelvin-blue transition-colors duration-300 font-sans text-xs font-semibold uppercase tracking-[0.2em] rounded-xs shadow-sm cursor-pointer shrink-0"
            >
              <span>Обрати та замовити подарунок</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Повноекранний перегляд постера по кліку */}
      {zoomPoster && (
        <div
          onClick={() => setZoomPoster(null)}
          className="fixed inset-0 z-[100] bg-[#101215]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setZoomPoster(null)}
            aria-label="Закрити"
            className="fixed top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[820px] max-h-[92vh] aspect-[721/1024] cursor-default"
          >
            <Image
              src={zoomPoster.src}
              alt={zoomPoster.alt}
              fill
              sizes="95vw"
              className="object-contain rounded-xs shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* АКТУАЛЬНА ПРОПОЗИЦІЯ: 2 АКЦЕНТНІ БЛОКИ + КАРУСЕЛІ НА ТЕПЛОМУ ПАПЕРОВОМУ ФОНІ */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4] border-b border-[#E8E2D7]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-14">
          
          {/* 2 АКТУАЛЬНІ АКЦЕНТНІ БЛОКИ: НОВИЙ РІК ТА МЕНТАЛЬНЕ ЗДОРОВ'Я */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Акцентний блок 1: Новорічні подарункові книги */}
            <a
              href="#direct-contact"
              className="group relative grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-xs border border-[#E8E2D7] bg-white hover:border-[#9F7E42] hover:shadow-[0_20px_40px_-16px_rgba(18,19,22,0.12)] transition-all duration-500 h-full"
            >
              <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[280px] overflow-hidden bg-[#F4F0E8]">
                <Image
                  src="/images/seasonal/new-year-promo-2.jpg"
                  alt="Новорічні подарункові книги зі стрічками"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 25vw"
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.24em] text-edelvin-blue uppercase block">
                    Зимова колекція
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[30px] font-normal text-slate-950 leading-snug group-hover:text-edelvin-blue transition-colors duration-300">
                    Подаруйте історію, що зігріває взимку
                  </h2>
                  <p className="font-sans text-sm sm:text-[15px] text-slate-600 font-normal leading-relaxed">
                    Найкращі подарунки – це ті, в яких живуть дивовижні історії. Цієї зими подаруйте не просто книгу, а маленький світ, сповнений добра, магії та чарівних пригод.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-slate-950 group-hover:text-edelvin-blue transition-colors pt-4 border-t border-[#E8E2D7]">
                  <span>Замовити до Нового року</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </div>
            </a>

            {/* Акцентний блок 2: Турбота про команду та ментальне здоров'я */}
            <a
              href="#direct-contact"
              className="group relative grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-xs border border-[#E8E2D7] bg-white hover:border-[#9F7E42] hover:shadow-[0_20px_40px_-16px_rgba(18,19,22,0.12)] transition-all duration-500 h-full"
            >
              <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[280px] overflow-hidden bg-[#F4F0E8]">
                <Image
                  src="/images/seasonal/wellbeing-spotlight.jpg"
                  alt="Набір карток вдячності «Дякую» для команди та Wellbeing"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 25vw"
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.24em] text-edelvin-blue uppercase block">
                    Турбота про команду • Wellbeing
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[30px] font-normal text-slate-950 leading-snug group-hover:text-edelvin-blue transition-colors duration-300">
                    Підтримка, яку відчувають щодня
                  </h2>
                  <p className="font-sans text-sm sm:text-[15px] text-slate-600 font-normal leading-relaxed">
                    Воркбуки, щоденники вдячності та колоди МАК – теплий спосіб підтримати команду, зняти напругу й нагадати про турботу без зайвих слів.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-slate-950 group-hover:text-edelvin-blue transition-colors pt-4 border-t border-[#E8E2D7]">
                  <span>Підібрати набір для команди</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </a>
          </div>

          {/* КАРУСЕЛЬ 1: НОВОРІЧНА ТА ПОДАРУНКОВА ПОЛІГРАФІЯ (РУХ ВПРАВО →) */}
          <PromCarousel
            title="Новорічна та подарункова поліграфія"
            items={NEW_YEAR_GIFT_ITEMS}
            direction="right"
          />

          {/* КАРУСЕЛЬ 2: ТУРБОТА ПРО КОМАНДУ ТА МЕНТАЛЬНЕ ЗДОРОВ'Я (РУХ ВЛІВО ←) */}
          <PromCarousel
            title="Турбота про команду, ментальне здоров’я та Wellbeing"
            items={WELLBEING_MENTAL_ITEMS}
            direction="left"
          />

        </div>
      </section>

      {/* 2. СІТКА НАПРЯМІВ ВИРОБНИЦТВА (CAPABILITIES ARCHITECTURE) */}
            <section className="py-20 lg:py-28 border-b border-slate-200 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <ScrollFadeIn>
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 pb-6 border-b border-slate-200 gap-4">
              <div>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-slate-950 tracking-tight">
                  Виробничі та торговельні можливості
                </h2>
              </div>
              <Link
                href="/catalog"
                className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-slate-950 hover:text-edelvin-blue border-b-2 border-slate-950 hover:border-edelvin-blue pb-1 transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Всі категорії</span>
                <ArrowRight className="w-3.5 h-3.5 text-edelvin-blue" />
              </Link>
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CATALOG_CLUSTERS.map((cluster, idx) => (
              <ScrollFadeIn key={cluster.id} delay={idx * 60}>
                <div
                  className="p-8 bg-white border border-slate-200 hover:border-slate-950 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between rounded-xs group h-full"
                >
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950 group-hover:text-edelvin-blue transition-colors">
                      {cluster.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-700 mt-3 font-normal leading-relaxed line-clamp-3">
                      {cluster.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-end text-xs font-sans">
                    <Link
                      href={`/catalog#${cluster.id}`}
                      className="text-slate-950 uppercase font-bold tracking-wider hover:text-edelvin-blue transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Переглянути</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollFadeIn>
            ))}
          </div>

        </div>
      </section>

            {/* 2.5 ІНТЕРАКТИВНА КАРУСЕЛЬ ГОТОВИХ B2B-РІШЕНЬ             */}
            <section className="py-20 lg:py-28 border-b border-slate-200 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <ProductCarousel
            eyebrow="Серійна продукція"
            title="Рішення для брендів, готелів та ритейлу"
            subtitle="Рулонні етикетки для автоматичних ліній, готельна поліграфія, дитячі видання та упаковка Showbox."
            items={HOME_CAROUSEL_ITEMS}
            aspectRatio="video"
            viewAllLink="/catalog"
            viewAllText="Відкрити повний каталог"
          />
        </div>
      </section>

            {/* 3. ПОРТФОЛІО ТА ВИБРАНІ ВИРОБИ (FEATURED CRAFTSMANSHIP)   */}
            <section className="py-20 lg:py-28 border-b border-slate-200 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <ScrollFadeIn>
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 pb-6 border-b border-slate-200 gap-4">
              <div>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-slate-950 tracking-tight">
                  Вибрані вироби та матеріали
                </h2>
              </div>
              <span className="text-base sm:text-lg text-slate-600 font-normal">
                Прецизійна точність кольороподілу та ручна палітурка
              </span>
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            
            {/* Кейс 1: Представницька поліграфія та упаковка */}
            <ScrollFadeIn delay={0}>
              <div className="space-y-4 group">
                <div className="relative aspect-[4/3] bg-white overflow-hidden border border-slate-200 group-hover:border-slate-950 transition-colors rounded-xs shadow-xs">
                  <Image
                    src="/images/products/stationery-mockup.jpg"
                    alt="Фірмова продукція та пакування Альфа і Омега"
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-sans font-bold tracking-wider text-slate-400 uppercase block">
                    Представницька поліграфія
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950 group-hover:text-edelvin-blue transition-colors">
                    Фірмові пакети, коробки та розгортки
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                    Преміальні крафтові пакети, жорсткі коробки з ложементом, гаряче тиснення золотою фольгою та персоналізовані welcome-набори.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Кейс 2: Промислова рулонна етикетка */}
            <ScrollFadeIn delay={80}>
              <div className="space-y-4 group">
                <div className="relative aspect-[4/3] bg-white overflow-hidden border border-slate-200 group-hover:border-slate-950 transition-colors rounded-xs shadow-xs">
                  <Image
                    src="/images/capabilities/polypropylene-roll-labels.jpg"
                    alt="Поліпропіленові рулонні етикетки для ліній розливу"
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-sans font-bold tracking-wider text-slate-400 uppercase block">
                    Серійне маркування SKU
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950 group-hover:text-edelvin-blue transition-colors">
                    Рулонні етикетки для ліній розливу
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                    AccurioLabel 400 + плотер Scorpio Vorey: нанесення на флакони, банки та пляшки. Стійкість до вологи, олій та стирання.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Кейс 3: Конструкторські коробки та розгортки */}
            <ScrollFadeIn delay={160}>
              <div className="space-y-4 group">
                <div className="relative aspect-[4/3] bg-white overflow-hidden border border-slate-200 group-hover:border-slate-950 transition-colors rounded-xs shadow-xs">
                  <Image
                    src="/images/capabilities/mockup-delivery-box.jpg"
                    alt="Пакування та індивідуальні розгортки коробок"
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-sans font-bold tracking-wider text-slate-400 uppercase block">
                    Конструкторське пакування
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950 group-hover:text-edelvin-blue transition-colors">
                    Коробки з висічкою та розгортки
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                    Конструкторська розробка геометрії коробок, вирубних штампів, ложементів та обгорток для надійного представлення продукту в ритейлі.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

          </div>

        </div>
      </section>

            {/* 3.5 МАТЕРІАЛИ ТА ТАКТИЛЬНІСТЬ (МАКРО-ДЕТАЛІ ПРЕМІАЛЬНОГО ДРУКУ) */}
            <section className="py-20 lg:py-28 border-b border-[#E8E2D7] bg-[#FAF8F4]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <ScrollFadeIn>
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 pb-6 border-b border-[#E8E2D7] gap-4">
              <div>
                <span className="font-sans text-[11px] font-semibold tracking-[0.26em] text-edelvin-blue uppercase block mb-2">
                  Ательє матеріалів та оздоблення
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-slate-950 tracking-tight">
                  Матеріали та тактильність
                </h2>
              </div>
              <span className="text-sm sm:text-base text-slate-600 font-normal max-w-md">
                Відчуття дотику до паперу, оксамиту та фольги формує перше враження про ваш бренд.
              </span>
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                tag: "Фольга Kurz",
                title: "Гаряче тиснення фольгою",
                desc: "Золото, срібло та матові металізовані акценти на оксамиті, картоні й дизайнерському папері.",
                image: "/images/cart-editorial.jpg",
                href: "/catalog/vip-notebooks",
              },
              {
                tag: "Soft-Touch & Оксамит",
                title: "Тактильні покриття",
                desc: "Оксамитова ламінація, глибокі матові поверхні та преміальні кашировані бокси.",
                image: "/images/products/square/alfa-omega-rigid-box.jpg",
                href: "/catalog/kashering",
              },
              {
                tag: "Палітурка 7БЦ",
                title: "Книжкова мануфактура",
                desc: "Ниткошвейне скріплення, рівне розкриття на 180°, лясе, каптал та архівна довговічність.",
                image: "/images/catalog/pub-hardcover-books.jpg",
                href: "/catalog/hardcover-books",
              },
              {
                tag: "Поліпропілен PP",
                title: "Стійкі плівки та висічка",
                desc: "Вологостійкі та олієстійкі рулонні етикетки з прецизійним контуром для автоматичних ліній.",
                image: "/images/catalog/labels-roll-labels.jpg",
                href: "/catalog/roll-labels",
              },
            ].map((mat, idx) => (
              <ScrollFadeIn key={mat.title} delay={idx * 70}>
                <Link href={mat.href} className="group block space-y-4">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xs border border-[#E8E2D7] bg-white">
                    <Image
                      src={mat.image}
                      alt={mat.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <span className="font-sans text-[10px] font-semibold tracking-[0.24em] text-edelvin-blue uppercase block">
                      {mat.tag}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-slate-950 group-hover:text-edelvin-blue transition-colors duration-300">
                      {mat.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                      {mat.desc}
                    </p>
                  </div>
                </Link>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

            {/* 4.5 ПІДГОТУЄМО РІШЕННЯ ПІД ВАШ ПРОДУКТ */}
            <section className="py-20 lg:py-28 border-b border-[#E8E2D7] bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <ScrollFadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="font-sans text-xs font-bold tracking-[0.25em] text-edelvin-blue uppercase block">
                  ТОВ «Торговий Дім «Альфа і Омега»
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-950 leading-tight">
                  Підготуємо рішення під ваш продукт
                </h2>
                <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                  Надішліть макет або задачу – підберемо матеріал, формат, клей і запропонуємо оптимальний спосіб виробництва.
                </p>
                <div className="pt-2 font-sans text-xs font-bold">
                  <Link
                    href="/capabilities"
                    className="px-7 py-3.5 bg-slate-950 text-white uppercase tracking-wider rounded-xs hover:bg-edelvin-blue transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Технічні потужності B2B</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full rounded-xs overflow-hidden border border-slate-200 shadow-xl group">
                  <Image
                    src="/images/production/plant-facade.jpg"
                    alt="Виробничий комплекс ТОВ «ТД «Альфа і Омега» у Вінниці"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

            {/* 5. ПРЯМИЙ ЗВ'ЯЗОК З ВИРОБНИЦТВОМ (ТЕЛЕФОНИ В КОЛОНКУ)      */}
            <section id="direct-contact" className="py-20 lg:py-28 bg-white scroll-mt-24 relative">
        <div id="quote-request" className="absolute -top-24 left-0 pointer-events-none" />
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <ScrollFadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              
              {/* Ліва колонка: Інформація та прямі контакти з ідеальним вирівнюванням верху і низу з правою формою */}
              <div className="lg:col-span-4 flex flex-col justify-between lg:py-12">
                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-slate-950 tracking-tight leading-[1.12]">
                    {t.contactSection.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal mt-3.5 leading-relaxed">
                    {t.contactSection.subtitle}
                  </p>
                </div>

                {/* Прямі контакти: Номери в колонку */}
                <div className="pt-6 border-t border-slate-200 mt-6 space-y-5">
                  <div>
                    <span className="text-[11px] font-sans text-slate-400 uppercase tracking-widest block mb-2.5 font-bold">
                      {t.contactSection.phoneDept}
                    </span>
                    <div className="flex flex-col gap-2 font-sans">
                      <a
                        href="tel:+380689860016"
                        className="text-lg sm:text-xl font-bold text-slate-950 hover:text-edelvin-blue transition-colors flex items-center gap-2.5 w-fit"
                      >
                        <Phone className="w-4 h-4 text-edelvin-blue shrink-0" />
                        <span>+380 (68) 986-00-16</span>
                      </a>
                      <a
                        href="tel:+380961793454"
                        className="text-lg sm:text-xl font-bold text-slate-950 hover:text-edelvin-blue transition-colors flex items-center gap-2.5 w-fit"
                      >
                        <Phone className="w-4 h-4 text-edelvin-blue shrink-0" />
                        <span>+380 (96) 179-34-54</span>
                      </a>
                      <a
                        href="tel:+380987669737"
                        className="text-lg sm:text-xl font-bold text-slate-950 hover:text-edelvin-blue transition-colors flex items-center gap-2.5 w-fit"
                      >
                        <Phone className="w-4 h-4 text-edelvin-blue shrink-0" />
                        <span>+380 (98) 766-97-37</span>
                      </a>
                    </div>
                  </div>

                  {/* Email та Адреса компактно у 2 колонки для бездоганного вирівнювання з правою формою */}
                  <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[11px] font-sans text-slate-400 uppercase tracking-widest block mb-1 font-bold">
                        {t.contactSection.emailDept}
                      </span>
                      <div className="space-y-0.5 font-sans text-xs sm:text-sm text-slate-900">
                        <a href="mailto:print@edelvin.com.ua" className="hover:text-edelvin-blue block transition-colors">
                          print@edelvin.com.ua
                        </a>
                        <a href="mailto:etiqueta.es@gmail.com" className="hover:text-edelvin-blue block transition-colors">
                          etiqueta.es@gmail.com
                        </a>
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-sans text-slate-400 uppercase tracking-widest block mb-1 font-bold">
                        {t.contactSection.addressDept}
                      </span>
                      <span className="font-sans text-xs sm:text-sm text-slate-700 block">
                        {t.contactSection.addressVal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Права колонка: Форма */}
              <div className="lg:col-span-8 bg-white border border-slate-200 shadow-xl p-8 sm:p-12 rounded-xs flex flex-col justify-between">
                {formSubmitted ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-slate-950 text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-edelvin-blue" />
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-slate-950">
                      {t.contactSection.form.successTitle}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed font-normal">
                      {t.contactSection.form.successText}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          company: "",
                          requestType: "",
                          country: "",
                          message: "",
                          consent: false,
                        });
                      }}
                      className="mt-6 text-xs font-sans uppercase font-bold text-slate-950 hover:text-edelvin-blue border-b-2 border-slate-950 hover:border-edelvin-blue pb-1 cursor-pointer inline-block"
                    >
                      {t.contactSection.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await submitLeadToTelegram({
                        source: "Головна сторінка – Прямий зв'язок",
                        name: `${formData.firstName} ${formData.lastName}`.trim(),
                        phone: formData.phone,
                        email: formData.email,
                        company: formData.company,
                        requestType: formData.requestType,
                        country: formData.country,
                        message: formData.message,
                      });
                      setFormSubmitted(true);
                    }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5 font-sans">
                          {t.contactSection.form.firstName}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          placeholder={t.contactSection.form.firstNamePlaceholder}
                          className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5 font-sans">
                          {t.contactSection.form.lastName}
                        </label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          placeholder={t.contactSection.form.lastNamePlaceholder}
                          className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5 font-sans">
                          {t.contactSection.form.email}
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={t.contactSection.form.emailPlaceholder}
                          className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5 font-sans">
                          {t.contactSection.form.phone}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder={t.contactSection.form.phonePlaceholder}
                          className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5 font-sans">
                        {t.contactSection.form.company}
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder={t.contactSection.form.companyPlaceholder}
                        className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5 font-sans">
                        Повідомлення / параметри тиражу
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Опишіть ваш продукт: формат, тираж, матеріал, терміни..."
                        className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-slate-950 hover:bg-edelvin-blue text-white font-sans text-xs font-bold uppercase tracking-[0.2em] py-4 rounded-xs transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Надіслати запит на прорахунок</span>
                      <ArrowRight className="w-4 h-4 text-edelvin-blue" />
                    </button>
                  </form>
                )}
              </div>

            </div>
          </ScrollFadeIn>

        </div>
      </section>

    </div>
  );
}
