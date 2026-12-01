"use client";

import React, { useState } from "react";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { submitLeadToTelegram } from "@/lib/telegram";

export default function ContactSection() {
  const { t } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  return (
    <section
      id="direct-contact"
      className="py-20 lg:py-28 bg-white border-t border-slate-200 scroll-mt-24 relative"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Ліва колонка: ідеальне вирівнювання верху і низу з правою формою */}
          <div className="lg:col-span-4 flex flex-col justify-between lg:py-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-slate-950 tracking-tight leading-[1.12]">
                {t.contactSection.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-normal mt-3.5 leading-relaxed">
                {t.contactSection.subtitle}
              </p>
            </div>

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

              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[11px] font-sans text-slate-400 uppercase tracking-widest block mb-1 font-bold">
                    {t.contactSection.emailDept}
                  </span>
                  <div className="space-y-0.5 font-sans text-xs sm:text-sm text-slate-900">
                    <a
                      href="mailto:print@edelvin.com.ua"
                      className="hover:text-edelvin-blue block transition-colors"
                    >
                      print@edelvin.com.ua
                    </a>
                    <a
                      href="mailto:etiqueta.es@gmail.com"
                      className="hover:text-edelvin-blue block transition-colors"
                    >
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

          {/* Права колонка: форма */}
          <div className="lg:col-span-8 bg-white border border-slate-200 shadow-xl p-8 sm:p-12 rounded-xs flex flex-col justify-between">
            {formSubmitted ? (
              <div className="py-16 text-center space-y-4 my-auto">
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
                      message: "",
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
                    source: "Сторінка «Про нас» – Форма зв'язку",
                    name: `${formData.firstName} ${formData.lastName}`.trim(),
                    phone: formData.phone,
                    email: formData.email,
                    company: formData.company,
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
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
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
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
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
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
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
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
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
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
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
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Опишіть ваш продукт: формат, тираж, матеріал, терміни..."
                    className="w-full border border-slate-200 focus:border-slate-950 focus:ring-1 focus:ring-slate-950 bg-white rounded-xs px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-slate-950 hover:bg-edelvin-blue text-white text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.2em] rounded-xs transition-all cursor-pointer flex items-center justify-center gap-2.5 shadow-md"
                >
                  <span>{t.contactSection.form.submitBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
