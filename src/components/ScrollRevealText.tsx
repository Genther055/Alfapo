"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  theme?: "light" | "dark";
  brandKeywords?: string[];
}

export default function ScrollRevealText({
  text,
  className = "",
  theme = "light",
  brandKeywords = [
    "ТОВ",
    "«Альфа",
    "і",
    "Омега»",
    "Альфа",
    "Омега",
    "2018",
    "року.",
    "2,5",
    "тис.",
    "м²",
    "46",
    "працівниками,",
    "офсетний",
    "цифровий",
    "друк,",
    "книжкової",
    "продукції,",
    "серійної",
    "лінійки",
    "макета",
    "посередників.",
  ],
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  const words = text.split(/\s+/);

  useEffect(() => {
    let ticking = false;
    let mountAnimId: number | null = null;

    const computeScrollProgress = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return 0;

      const windowHeight = window.innerHeight;
      // Елементи у верхній частині екрана плавно проявляються одразу + допрацьовуються при скролі
      const start = windowHeight * 0.96;
      const end = windowHeight * 0.22;
      const current = (start - rect.top) / (start - end);
      return Math.max(0, Math.min(1, current));
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const clamped = computeScrollProgress();
          const rounded = Math.round(clamped * 100) / 100;
          setProgress((prev) => Math.max(prev, rounded));
          ticking = false;
        });
        ticking = true;
      }
    };

    // Якщо блок уже на першому екрані при завантаженні – плавна каскадна поява слів за 900 мс
    const initialTarget = computeScrollProgress();
    if (initialTarget > 0.15) {
      const target = Math.max(initialTarget, 0.82);
      const startTime = performance.now();
      const duration = 950;
      const animateIn = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(Math.round(eased * target * 100) / 100);
        if (t < 1) {
          mountAnimId = requestAnimationFrame(animateIn);
        }
      };
      mountAnimId = requestAnimationFrame(animateIn);
    } else {
      handleScroll();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (mountAnimId !== null) cancelAnimationFrame(mountAnimId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [text]);

  return (
    <p
      ref={containerRef}
      className={`leading-relaxed tracking-tight select-none ${className}`}
    >
      {words.map((word, index) => {
        const spread = 0.82;
        const wordWindow = 0.18;
        const wordStart = (index / (words.length - 1 || 1)) * spread;
        const wordEnd = wordStart + wordWindow;

        const rawP = (progress - wordStart) / (wordEnd - wordStart);
        const p = Math.max(0, Math.min(1, rawP));

        const cleanWord = word.replace(/[.,«»"():;]/g, "");
        const isBrand =
          /\d/.test(word) ||
          /альфа|омега|edelweiss|едельвейс|edelvin/i.test(cleanWord) ||
          brandKeywords.some(
            (k) =>
              k.toLowerCase() === word.toLowerCase() ||
              k.toLowerCase() === cleanWord.toLowerCase()
          );

        const isRevealed = p > 0.35;
        const opacityAmount = theme === "dark" ? 0.32 + p * 0.68 : 0.32 + p * 0.68;

        const colorClass =
          theme === "dark"
            ? isRevealed && isBrand
              ? "text-[#D4B87A] font-medium"
              : isRevealed
              ? "text-white font-light"
              : "text-white/40 font-light"
            : isRevealed && isBrand
            ? "text-edelvin-blue font-semibold"
            : isRevealed
            ? "text-slate-950 font-normal"
            : "text-slate-400 font-light";

        return (
          <span
            key={index}
            style={{
              opacity: opacityAmount,
              transform: `translateY(${(1 - p) * 6}px)`,
              transition: "opacity 0.35s ease-out, color 0.35s ease-out, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className={`inline-block mr-[0.28em] will-change-transform ${colorClass}`}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
