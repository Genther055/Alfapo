import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Блог | Альфа і Омега",
  description: "Статті, новини та корисні матеріали від друкарні «Альфа і Омега».",
};

export default function BlogPage() {
  return (
    <main className="min-h-[65vh] bg-[#FAF8F4] text-[#1C1612] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="font-sans text-xs uppercase tracking-[0.22em] text-[#9F7E42] mb-4">
          Альфа і Омега
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight mb-5">
          Блог
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#5A5248] leading-relaxed">
          Тут поки що порожньо. Незабаром з’являться статті та новини.
        </p>
      </div>
    </main>
  );
}
