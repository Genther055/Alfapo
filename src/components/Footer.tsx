"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { lang } = useLanguage();
  const brandName = lang === "UA" ? "АЛЬФА І ОМЕГА" : "ALFA & OMEGA";

  return (
    <footer className="bg-[#0c0e10] text-slate-400 text-xs py-20 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          
          {/* Колонка 1: Бренд та реквізити */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-12 h-12 shrink-0">
                <Image
                  src="/images/ao-logo.png"
                  alt={brandName}
                  fill
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.16em] text-white uppercase group-hover:text-edelvin-blue transition-colors block">
                  {brandName}
                </span>
                <span className="font-sans text-xs text-slate-400 uppercase tracking-[0.14em] block mt-0.5 font-medium">
                  Поліграфічний комплекс • Вінниця • З 1998 року
                </span>
              </div>
            </Link>

            <p className="text-slate-400 font-normal text-xs sm:text-sm leading-relaxed max-w-sm">
              Виробничий комплекс повного циклу. Понад 1 000 000 одиниць поліграфічної продукції щомісяця: книги у твердій палітурці 7БЦ, серійні етикетки для бізнесу, упаковка та складське постачання паперу.
            </p>

            <div className="font-sans text-xs text-slate-400 pt-2 space-y-1">
              <div>21027, м. Вінниця, вул. 600-річчя, 17</div>
              <div>Безготівковий розрахунок з ПДВ • Казначейство</div>
            </div>
          </div>

          {/* Колонка 2: Виробничі напрями */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-sans text-xs uppercase font-bold tracking-[0.16em] text-white block mb-4">
              ВИРОБНИЦТВО
            </span>
            <ul className="space-y-2 text-slate-400 font-normal text-xs sm:text-sm">
              <li><Link href="/capabilities" className="text-white hover:text-edelvin-blue font-medium transition-colors">Виробничі можливості B2B</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition-colors">Книги у твердій палітурці 7БЦ</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition-colors">Презентаційні каталоги та журнали</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition-colors">Самоклейні етикетки та стікери</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition-colors">Цифровий друк Konica Minolta</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition-colors">Широкоформатний друк та контурна висічка</Link></li>
            </ul>
          </div>

          {/* Колонка 3: Склад і сервіс */}
          <div className="md:col-span-2 space-y-3">
            <span className="font-sans text-xs uppercase font-bold tracking-[0.16em] text-white block mb-4">
              МАГАЗИН ТА B2B
            </span>
            <ul className="space-y-2 text-slate-400 font-normal text-xs sm:text-sm">
              <li><Link href="/shop" className="hover:text-white transition-colors">Офісний папір А4 та А3</Link></li>
              <li><Link href="/shop" className="hover:text-white transition-colors">Шкільні журнали та бланки</Link></li>
              <li><Link href="/shop" className="hover:text-white transition-colors">Папки та архівні системи</Link></li>
              <li><Link href="/b2b" className="hover:text-white transition-colors">Договір B2B для компаній</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">Про мануфактуру</Link></li>
            </ul>
          </div>

          {/* Колонка 4: Прямі контакти */}
          <div className="md:col-span-3 space-y-4 font-sans text-xs">
            <span className="font-sans text-xs uppercase font-bold tracking-[0.16em] text-white block mb-4">
              ПРЯМІ КОНТАКТИ
            </span>
            
            <div className="space-y-1.5">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Зв'язок з нами:</span>
              <a href="tel:+380689860016" className="text-slate-200 hover:text-edelvin-blue block font-semibold transition-colors text-sm">
                +380 (68) 986-00-16
              </a>
              <a href="tel:+380961793454" className="text-slate-200 hover:text-edelvin-blue block font-semibold transition-colors text-sm">
                +380 (96) 179-34-54
              </a>
              <a href="tel:+380987669737" className="text-slate-200 hover:text-edelvin-blue block font-semibold transition-colors text-sm">
                +380 (98) 766-97-37
              </a>
              <a
                href="https://t.me/edelveis_i_k_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-white block font-semibold transition-colors text-xs pt-1"
              >
                Telegram: @edelveis_i_k_bot
              </a>
              <span className="text-slate-500 text-[11px] block">print@edelvin.com.ua</span>
            </div>

            {/* Соціальні мережі */}
            <div className="pt-2">
              <span className="text-slate-500 block text-[10px] uppercase font-bold mb-2.5">Ми в соцмережах:</span>
              <div className="flex items-center gap-3.5">
                <a
                  href="https://www.instagram.com/alfa_i_omega_vinn?fqnt=MXRndmVjcnhjNHB2YQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Альфа і Омега"
                  className="text-slate-200 hover:text-white hover:scale-110 transition-all duration-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
                    <circle cx="12" cy="12" r="4.3" />
                    <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/share/1CHtD77ePQ/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Альфа і Омега"
                  className="text-slate-200 hover:text-white hover:scale-110 transition-all duration-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.988H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Нижня лінія */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-slate-500">
          <div>
            © {new Date().getFullYear()}{" "}
            {lang === "UA" ? "ТОВ «Альфа і Омега». Всі права захищено." : "ALFA & OMEGA. All rights reserved."}
          </div>
          <div className="flex gap-6">
            <span>Наша локація: м. Вінниця, вул. 600-річчя, 17</span>
            <span>Поліграфія замкнутого циклу</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
