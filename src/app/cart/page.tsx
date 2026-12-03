"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Paperclip,
  Check,
  X,
} from "lucide-react";
import { submitLeadToTelegram } from "@/lib/telegram";

const ORDER_CATEGORIES = [
  "Рулонні та самоклейні етикетки",
  "Книги у твердій палітурці 7БЦ",
  "Коробки, шоубокси та пакування",
  "Візитівки, флаєри, буклети",
  "Корпоративна поліграфія",
  "Новорічні та подарункові набори",
  "Wellbeing, воркбуки та МАК-карти",
  "Календарі та сувеніри",
  "Широкоформатний друк",
  "Індивідуальне замовлення",
];

export default function CartPage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [deliveryType, setDeliveryType] = useState<"pickup" | "novaposhta">("pickup");
  const [paymentType, setPaymentType] = useState<"vat" | "transfer">("vat");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const fd = new FormData(e.currentTarget);

    await submitLeadToTelegram(
      {
        source: "Сторінка замовлення та прорахунку",
        name: String(fd.get("customer") || ""),
        phone: String(fd.get("phone") || ""),
        email: String(fd.get("email") || ""),
        quantity: String(fd.get("quantity") || ""),
        delivery:
          deliveryType === "pickup"
            ? "Самовивіз (м. Вінниця, вул. 600-річчя, 17)"
            : "Нова Пошта (по всій Україні)",
        payment:
          paymentType === "vat"
            ? "Безготівковий з ПДВ / Казначейство"
            : "Оплата за реквізитами (ФОП / переказ)",
        items:
          selectedProducts.length > 0
            ? selectedProducts.map((p) => `• ${p}`).join("\n")
            : "Не обрано (див. коментар)",
        message: String(fd.get("notes") || ""),
      },
      attachment
    );

    setIsSubmitting(false);
    setOrderSent(true);
  };

  return (
    <div className="bg-white min-h-screen py-14 sm:py-20 text-slate-900 selection:bg-edelvin-blue selection:text-white">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Заголовок сторінки */}
        <div className="pb-10 sm:pb-12 border-b border-slate-200 mb-12 sm:mb-16">
          <span className="font-sans text-xs font-bold tracking-[0.26em] text-edelvin-blue uppercase block mb-3">
            ІНДИВІДУАЛЬНИЙ ПРОРАХУНОК ТА ЗАМОВЛЕННЯ
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-slate-950 leading-[1.08]">
              Оформлення запиту на друк
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-normal max-w-xl leading-relaxed">
              Онлайн-оплата на сайті наразі на етапі впровадження. Оберіть потрібні напрями та залиште контакти – наш менеджер підготує точний прорахунок під ваш тираж.
            </p>
          </div>
        </div>

        {orderSent ? (
          <div className="max-w-2xl mx-auto py-16 text-center space-y-6">
            <CheckCircle2 className="w-14 h-14 text-edelvin-blue mx-auto stroke-[1.5]" />
            <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-slate-400 block">
              Запит успішно передано менеджеру
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-slate-950">
              Дякуємо за звернення
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-lg mx-auto">
              Менеджер «Альфа і Омега» вже отримав ваш запит, перевірить деталі та зв&apos;яжеться з вами найближчим часом.
            </p>
            <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setOrderSent(false);
                  setSelectedProducts([]);
                  setAttachment(null);
                }}
                className="bg-white border border-slate-950 text-slate-950 px-7 py-3.5 font-sans text-xs uppercase tracking-widest font-bold hover:bg-slate-950 hover:text-white transition-colors cursor-pointer rounded-xs"
              >
                Надіслати ще один запит
              </button>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 bg-slate-950 text-white px-7 py-3.5 font-sans text-xs uppercase tracking-widest font-bold hover:bg-edelvin-blue transition-colors rounded-xs"
              >
                <span>Повернутися до каталогу</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* ЛІВА КОЛОНКА: ЧИСТА ЕДИТОРІАЛ-ПОДАЧА БЕЗ СІРИХ І ТЕМНИХ ПЛАШОК */}
            <div className="lg:col-span-5 flex flex-col gap-8 lg:border-r lg:border-slate-200 lg:pr-14">
              <div className="space-y-8">
                {/* Студійне фото продукції */}
                <div className="space-y-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs border border-slate-200 bg-white">
                    <Image
                      src="/images/cart-editorial.jpg"
                      alt="Подарункові оксамитові блокноти з золотим тисненням Альфа і Омега"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-sans text-slate-400">
                    <span>Власне виробництво у Вінниці • З 2018 року</span>
                    <Link
                      href="/catalog"
                      className="text-slate-900 font-semibold hover:text-edelvin-blue transition-colors inline-flex items-center gap-1"
                    >
                      <span>Каталог</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                {/* 3 легкі кроки на чистому білому фоні з тонкими лініями */}
                <div className="space-y-4">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 block">
                    Як відбувається замовлення
                  </span>
                  <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                    <div className="py-3.5 flex items-baseline gap-5">
                      <span className="font-serif text-xl text-edelvin-blue shrink-0">01</span>
                      <p className="font-sans text-sm text-slate-700 leading-relaxed">
                        Обираєте напрями продукції, вказуєте орієнтовний тираж або прикріплюєте макет.
                      </p>
                    </div>
                    <div className="py-3.5 flex items-baseline gap-5">
                      <span className="font-serif text-xl text-edelvin-blue shrink-0">02</span>
                      <p className="font-sans text-sm text-slate-700 leading-relaxed">
                        Менеджер підбирає оптимальні матеріали, перевіряє файл і надсилає точний розрахунок.
                      </p>
                    </div>
                    <div className="py-3.5 flex items-baseline gap-5">
                      <span className="font-serif text-xl text-edelvin-blue shrink-0">03</span>
                      <p className="font-sans text-sm text-slate-700 leading-relaxed">
                        Запускаємо друк у Вінниці та доставляємо по всій Україні.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Прямі контакти на чистому білому фоні */}
              <div className="pt-6 border-t border-slate-200 space-y-5">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-edelvin-blue block">
                  Прямий зв&apos;язок із менеджером
                </span>

                <div className="space-y-2 font-sans">
                  <a
                    href="tel:+380689860016"
                    className="text-lg font-semibold text-slate-950 hover:text-edelvin-blue transition-colors flex items-center gap-3 w-fit"
                  >
                    <Phone className="w-4 h-4 text-edelvin-blue shrink-0" />
                    <span>+380 (68) 986-00-16</span>
                  </a>
                  <a
                    href="tel:+380961793454"
                    className="text-lg font-semibold text-slate-950 hover:text-edelvin-blue transition-colors flex items-center gap-3 w-fit"
                  >
                    <Phone className="w-4 h-4 text-edelvin-blue shrink-0" />
                    <span>+380 (96) 179-34-54</span>
                  </a>
                  <a
                    href="tel:+380987669737"
                    className="text-lg font-semibold text-slate-950 hover:text-edelvin-blue transition-colors flex items-center gap-3 w-fit"
                  >
                    <Phone className="w-4 h-4 text-edelvin-blue shrink-0" />
                    <span>+380 (98) 766-97-37</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-slate-100 text-xs font-sans text-slate-600">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-1">
                      <Mail className="w-3.5 h-3.5 text-edelvin-blue" />
                      <span>Електронна пошта</span>
                    </span>
                    <a href="mailto:print@edelvin.com.ua" className="block text-slate-900 hover:text-edelvin-blue transition-colors">
                      print@edelvin.com.ua
                    </a>
                    <a href="mailto:etiqueta.es@gmail.com" className="block text-slate-900 hover:text-edelvin-blue transition-colors">
                      etiqueta.es@gmail.com
                    </a>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-edelvin-blue" />
                      <span>Наша локація</span>
                    </span>
                    <p className="text-slate-900">м. Вінниця, вул. 600-річчя, 17</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ПРАВА КОЛОНКА: ЧИСТА БІЛА ФОРМА БЕЗ ПОРОЖНІХ ПРОМІЖКІВ */}
            <div className="lg:col-span-7 bg-white space-y-8">
              <form onSubmit={handleCheckout} className="space-y-7 text-xs font-sans">
                <div className="space-y-8">
                  {/* Вибір напрямів продукції */}
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-edelvin-blue block mb-1">
                          Що саме плануєте друкувати?
                        </span>
                        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950">
                          Оберіть напрями та параметри
                        </h2>
                      </div>
                      {selectedProducts.length > 0 && (
                        <span className="text-xs font-sans text-edelvin-blue font-semibold shrink-0">
                          Обрано: {selectedProducts.length}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {ORDER_CATEGORIES.map((item) => {
                        const isSelected = selectedProducts.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleProduct(item)}
                            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-sans rounded-full border transition-all cursor-pointer ${
                              isSelected
                                ? "border-edelvin-blue bg-blue-50/70 text-edelvin-blue font-semibold"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-950 hover:text-slate-950"
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Контактні поля */}
                  <div className="pt-6 border-t border-slate-200 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-widest mb-2">
                          Контактна особа або компанія *
                        </label>
                        <input
                          name="customer"
                          type="text"
                          required
                          className="w-full bg-white border border-slate-200 px-4 py-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs placeholder:text-slate-400"
                          placeholder="Ім'я або назва компанії"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-widest mb-2">
                          Контактний номер телефону *
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          required
                          className="w-full bg-white border border-slate-200 px-4 py-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs placeholder:text-slate-400"
                          placeholder="+380 (__) ___-__-__"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-widest mb-2">
                          Email (за бажанням)
                        </label>
                        <input
                          name="email"
                          type="email"
                          className="w-full bg-white border border-slate-200 px-4 py-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs placeholder:text-slate-400"
                          placeholder="name@company.ua"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-widest mb-2">
                          Орієнтовний тираж та формат
                        </label>
                        <input
                          name="quantity"
                          type="text"
                          className="w-full bg-white border border-slate-200 px-4 py-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs placeholder:text-slate-400"
                          placeholder="Напр.: 500 шт, А5 або етикетка 50×80 мм"
                        />
                      </div>
                    </div>

                    {/* Спосіб отримання та форма оплати – чистий типографічний дизайнерський блок без іконок */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-2.5">
                        <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-[0.2em]">
                          Спосіб отримання
                        </label>
                        <div className="grid grid-cols-2 border border-slate-200 rounded-xs divide-x divide-slate-200 bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setDeliveryType("pickup")}
                            className={`relative px-4 py-3.5 text-left transition-all cursor-pointer ${
                              deliveryType === "pickup"
                                ? "bg-white text-slate-950"
                                : "bg-white text-slate-400 hover:text-slate-800"
                            }`}
                          >
                            <span
                              className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                                deliveryType === "pickup" ? "bg-edelvin-blue" : "bg-transparent"
                              }`}
                            />
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className={`font-serif text-base leading-none ${deliveryType === "pickup" ? "text-slate-950" : "text-slate-500"}`}>
                                Самовивіз
                              </span>
                              <span
                                className={`w-2.5 h-2.5 rounded-full border transition-all shrink-0 ${
                                  deliveryType === "pickup"
                                    ? "border-edelvin-blue bg-edelvin-blue"
                                    : "border-slate-300 bg-white"
                                }`}
                              />
                            </div>
                            <span className="block text-[10px] font-sans tracking-wide text-slate-400">
                              м. Вінниця
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeliveryType("novaposhta")}
                            className={`relative px-4 py-3.5 text-left transition-all cursor-pointer ${
                              deliveryType === "novaposhta"
                                ? "bg-white text-slate-950"
                                : "bg-white text-slate-400 hover:text-slate-800"
                            }`}
                          >
                            <span
                              className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                                deliveryType === "novaposhta" ? "bg-edelvin-blue" : "bg-transparent"
                              }`}
                            />
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className={`font-serif text-base leading-none ${deliveryType === "novaposhta" ? "text-slate-950" : "text-slate-500"}`}>
                                Нова Пошта
                              </span>
                              <span
                                className={`w-2.5 h-2.5 rounded-full border transition-all shrink-0 ${
                                  deliveryType === "novaposhta"
                                    ? "border-edelvin-blue bg-edelvin-blue"
                                    : "border-slate-300 bg-white"
                                }`}
                              />
                            </div>
                            <span className="block text-[10px] font-sans tracking-wide text-slate-400">
                              По всій Україні
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-[0.2em]">
                          Зручна форма оплати
                        </label>
                        <div className="grid grid-cols-2 border border-slate-200 rounded-xs divide-x divide-slate-200 bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setPaymentType("vat")}
                            className={`relative px-4 py-3.5 text-left transition-all cursor-pointer ${
                              paymentType === "vat"
                                ? "bg-white text-slate-950"
                                : "bg-white text-slate-400 hover:text-slate-800"
                            }`}
                          >
                            <span
                              className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                                paymentType === "vat" ? "bg-edelvin-blue" : "bg-transparent"
                              }`}
                            />
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className={`font-serif text-base leading-none ${paymentType === "vat" ? "text-slate-950" : "text-slate-500"}`}>
                                З ПДВ
                              </span>
                              <span
                                className={`w-2.5 h-2.5 rounded-full border transition-all shrink-0 ${
                                  paymentType === "vat"
                                    ? "border-edelvin-blue bg-edelvin-blue"
                                    : "border-slate-300 bg-white"
                                }`}
                              />
                            </div>
                            <span className="block text-[10px] font-sans tracking-wide text-slate-400">
                              Рахунок • Казна
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setPaymentType("transfer")}
                            className={`relative px-4 py-3.5 text-left transition-all cursor-pointer ${
                              paymentType === "transfer"
                                ? "bg-white text-slate-950"
                                : "bg-white text-slate-400 hover:text-slate-800"
                            }`}
                          >
                            <span
                              className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                                paymentType === "transfer" ? "bg-edelvin-blue" : "bg-transparent"
                              }`}
                            />
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className={`font-serif text-base leading-none ${paymentType === "transfer" ? "text-slate-950" : "text-slate-500"}`}>
                                За реквізитами
                              </span>
                              <span
                                className={`w-2.5 h-2.5 rounded-full border transition-all shrink-0 ${
                                  paymentType === "transfer"
                                    ? "border-edelvin-blue bg-edelvin-blue"
                                    : "border-slate-300 bg-white"
                                }`}
                              />
                            </div>
                            <span className="block text-[10px] font-sans tracking-wide text-slate-400">
                              ФОП • переказ
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-widest mb-2">
                        Коментар або технічне завдання
                      </label>
                      <textarea
                        name="notes"
                        rows={3}
                        className="w-full bg-white border border-slate-200 px-4 py-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs resize-none placeholder:text-slate-400"
                        placeholder="Опишіть бажані матеріали, оздоблення (фольга, ламінація, висічка) або інші побажання..."
                      />
                    </div>

                    {/* Прикріплення макета на чистому білому фоні */}
                    <div>
                      <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-widest mb-2">
                        Прикріпити макет або файл ТЗ (за наявності)
                      </label>
                      {attachment ? (
                        <div className="flex items-center justify-between px-4 py-3 bg-white border border-edelvin-blue rounded-xs text-xs text-slate-900">
                          <span className="truncate max-w-[320px] flex items-center gap-2">
                            <Paperclip className="w-3.5 h-3.5 text-edelvin-blue shrink-0" />
                            <span className="truncate font-medium">{attachment.name}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setAttachment(null)}
                            className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                            aria-label="Видалити файл"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="flex items-center justify-center gap-2.5 w-full px-4 py-3.5 border border-dashed border-slate-300 hover:border-edelvin-blue bg-white text-slate-600 hover:text-slate-950 rounded-xs cursor-pointer transition-colors text-xs">
                          <Paperclip className="w-4 h-4 text-edelvin-blue" />
                          <span>Обрати файл (PDF, AI, CDR, PNG, JPG, ZIP)</span>
                          <input
                            type="file"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null;
                              setAttachment(file);
                            }}
                          />
                        </label>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-950 text-white py-4 px-6 uppercase tracking-[0.2em] text-xs font-bold hover:bg-edelvin-blue transition-colors cursor-pointer rounded-xs flex items-center justify-center gap-2.5 disabled:opacity-60"
                  >
                    <span>{isSubmitting ? "Надсилаємо запит..." : "Надіслати запит менеджеру"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Нижня лінія гарантій виробництва на чистому білому фоні – заповнює праву колонку гармонійно */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 font-sans">
                <div className="space-y-1">
                  <span className="font-serif text-base text-slate-950 block">Перевірка макета</span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Безкоштовна додрукарська перевірка файлів перед запуском у тираж.
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="font-serif text-base text-slate-950 block">Сигнальний зразок</span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Можливість виготовлення тестового зразка для узгодження кольору й матеріалів.
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="font-serif text-base text-slate-950 block">Повний цикл</span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Виробництво без посередників у Вінниці та дбайлива доставка по Україні.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
