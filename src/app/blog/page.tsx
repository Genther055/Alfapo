import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogData";

export const metadata: Metadata = {
  title: "Блог | Альфа і Омега",
  description: "Статті, новини та події друкарні й книгарні «Альфа і Омега».",
};

export default function BlogPage() {
  return (
    <main className="min-h-[75vh] bg-[#FAF8F4] text-[#1C1612]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pt-8 sm:pb-24">
        <nav
          aria-label="Хлібні крихти"
          className="flex items-center gap-2 font-sans text-xs text-[#7A7063] mb-6"
        >
          <Link href="/" className="hover:text-[#1C1612] transition-colors">
            Головна
          </Link>
          <span className="text-[#C8BFA9]">/</span>
          <span className="text-[#1C1612]">Блог</span>
        </nav>

        <div className="flex items-end justify-between border-b border-[#E4DCCD] pb-4 mb-8">
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight">
            Блог
          </h1>
          <span className="font-sans text-xs text-[#7A7063]">
            {BLOG_POSTS.length}{" "}
            {BLOG_POSTS.length === 1 ? "запис" : "записів"}
          </span>
        </div>

        <div className="divide-y divide-[#E4DCCD]">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="py-7 sm:py-9 first:pt-2">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-9 items-center"
              >
                <div className="md:col-span-5 relative aspect-[4/3] overflow-hidden bg-[#ECE5D8]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="md:col-span-7 flex flex-col justify-center">
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-medium leading-[1.16] text-[#1C1612] group-hover:text-[#9F7E42] transition-colors duration-300">
                    {post.title}
                  </h2>

                  <p className="mt-4 font-serif text-lg sm:text-xl font-light leading-[1.4] text-[#5A5248]">
                    {post.subtitle}...
                  </p>

                  <div className="mt-5 flex items-center gap-6 font-sans text-xs text-[#6B6257]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#9F7E42]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-[#1C1612] group-hover:text-[#9F7E42] transition-colors">
                      Читати
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
