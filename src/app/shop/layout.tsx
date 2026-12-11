import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Магазин книг · Дара Корній та Бестселери | Альфа і Омега",
  description:
    "Книжковий магазин «Альфа і Омега» у Вінниці: авторська полиця Дари Корній та добірка світових і українських бестселерів КСД із можливістю святкового подарункового оформлення.",
  keywords: [
    "купити книги Дара Корній",
    "книжковий магазин Альфа і Омега Вінниця",
    "бестселери КСД купити",
    "подарункові книги Вінниця",
    "Ребекка Яррос Останній лист",
    "Василь Шкляр Рік шершня",
  ],
  alternates: {
    canonical: "https://alfapo-cyan.vercel.app/shop",
  },
  openGraph: {
    title: "Книжковий магазин | Альфа і Омега",
    description:
      "Авторські видання Дари Корній та добірка популярних бестселерів із доставкою по всій Україні.",
    url: "https://alfapo-cyan.vercel.app/shop",
    images: ["/images/shop/books/kornii-5.webp"],
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
