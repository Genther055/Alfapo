import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Магазин поліграфії · Журнали, книги обліку, свідоцтва та дипломи | Альфа і Омега",
  description:
    "Готова поліграфічна продукція «Альфа і Омега» у Вінниці: класні журнали МОН, книги наказів і протоколів 7БЦ, журнали охорони праці та харчоблоку, свідоцтва, табелі, дипломи й грамоти.",
  alternates: {
    canonical: "https://alfapo-cyan.vercel.app/shop/polygraphy",
  },
};

export default function PolygraphyShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
