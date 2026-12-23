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
import { BESTSELLERS_BOOKS_ITEMS } from "@/data/shopData";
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
        className="fixed top-0 left-0 h-[2px] bg-[#9F7E42] z-50 pointer-events-none transition-all duration-150"
      />

      {/* TRIPTYCH EDITORIAL HERO — inspired by Taste Skill (Haus August) */}
      <section className="relative pt-[108px] sm:pt-[116px] bg-[#FAF6EE] text-[#1C1612] border-b border-[#E8E0D2] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[calc(100svh-116px)] lg:min-h-[580px] min-h-[76vh]">
          {/* Ліва фото-панель: Книги та оксамитова поліграфія */}
          <Link
            href="/shop"
            className="hidden lg:block lg:col-span-4 relative overflow-hidden bg-[#1D1916] group"
            aria-label="Перейти до книжкового магазину"
          >
            <Image
              src="/images/cart-editorial.jpg"
              alt="Оксамитові блокноти з тисненням золотою фольгою"
              fill
              priority
              sizes="33vw"
              className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101215]/60 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white">
              <div>
                <span className="font-serif text-2xl font-light block leading-tight">
                  Книги та блокноти
                </span>
                <span className="font-sans text-xs text-white/80 tracking-wide">
                  Дара Корній, бестселери та VIP-видання
                </span>
              </div>
              <ArrowRight className="w-5 h-5 text-[#E5C982] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Центральна типографічна колонка */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center px-6 sm:px-10 py-14 sm:py-20 bg-[#FAF6EE]">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-6">
              <Image
                src="/images/branding/ao-gold-crest-trans.png"
                alt="Альфа і Омега"
                fill
                priority
                className="object-contain"
              />
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-[68px] font-light tracking-[0.04em] text-[#1C1612] leading-[0.98] uppercase animate-slide-up">
              Альфа <br />і Омега
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#5A5248] font-normal max-w-xs leading-relaxed mt-6">
              Поліграфія, подарункове пакування та книгарня у Вінниці.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-3 w-full max-w-xs">
              <Link
                href="/shop"
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#241A13] hover:bg-[#9F7E42] text-[#FAF6EE] font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-300"
              >
                <span>Купити книги</span>
              </Link>
              <Link
                href="/shop/polygraphy"
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-[#D8CEBE] hover:border-[#9F7E42] text-[#1C1612] hover:text-[#9F7E42] font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-300"
              >
                <span>Поліграфія</span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setIsCatalogOpen(true);
              }}
              className="mt-6 font-sans text-xs tracking-[0.16em] uppercase text-[#7A7063] hover:text-[#1C1612] border-b border-[#D8CEBE] hover:border-[#1C1612] pb-0.5 transition-colors cursor-pointer"
            >
              Замовити індивідуальний тираж
            </button>
          </div>

          {/* Права фото-панель: Пакування та книги 7БЦ */}
          <Link
            href="/shop/polygraphy"
            className="lg:col-span-4 relative min-h-[300px] sm:min-h-[380px] lg:min-h-0 overflow-hidden bg-[#1D1916] group"
            aria-label="Перейти до магазину поліграфії"
          >
            <Image
              src="/images/calendars/calendar-1.jpg"
              alt="Квартальний настінний календар 2027 – друкована продукція Альфа і Омега"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101215]/60 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white">
              <div>
                <span className="font-serif text-2xl font-light block leading-tight">
                  Поліграфія зі складу
                </span>
                <span className="font-sans text-xs text-white/80 tracking-wide">
                  147 журналів, книг обліку, свідоцтв і дипломів
                </span>
              </div>
              <ArrowRight className="w-5 h-5 text-[#E5C982] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* ШВИДКИЙ ВИБІР: 2 ВІЗУАЛЬНІ ДВЕРІ ДЛЯ ПОКУПКИ */}
      <section className="py-10 sm:py-14 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/shop#dara-kornii"
              className="group relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden bg-[#FAF8F4] block"
            >
              <Image
                src="/images/shop/books/kornii-shelf-banner.webp"
                alt="Книжкова полиця Дари Корній"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101215]/75 via-[#101215]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-light leading-tight">
                    Книги Дари Корній
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-white/85 mt-1">
                    14 видань від 230 ₴ · є примірники з автографом
                  </p>
                </div>
                <span className="px-4 py-2 rounded-full bg-white text-[#101215] group-hover:bg-[#C8A962] font-sans text-xs font-medium tracking-wider uppercase transition-colors shrink-0">
                  Обрати
                </span>
              </div>
            </Link>

            <Link
              href="/catalog"
              className="group relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden bg-[#FAF8F4] block"
            >
              <Image
                src="/images/shop/books/kornii-shelf-banner.webp"
                alt="Друк книг та корпоративної поліграфії"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101215]/75 via-[#101215]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-light leading-tight">
                    Друк під ваш бренд
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-white/85 mt-1">
                    Етикетки, коробки, каталоги та книги 7БЦ на замовлення
                  </p>
                </div>
                <span className="px-4 py-2 rounded-full bg-white text-[#101215] group-hover:bg-[#C8A962] font-sans text-xs font-medium tracking-wider uppercase transition-colors shrink-0">
                  Каталог
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ЕКСКЛЮЗИВНА РІЗДВЯНА ПРОПОЗИЦІЯ: КНИЖКОВІ ПОДАРУНКИ ТОП-30 (ЗВЕРХУ НА ГОЛОВНІЙ) */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <ScrollFadeIn>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E8E2D7]">
              <div className="max-w-3xl">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#101215] tracking-[-0.015em] leading-[1.08]">
                  Книжкові подарунки до Різдва та Нового року
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-slate-600 font-normal max-w-md leading-relaxed">
                Добірка <strong className="text-[#101215] font-semibold">ТОП-30</strong> книжкових хітів у готовому святковому пакуванні з вітальною листівкою від «Альфа і Омега».
              </p>
            </div>
          </ScrollFadeIn>

          {/* Карусель з категорії Бестселери */}
          <PromCarousel
            title="Бестселери"
            items={BESTSELLERS_BOOKS_ITEMS.map((book) => ({
              id: book.id,
              title: `${book.title} — ${book.author}`,
              image: book.image,
              link: `/shop/${book.id}`,
            }))}
            direction="right"
          />

          {/* Нижня панель швидкого переходу */}
          <div className="mt-10 pt-8 border-t border-[#E8E2D7] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm font-sans text-slate-600">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9F7E42]" />
                <span>Готове святкове пакування зі стрічкою</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9F7E42]" />
                <span>Вітальна листівка-комплімент у комплекті</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9F7E42]" />
                <span>Натисніть на книгу, щоб переглянути опис</span>
              </span>
            </div>

            <Link
              href="/shop#bestsellers"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#101215] text-white hover:bg-[#9F7E42] transition-colors duration-300 font-sans text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer shrink-0"
            >
              <span>Переглянути всі книги</span>
            </Link>
          </div>
        </div>
      </section>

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
                  <h2 className="font-serif text-2xl sm:text-[30px] font-light text-[#101215] leading-snug group-hover:text-[#9F7E42] transition-colors duration-300">
                    Подаруйте історію, що зігріває взимку
                  </h2>
                  <p className="font-sans text-sm sm:text-[15px] text-slate-600 font-light leading-relaxed">
                    Найкращі подарунки – це ті, в яких живуть дивовижні історії. Цієї зими подаруйте не просто книгу, а маленький світ, сповнений добра, магії та чарівних пригод.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#101215] group-hover:text-[#9F7E42] transition-colors pt-4 border-t border-[#E8E2D7]">
                  <span>Замовити до Нового року</span>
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
                  <h2 className="font-serif text-2xl sm:text-[30px] font-light text-[#101215] leading-snug group-hover:text-[#9F7E42] transition-colors duration-300">
                    Підтримка, яку відчувають щодня
                  </h2>
                  <p className="font-sans text-sm sm:text-[15px] text-slate-600 font-light leading-relaxed">
                    Воркбуки, щоденники вдячності та колоди МАК – теплий спосіб підтримати команду, зняти напругу й нагадати про турботу без зайвих слів.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#101215] group-hover:text-[#9F7E42] transition-colors pt-4 border-t border-[#E8E2D7]">
                  <span>Підібрати набір для команди</span>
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

          <div className="border-t border-[#E8E2D7] divide-y divide-[#E8E2D7]">
            {CATALOG_CLUSTERS.map((cluster, idx) => (
              <ScrollFadeIn key={cluster.id} delay={idx * 40}>
                <Link
                  href={`/catalog#${cluster.id}`}
                  className="group py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-[#FAF8F4]/70 -mx-4 px-4 transition-colors duration-300"
                >
                  <h3 className="md:col-span-5 font-serif text-2xl sm:text-4xl font-light text-[#101215] group-hover:text-[#9F7E42] transition-colors">
                    {cluster.title}
                  </h3>
                  <p className="md:col-span-5 text-sm sm:text-base text-slate-600 font-light leading-relaxed">
                    {cluster.description}
                  </p>
                  <span className="md:col-span-2 md:text-right font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#101215] group-hover:text-[#9F7E42] transition-colors">
                    Переглянути
                  </span>
                </Link>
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
              <div className="space-y-5 group">
                <div className="relative aspect-[4/3] bg-[#FAF8F4] overflow-hidden">
                  <Image
                    src="/images/products/stationery-mockup.jpg"
                    alt="Фірмова продукція та пакування Альфа і Омега"
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-2xl sm:text-3xl font-light text-[#101215] group-hover:text-[#9F7E42] transition-colors">
                    Фірмові пакети, коробки та розгортки
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
                    Преміальні крафтові пакети, жорсткі коробки з ложементом, гаряче тиснення золотою фольгою та персоналізовані welcome-набори.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Кейс 2: Промислова рулонна етикетка */}
            <ScrollFadeIn delay={80}>
              <div className="space-y-5 group">
                <div className="relative aspect-[4/3] bg-[#FAF8F4] overflow-hidden">
                  <Image
                    src="/images/catalog/labels-roll-labels.jpg"
                    alt="Поліпропіленові рулонні етикетки для ліній розливу"
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-2xl sm:text-3xl font-light text-[#101215] group-hover:text-[#9F7E42] transition-colors">
                    Рулонні етикетки для ліній розливу
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
                    AccurioLabel 400 + плотер Scorpio Vorey: нанесення на флакони, банки та пляшки. Стійкість до вологи, олій та стирання.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Кейс 3: Конструкторські коробки та розгортки */}
            <ScrollFadeIn delay={160}>
              <div className="space-y-5 group">
                <div className="relative aspect-[4/3] bg-[#FAF8F4] overflow-hidden">
                  <Image
                    src="/images/branding/carton-dieline-packaging.jpg"
                    alt="Пакування та індивідуальні розгортки коробок"
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-2xl sm:text-3xl font-light text-[#101215] group-hover:text-[#9F7E42] transition-colors">
                    Коробки з висічкою та розгортки
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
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
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#101215] tracking-[-0.015em]">
                Матеріали та тактильність
              </h2>
              <span className="text-sm sm:text-base text-slate-600 font-light max-w-md">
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
                image: "/images/shop/books/kornii-shelf-banner.webp",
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
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                    <Image
                      src={mat.image}
                      alt={mat.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <h3 className="font-serif text-2xl font-light text-[#101215] group-hover:text-[#9F7E42] transition-colors duration-300">
                      {mat.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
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
                    className="px-7 py-3.5 bg-[#101215] text-white uppercase tracking-[0.18em] rounded-xs hover:bg-[#9F7E42] transition-colors inline-flex items-center justify-center"
                  >
                    <span>Технічні потужності B2B</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden group">
                  <Image
                    src="/images/production/plant-facade.jpg"
                    alt="Виробничий комплекс ТОВ «ТД «Альфа і Омега» у Вінниці"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

            {/* 5. ПРЯМИЙ ЗВ'ЯЗОК З ВИРОБНИЦТВОМ */}
            <section id="direct-contact" className="py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#E8E2D7] scroll-mt-24 relative">
        <div id="quote-request" className="absolute -top-24 left-0 pointer-events-none" />
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <ScrollFadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              
              {/* Ліва колонка: Інформація та прямі контакти */}
              <div className="lg:col-span-4 flex flex-col justify-between lg:py-8">
                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#101215] tracking-[-0.015em] leading-[1.1]">
                    {t.contactSection.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-light mt-4 leading-relaxed">
                    {t.contactSection.subtitle}
                  </p>
                </div>

                {/* Прямі контакти */}
                <div className="pt-6 border-t border-[#E8E2D7] mt-8 space-y-5">
                  <div>
                    <span className="text-[11px] font-sans text-[#9F7E42] uppercase tracking-[0.2em] block mb-3 font-medium">
                      {t.contactSection.phoneDept}
                    </span>
                    <div className="flex flex-col gap-2.5 font-sans">
                      <a
                        href="tel:+380689860016"
                        className="text-lg sm:text-xl font-medium text-[#101215] hover:text-[#9F7E42] transition-colors flex items-center gap-2.5 w-fit"
                      >
                        <Phone className="w-4 h-4 text-[#9F7E42] shrink-0" />
                        <span>+380 (68) 986-00-16</span>
                      </a>
                      <a
                        href="tel:+380961793454"
                        className="text-lg sm:text-xl font-medium text-[#101215] hover:text-[#9F7E42] transition-colors flex items-center gap-2.5 w-fit"
                      >
                        <Phone className="w-4 h-4 text-[#9F7E42] shrink-0" />
                        <span>+380 (96) 179-34-54</span>
                      </a>
                      <a
                        href="tel:+380987669737"
                        className="text-lg sm:text-xl font-medium text-[#101215] hover:text-[#9F7E42] transition-colors flex items-center gap-2.5 w-fit"
                      >
                        <Phone className="w-4 h-4 text-[#9F7E42] shrink-0" />
                        <span>+380 (98) 766-97-37</span>
                      </a>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E8E2D7] grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[11px] font-sans text-[#9F7E42] uppercase tracking-[0.2em] block mb-1.5 font-medium">
                        {t.contactSection.emailDept}
                      </span>
                      <div className="space-y-0.5 font-sans text-xs sm:text-sm text-[#101215]">
                        <a href="mailto:print@edelvin.com.ua" className="hover:text-[#9F7E42] block transition-colors">
                          print@edelvin.com.ua
                        </a>
                        <a href="mailto:etiqueta.es@gmail.com" className="hover:text-[#9F7E42] block transition-colors">
                          etiqueta.es@gmail.com
                        </a>
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-sans text-[#9F7E42] uppercase tracking-[0.2em] block mb-1.5 font-medium">
                        {t.contactSection.addressDept}
                      </span>
                      <span className="font-sans text-xs sm:text-sm text-slate-700 block">
                        {t.contactSection.addressVal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Права колонка: Чиста редакційна форма */}
              <div className="lg:col-span-8 bg-white border border-[#E8E2D7] p-8 sm:p-12 rounded-xs flex flex-col justify-between">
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
                      className="w-full bg-[#101215] hover:bg-[#9F7E42] text-white font-sans text-xs font-semibold uppercase tracking-[0.22em] py-4 rounded-xs transition-colors duration-300 cursor-pointer flex items-center justify-center"
                    >
                      <span>Надіслати запит на прорахунок</span>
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
