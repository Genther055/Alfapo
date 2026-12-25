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

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#1C1612]">
      <article className="max-w-4xl mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pt-8 sm:pb-28">
        <nav
          aria-label="Хлібні крихти"
          className="flex flex-wrap items-center gap-2 font-sans text-xs text-[#7A7063] mb-6"
        >
          <Link href="/" className="hover:text-[#1C1612] transition-colors">
            Головна
          </Link>
          <span className="text-[#C8BFA9]">/</span>
          <Link href="/blog" className="hover:text-[#1C1612] transition-colors">
            Блог
          </Link>
          <span className="text-[#C8BFA9]">/</span>
          <span className="text-[#1C1612] truncate max-w-[260px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        <header className="mb-8">
          <h1 className="font-serif text-3xl sm:text-[42px] lg:text-5xl font-light leading-[1.15] text-[#1C1612] mb-4">
            {post.title.replace(" відзнакою ", "\u00A0відзнакою\n").split("\n").map((line, i, arr) => (
              <span key={i}>
                {line}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <div className="inline-flex items-center gap-1.5 font-sans text-xs text-[#6B6257]">
            <Clock className="w-3.5 h-3.5 text-[#9F7E42]" />
            <span>{post.date}</span>
          </div>
        </header>

        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#ECE5D8] overflow-hidden mb-10">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-center"
          />
        </div>

        <div className="w-full space-y-5 font-sans text-[15px] sm:text-base text-[#2E2822] leading-[1.78] text-justify">
          <p className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#1C1612] text-left mb-3">
            {post.subtitle}
          </p>
          {post.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#E4DCCD]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-[#1C1612] hover:text-[#9F7E42] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Повернутися до блогу
          </Link>
        </div>
      </article>
    </main>
  );
}
