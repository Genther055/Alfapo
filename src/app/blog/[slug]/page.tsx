import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogData";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Запис не знайдено | Альфа і Омега" };
  return {
    title: `${post.title} | Блог Альфа і Омега`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const titleLines = post.title.replace(" відзнакою ", "\u00A0відзнакою\n").split("\n");

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#1C1612]">
      <article className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-6 pb-20 sm:pt-10 sm:pb-28">
        <nav
          aria-label="Хлібні крихти"
          className="flex flex-wrap items-center gap-2 font-sans text-xs text-[#7A7063] mb-8"
        >
          <Link href="/" className="hover:text-[#1C1612] transition-colors">
            Головна
          </Link>
          <span className="text-[#C8BFA9]">/</span>
          <Link href="/blog" className="hover:text-[#1C1612] transition-colors">
            Блог
          </Link>
          <span className="text-[#C8BFA9]">/</span>
          <span className="text-[#1C1612] truncate max-w-[240px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        <header className="mb-9 pb-7 border-b border-[#E6DECE]">
          <div className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#9F7E42] mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.date}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-[44px] lg:text-[50px] font-medium leading-[1.12] tracking-[-0.01em] text-[#1C1612]">
            {titleLines.map((line, i) => (
              <span key={i}>
                {line}
                {i < titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>
        </header>

        <figure className="mb-10 sm:mb-12">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] bg-[#ECE5D8] overflow-hidden rounded-[2px] shadow-[0_18px_45px_-28px_rgba(28,22,18,0.45)]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </div>
        </figure>

        <div className="bg-white/95 border border-[#EAE2D3] px-6 sm:px-14 py-9 sm:py-14 shadow-[0_14px_40px_-30px_rgba(28,22,18,0.28)]">
          <p className="font-serif text-2xl sm:text-[30px] font-semibold leading-[1.3] text-[#1C1612] border-l-2 border-[#C8A962] pl-5 sm:pl-6 mb-9">
            {post.subtitle}
          </p>

          <div className="space-y-6 font-sans text-[16px] sm:text-[17px] text-[#2A241E] leading-[1.85] text-justify">
            {post.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:font-serif first-letter:text-[54px] first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#9F7E42]"
                    : undefined
                }
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-7 border-t border-[#EFE8DA] flex items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#1C1612] hover:text-[#9F7E42] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Усі записи блогу
            </Link>
            <span className="font-serif text-lg text-[#C8A962]" aria-hidden="true">
              ✦
            </span>
          </div>
        </div>
      </article>
    </main>
  );
}
