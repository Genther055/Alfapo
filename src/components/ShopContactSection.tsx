"use client";

import React, { useState } from "react";
import { Phone, Send, CheckCircle2, Gift } from "lucide-react";
import { submitLeadToTelegram } from "@/lib/telegram";

interface ShopContactSectionProps {
  productName: string;
}

export default function ShopContactSection({
  productName,
}: ShopContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [qty, setQty] = useState("1 шт");
  const [giftWrap, setGiftWrap] = useState(false);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const extraNotes = [
      giftWrap ? "Потрібне святкове подарункове пакування з вітальною листівкою" : "",
      notes.trim(),
    ]
      .filter(Boolean)
      .join(" | ");

    const res = await submitLeadToTelegram({
      source: "Книжковий магазин · Сторінка книги",
      product: productName,
      name,
      phone,
      quantity: qty || "1 шт",
      message: extraNotes || `Запит щодо книги: ${productName}`,
    });

    setIsSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || "Не вдалося надіслати запит. Спробуйте ще раз.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="order-section"
      className="bg-[#FAF8F4] border-t border-[#E8E2D7] py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Ліва колонка */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9F7E42] block">
                Прямий зв&apos;язок · Альфа і Омега
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#101215] leading-[1.08]">
                Замовити книгу або уточнити ціну
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-600 font-light leading-relaxed max-w-md">
                Залиште контакт – менеджер повідомить актуальну вартість, наявність
                на складі у Вінниці та умови доставки по всій Україні.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E8E2D7] space-y-3">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 block">
                Телефони для консультації
              </span>
              <div className="space-y-2.5">
                <a
                  href="tel:+380689860016"
                  className="flex items-center gap-3 text-lg font-sans font-medium text-[#101215] hover:text-[#9F7E42] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#9F7E42]" />
                  <span>+380 (68) 986-00-16</span>
                </a>
                <a
                  href="tel:+380987669737"
                  className="flex items-center gap-3 text-lg font-sans font-medium text-[#101215] hover:text-[#9F7E42] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#9F7E42]" />
                  <span>+380 (98) 766-97-37</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E8E2D7] grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans text-xs">
              <div>
                <span className="uppercase tracking-[0.18em] text-slate-400 font-semibold block mb-1.5">
                  Самовивіз
                </span>
                <p className="text-sm text-[#101215]">
                  м. Вінниця, вул. 600-річчя, 17
                </p>
              </div>
              <div>
                <span className="uppercase tracking-[0.18em] text-slate-400 font-semibold block mb-1.5">
                  Доставка
                </span>
                <p className="text-sm text-[#101215]">
                  Нова Пошта по всій Україні
                </p>
              </div>
            </div>
          </div>

          {/* Права колонка – чиста біла картка форми */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E8E2D7] p-6 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#FAF8F4] border border-[#C8A962] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#9F7E42]" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#101215] font-normal">
                    Запит успішно надіслано
                  </h3>
                  <p className="font-sans text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Дякуємо! Наш менеджер найближчим часом зв&apos;яжеться з вами
                    щодо видання {productName}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setQty("1 шт");
                      setGiftWrap(false);
                      setNotes("");
                    }}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#9F7E42] hover:text-[#101215] transition-colors cursor-pointer"
                  >
                    Надіслати ще один запит
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101215] mb-2">
                        Ваше ім&apos;я *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Олена"
                        className="w-full px-4 py-3 text-sm font-sans bg-white border border-[#E8E2D7] focus:border-[#9F7E42] focus:outline-none text-[#101215] placeholder:text-slate-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101215] mb-2">
                        Номер телефону *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+380"
                        className="w-full px-4 py-3 text-sm font-sans bg-white border border-[#E8E2D7] focus:border-[#9F7E42] focus:outline-none text-[#101215] placeholder:text-slate-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                    <div>
                      <label className="block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101215] mb-2">
                        Кількість примірників
                      </label>
                      <input
                        type="text"
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                        placeholder="1 шт"
                        className="w-full px-4 py-3 text-sm font-sans bg-white border border-[#E8E2D7] focus:border-[#9F7E42] focus:outline-none text-[#101215] placeholder:text-slate-400 transition-colors"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setGiftWrap((v) => !v)}
                      className={`w-full px-4 py-3 border text-left font-sans text-xs tracking-wide flex items-center gap-2.5 transition-colors cursor-pointer ${
                        giftWrap
                          ? "border-[#9F7E42] bg-[#FAF8F4] text-[#101215]"
                          : "border-[#E8E2D7] bg-white text-slate-600 hover:border-[#C8A962]"
                      }`}
                    >
                      <Gift
                        className={`w-4 h-4 shrink-0 ${
                          giftWrap ? "text-[#9F7E42]" : "text-slate-400"
                        }`}
                      />
                      <span>Подарункове пакування з листівкою</span>
                    </button>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101215] mb-2">
                      Коментар до замовлення
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={`Книга: ${productName}. Вкажіть місто доставки або побажання...`}
                      className="w-full px-4 py-3 text-sm font-sans bg-white border border-[#E8E2D7] focus:border-[#9F7E42] focus:outline-none text-[#101215] placeholder:text-slate-400 transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-sans text-red-600">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#101215] hover:bg-[#9F7E42] disabled:opacity-60 text-white font-sans text-xs font-semibold uppercase tracking-[0.22em] py-4 px-6 flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <span>
                      {isSubmitting
                        ? "Надсилаємо..."
                        : "Надіслати запит менеджеру"}
                    </span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
