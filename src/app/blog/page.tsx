import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Блог | Альфа і Омега",
  description: "Статті, новини та події друкарні й книгарні «Альфа і Омега».",
};

interface BlogPost {
  slug: string;
  date: string;
  category: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    slug: "skarby-slova-2026",
    date: "25 грудня 2026",
    category: "Події",
    title:
      "Справжні дива створюють авторські тексти, а ми лише додаємо до них папір і фарбу ✨",
    image: "/images/blog/skarby-slova-2026.webp",
    imageAlt:
      "Церемонія нагородження відзнакою «Скарби слова» 2026 від ТОВ «Альфа і Омега» та ПП ТД «Едельвейс і К»",
    paragraphs: [
      "Зустріч, яка залишиться в серці кожного надовго. Саме так відбулася церемонія нагородження відзнакою «Скарби слова» 2026, яку організували ТОВ «Альфа і Омега» та ПП ТД «Едельвейс і К».",
      "Це свято розпочалося з української традиції — гостей із запашним короваєм та теплими обіймами зустрічала директорка Торгового Дому «Альфа і Омега» Людмила Трофимчук. Від самої першої хвилини в залі панувала атмосфера вдячності, поваги та особливої книжкової магії.",
      "У нашому колі зібралися неймовірні автори й партнери — люди, завдяки яким народжуються видання, що їх хочеться тримати в руках і дарувати близьким. Кожна ваша робота для нас була і залишається не просто замовленням чи тиражем, а спільною історією, якою ми щиро пишаємося!",
      "Ми від усього серця віншували кожного лауреата, дякували за багаторічну співпрацю й довіру. Усі гості отримали заслужені відзнаки та подарункові сертифікати як наш внесок у їхні майбутні проєкти, а лідери в номінаціях отримали особливі подарунки.",
      "Цей день промайнув на одному подиху — у вирі щирих оплесків, усмішок і теплих слів. Дякуємо кожному за слово, натхнення й любов до книги! Нехай у 2027-му на світ з’явиться ще більше ваших бестселерів, а ми будемо завжди поруч, щоб втілювати їх у життя.",
    ],
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#1C1612] px-6 sm:px-10 py-14 sm:py-20">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-14 sm:mb-16">
          <p className="font-sans text-xs uppercase tracking-[0.22em] text-[#9F7E42] mb-3">
            Альфа і Омега
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight">
            Блог
          </h1>
        </header>

        <div className="space-y-16">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-[#E8E0D2] overflow-hidden"
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#1C1612]/5">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-cover object-center"
                />
              </div>

              <div className="p-7 sm:p-12">
                <div className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.18em] text-[#9F7E42] mb-4">
                  <span>{post.category}</span>
                  <span className="text-[#D8CEBE]">•</span>
                  <span className="text-[#7A7063]">{post.date}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-4xl font-light leading-snug text-[#1C1612] mb-7">
                  {post.title}
                </h2>

                <div className="space-y-5 font-sans text-sm sm:text-base text-[#3E3730] leading-relaxed">
                  {post.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
