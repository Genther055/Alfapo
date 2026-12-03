"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Truck,
  Building2,
  Phone,
  Mail,
  MapPin,
  Paperclip,
  FileText,
  Check,
  X,
} from "lucide-react";
import { submitLeadToTelegram } from "@/lib/telegram";

const ORDER_CATEGORIES = [
  "Рулонні та самоклейні етикетки",
  "Книги у твердій палітурці 7БЦ",
  "Коробки, шоубокси та пакування",
  "Візитівки, флаєри, буклети",
  "Корпоративна поліграфія та бланки",
  "Новорічні та подарункові набори",
  "Wellbeing, воркбуки та МАК-карти",
  "Календарі та сувенірна продукція",
  "Широкоформатний друк і стенди",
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
        {/* Заголовок */}
        <div className="pb-10 border-b border-slate-200 mb-12">
          <span className="font-sans text-xs font-bold tracking-[0.25em] text-edelvin-blue uppercase block mb-3">
            ІНДИВІДУАЛЬНИЙ ПРОРАХУНОК ТА ЗАМОВЛЕННЯ
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-slate-950">
            Оформлення запиту на друк
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-normal mt-4 max-w-3xl leading-relaxed">
            Онлайн-оплата на сайті наразі на етапі впровадження. Оберіть потрібні позиції нижче та залиште контакти – наш менеджер підготує точний прорахунок вартості та узгодить параметри тиражу.
          </p>
        </div>

        {orderSent ? (
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 p-10 sm:p-14 text-center space-y-6 shadow-sm rounded-xs">
            <CheckCircle2 className="w-14 h-14 text-edelvin-blue mx-auto" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-slate-500 block">
              Запит успішно передано менеджеру
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-950">
              Дякуємо за звернення
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-lg mx-auto">
              Менеджер «Альфа і Омега» вже отримав ваш запит, перевірить деталі та зв&apos;яжеться з вами найближчим часом.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* ЛІВА ЧАСТИНА: ВИБІР ПРОДУКЦІЇ, ЕТАПИ ТА КОНТАКТИ (ВИРІВНЯНА ПО ВИСОТІ З ФОРМОЮ) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              {/* Вибір напрямів продукції */}
              <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-xs space-y-5 shadow-xs">
                <div>
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-edelvin-blue block mb-1.5">
                    Крок 1 • Вибір напряму
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950">
                    Що саме плануєте друкувати?
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 mt-1">
                    Оберіть один або кілька напрямів – вони автоматично додадуться до вашого запиту.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ORDER_CATEGORIES.map((item) => {
                    const isSelected = selectedProducts.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleProduct(item)}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-sans border rounded-xs transition-all cursor-pointer ${
                          isSelected
                            ? "bg-slate-950 text-white border-slate-950 font-semibold shadow-xs"
                            : "bg-slate-50/80 text-slate-800 border-slate-200 hover:border-slate-950 hover:bg-white"
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? "border-blue-400 bg-blue-500/20 text-blue-300"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-sans">
                  <span className="text-slate-500">
                    Обрано позицій: <strong className="text-slate-950">{selectedProducts.length}</strong>
                  </span>
                  <Link
                    href="/catalog"
                    className="font-bold text-slate-950 hover:text-edelvin-blue transition-colors inline-flex items-center gap-1"
                  >
                    <span>Переглянути весь каталог</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Як відбувається оформлення */}
              <div className="bg-slate-50 border border-slate-200 p-6 sm:p-7 rounded-xs space-y-3.5">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 block">
                  Як відбувається замовлення
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-xs text-slate-700 leading-relaxed">
                  <div className="space-y-1">
                    <span className="font-bold text-edelvin-blue text-sm block">01</span>
                    <p>Залишаєте заявку з описом виробу, тиражем або макетом.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-edelvin-blue text-sm block">02</span>
                    <p>Менеджер підбирає матеріали та надсилає точну вартість.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-edelvin-blue text-sm block">03</span>
                    <p>Запускаємо друк у Вінниці та доставляємо по Україні.</p>
                  </div>
                </div>
              </div>

              {/* Акцентний темно-синій блок прямих контактів */}
              <div className="bg-slate-950 text-white border border-slate-900 p-6 sm:p-8 rounded-xs space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-blue-400 block">
                    Прямий зв&apos;язок із менеджером
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans">
                    <a
                      href="tel:+380689860016"
                      className="text-base font-bold text-white hover:text-blue-400 transition-colors flex items-center gap-2 w-fit"
                    >
                      <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>+380 (68) 986-00-16</span>
                    </a>
                    <a
                      href="tel:+380961793454"
                      className="text-base font-bold text-white hover:text-blue-400 transition-colors flex items-center gap-2 w-fit"
                    >
                      <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>+380 (96) 179-34-54</span>
                    </a>
                    <a
                      href="tel:+380987669737"
                      className="text-base font-bold text-white hover:text-blue-400 transition-colors flex items-center gap-2 w-fit"
                    >
                      <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>+380 (98) 766-97-37</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-slate-300">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-blue-400" />
                      <span>Електронна пошта</span>
                    </span>
                    <a href="mailto:print@edelvin.com.ua" className="block hover:text-white transition-colors">
                      print@edelvin.com.ua
                    </a>
                    <a href="mailto:etiqueta.es@gmail.com" className="block hover:text-white transition-colors">
                      etiqueta.es@gmail.com
                    </a>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" />
                      <span>Наша локація</span>
                    </span>
                    <p className="text-slate-200">м. Вінниця, вул. 600-річчя, 17</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ПРАВА ЧАСТИНА: АКТИВНА ФОРМА ЗАПИТУ */}
            <div className="lg:col-span-6 bg-slate-50/70 border border-slate-200 p-7 sm:p-10 flex flex-col justify-between shadow-sm rounded-xs">
              <div className="border-b border-slate-200 pb-4 mb-6">
                <span className="font-sans text-[11px] font-bold tracking-[0.22em] text-edelvin-blue uppercase block mb-1.5">
                  Крок 2 • Заявка на прорахунок
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-slate-950">
                  Дані для розрахунку вартості
                </h2>
              </div>

              <form onSubmit={handleCheckout} className="space-y-5 text-xs font-sans flex-1 flex flex-col justify-between">
                <div>
                  <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                    Контактна особа або назва компанії *
                  </label>
                  <input
                    name="customer"
                    type="text"
                    required
                    className="w-full bg-white border border-slate-300 p-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs"
                    placeholder="Ім'я або назва компанії"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                      Контактний номер телефону *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      className="w-full bg-white border border-slate-300 p-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs"
                      placeholder="+380 (__) ___-__-__"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                      Email (за бажанням)
                    </label>
                    <input
                      name="email"
                      type="email"
                      className="w-full bg-white border border-slate-300 p-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs"
                      placeholder="name@company.ua"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                    Орієнтовний тираж та формат
                  </label>
                  <input
                    name="quantity"
                    type="text"
                    className="w-full bg-white border border-slate-300 p-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs"
                    placeholder="Наприклад: 500 шт, формат А5 або рулонна етикетка 50×80 мм"
                  />
                </div>

                {/* Спосіб отримання */}
                <div className="space-y-2 pt-1">
                  <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1">
                    Спосіб отримання
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryType("pickup")}
                      className={`p-3.5 text-left border rounded-xs transition-all cursor-pointer ${
                        deliveryType === "pickup"
                          ? "border-slate-950 ring-1 ring-slate-950 bg-white text-slate-950 font-bold shadow-xs"
                          : "border-slate-200 bg-white/70 text-slate-600 hover:border-slate-400 hover:bg-white"
                      }`}
                    >
                      <Building2 className="w-4 h-4 mb-1 text-edelvin-blue" />
                      <span className="block text-xs">Самовивіз</span>
                      <span className="text-[10px] font-normal text-slate-500">м. Вінниця, вул. 600-річчя, 17</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryType("novaposhta")}
                      className={`p-3.5 text-left border rounded-xs transition-all cursor-pointer ${
                        deliveryType === "novaposhta"
                          ? "border-slate-950 ring-1 ring-slate-950 bg-white text-slate-950 font-bold shadow-xs"
                          : "border-slate-200 bg-white/70 text-slate-600 hover:border-slate-400 hover:bg-white"
                      }`}
                    >
                      <Truck className="w-4 h-4 mb-1 text-edelvin-blue" />
                      <span className="block text-xs">Нова Пошта</span>
                      <span className="text-[10px] font-normal text-slate-500">Доставка по всій Україні</span>
                    </button>
                  </div>
                </div>

                {/* Форма розрахунку */}
                <div className="space-y-2 pt-1">
                  <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1">
                    Зручна форма оплати
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentType("vat")}
                      className={`p-3.5 text-left border rounded-xs transition-all cursor-pointer ${
                        paymentType === "vat"
                          ? "border-slate-950 ring-1 ring-slate-950 bg-white text-slate-950 font-bold shadow-xs"
                          : "border-slate-200 bg-white/70 text-slate-600 hover:border-slate-400 hover:bg-white"
                      }`}
                    >
                      <Building2 className="w-4 h-4 mb-1 text-edelvin-blue" />
                      <span className="block text-xs">Безготівка з ПДВ</span>
                      <span className="text-[10px] font-normal text-slate-500">Рахунок / Казначейство</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentType("transfer")}
                      className={`p-3.5 text-left border rounded-xs transition-all cursor-pointer ${
                        paymentType === "transfer"
                          ? "border-slate-950 ring-1 ring-slate-950 bg-white text-slate-950 font-bold shadow-xs"
                          : "border-slate-200 bg-white/70 text-slate-600 hover:border-slate-400 hover:bg-white"
                      }`}
                    >
                      <FileText className="w-4 h-4 mb-1 text-edelvin-blue" />
                      <span className="block text-xs">Оплата за реквізитами</span>
                      <span className="text-[10px] font-normal text-slate-500">Рахунок для ФОП / переказ</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                    Коментар або технічне завдання
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    className="w-full bg-white border border-slate-300 p-3.5 text-slate-950 text-sm focus:outline-none focus:border-slate-950 transition-colors rounded-xs resize-none"
                    placeholder="Опишіть бажані матеріали, оздоблення (фольга, ламінація, висічка) або інші побажання..."
                  />
                </div>

                {/* Прикріплення макета */}
                <div>
                  <label className="block text-slate-700 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                    Прикріпити макет або файл ТЗ (за наявності)
                  </label>
                  {attachment ? (
                    <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xs text-xs text-slate-800">
                      <span className="truncate max-w-[260px] flex items-center gap-2">
                        <Paperclip className="w-3.5 h-3.5 text-edelvin-blue shrink-0" />
                        <span className="truncate">{attachment.name}</span>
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
                    <label className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-dashed border-slate-300 hover:border-slate-950 bg-slate-50/70 hover:bg-white text-slate-600 hover:text-slate-950 rounded-xs cursor-pointer transition-colors text-xs">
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

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 bg-slate-950 text-white py-4 px-6 uppercase tracking-[0.18em] text-xs font-bold hover:bg-edelvin-blue transition-colors cursor-pointer rounded-xs flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>{isSubmitting ? "Надсилаємо запит..." : "Надіслати запит менеджеру"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
