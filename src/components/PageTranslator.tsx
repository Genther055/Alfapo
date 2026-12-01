"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLanguage, LANGUAGE_OPTIONS } from "@/context/LanguageContext";

const CYRILLIC_RE = /[а-яіїєґА-ЯІЇЄҐ]/;
const DELIMITER = "\n§§§\n";

// Зберігає оригінальний український текст для кожного Text-вузла без зміни DOM-структури React
const originalTextMap = new WeakMap<Text, string>();
const trackedNodes = new Set<Text>();

function isExcludedElement(el: Element | null): boolean {
  if (!el) return true;
  const tag = el.tagName;
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "PRE" || tag === "OPTION") {
    return true;
  }
  return Boolean(el.closest('[data-no-translate="true"]'));
}

function loadCache(targetCode: string): Record<string, string> {
  try {
    const raw = localStorage.getItem(`ao_tr_${targetCode}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCache(targetCode: string, cache: Record<string, string>) {
  try {
    const keys = Object.keys(cache);
    // Обмежуємо розмір кешу до 2000 рядків на мову
    if (keys.length > 2000) {
      const trimmed: Record<string, string> = {};
      for (const k of keys.slice(-1500)) {
        trimmed[k] = cache[k];
      }
      localStorage.setItem(`ao_tr_${targetCode}`, JSON.stringify(trimmed));
    } else {
      localStorage.setItem(`ao_tr_${targetCode}`, JSON.stringify(cache));
    }
  } catch {
    // ignore quota errors
  }
}

async function translateBatch(texts: string[], targetCode: string): Promise<string[]> {
  const joined = texts.join(DELIMITER);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=uk&tl=${encodeURIComponent(
    targetCode
  )}&dt=t&q=${encodeURIComponent(joined)}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Translate request failed");
  const data = await res.json();
  const fullTranslated: string = Array.isArray(data?.[0])
    ? data[0].map((seg: [string]) => seg?.[0] || "").join("")
    : "";

  const parts = fullTranslated.split(/\s*§§§\s*/);
  if (parts.length === texts.length) {
    return parts;
  }
  // Fallback: translate individually if delimiter count mismatched
  const results: string[] = [];
  for (const t of texts) {
    try {
      const r = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=uk&tl=${encodeURIComponent(
          targetCode
        )}&dt=t&q=${encodeURIComponent(t)}`
      );
      const d = await r.json();
      results.push(Array.isArray(d?.[0]) ? d[0].map((s: [string]) => s?.[0] || "").join("") : t);
    } catch {
      results.push(t);
    }
  }
  return results;
}

export default function PageTranslator() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const activeRunId = useRef(0);

  useEffect(() => {
    const runId = ++activeRunId.current;
    const option = LANGUAGE_OPTIONS.find((o) => o.code === lang);
    const targetCode = option?.googleCode || "uk";

    // Відновлення оригінального українського тексту миттєво при виборі UA
    if (lang === "UA") {
      trackedNodes.forEach((node) => {
        if (!node.isConnected) {
          trackedNodes.delete(node);
          return;
        }
        const orig = originalTextMap.get(node);
        if (orig !== undefined && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
      });

      document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-orig-placeholder]").forEach((el) => {
        const orig = el.dataset.origPlaceholder;
        if (orig !== undefined) {
          el.placeholder = orig;
        }
      });
      return;
    }

    const translatePage = async () => {
      if (runId !== activeRunId.current) return;

      const cache = loadCache(targetCode);
      const nodesToTranslate: { node: Text; orig: string; trimmed: string }[] = [];
      const placeholdersToTranslate: { el: HTMLInputElement | HTMLTextAreaElement; orig: string }[] = [];
      const missingSet = new Set<string>();

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let current = walker.nextNode() as Text | null;
      while (current) {
        const parent = current.parentElement;
        if (!isExcludedElement(parent)) {
          let orig = originalTextMap.get(current);
          const val = current.nodeValue || "";

          if (orig === undefined) {
            if (CYRILLIC_RE.test(val)) {
              orig = val;
              originalTextMap.set(current, orig);
              trackedNodes.add(current);
            }
          }

          if (orig && CYRILLIC_RE.test(orig)) {
            const trimmed = orig.trim();
            if (trimmed.length > 0) {
              nodesToTranslate.push({ node: current, orig, trimmed });
              if (!cache[trimmed]) {
                missingSet.add(trimmed);
              }
            }
          }
        }
        current = walker.nextNode() as Text | null;
      }

      document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[placeholder], textarea[placeholder]").forEach((el) => {
        if (isExcludedElement(el)) return;
        const orig = el.dataset.origPlaceholder ?? el.placeholder;
        if (orig && CYRILLIC_RE.test(orig)) {
          el.dataset.origPlaceholder = orig;
          placeholdersToTranslate.push({ el, orig });
          if (!cache[orig.trim()]) {
            missingSet.add(orig.trim());
          }
        }
      });

      const applyCached = () => {
        if (runId !== activeRunId.current) return;
        for (const item of nodesToTranslate) {
          if (!item.node.isConnected) continue;
          const tr = cache[item.trimmed];
          if (tr) {
            const leading = item.orig.match(/^\s*/)?.[0] || "";
            const trailing = item.orig.match(/\s*$/)?.[0] || "";
            const nextVal = `${leading}${tr}${trailing}`;
            if (item.node.nodeValue !== nextVal) {
              item.node.nodeValue = nextVal;
            }
          }
        }
        for (const item of placeholdersToTranslate) {
          const tr = cache[item.orig.trim()];
          if (tr) {
            item.el.placeholder = tr;
          }
        }
      };

      // Миттєво застосовуємо вже закешовані переклади
      applyCached();

      // Довантажуємо лише нові рядки пакетами по ~1200 символів
      const missing = Array.from(missingSet);
      if (missing.length === 0) return;

      const batches: string[][] = [];
      let curBatch: string[] = [];
      let curLen = 0;
      for (const text of missing) {
        if (curBatch.length > 0 && (curLen + text.length > 1200 || curBatch.length >= 25)) {
          batches.push(curBatch);
          curBatch = [];
          curLen = 0;
        }
        curBatch.push(text);
        curLen += text.length + 5;
      }
      if (curBatch.length > 0) batches.push(curBatch);

      let cacheUpdated = false;
      for (let i = 0; i < batches.length; i += 3) {
        if (runId !== activeRunId.current) return;
        const chunk = batches.slice(i, i + 3);
        await Promise.all(
          chunk.map(async (batch) => {
            try {
              const translated = await translateBatch(batch, targetCode);
              batch.forEach((src, idx) => {
                if (translated[idx]) {
                  cache[src] = translated[idx];
                  cacheUpdated = true;
                }
              });
            } catch {
              // ignore network errors silently so page stays intact
            }
          })
        );
        applyCached();
      }

      if (cacheUpdated) {
        saveCache(targetCode, cache);
      }
    };

    // Запускаємо переклад одразу після рендера сторінки
    const initialTimer = setTimeout(translatePage, 80);

    // Спостерігаємо за появою динамічних блоків (модалки, вкладки, дропдауни)
    let mutationTimer: ReturnType<typeof setTimeout> | null = null;
    const observer = new MutationObserver(() => {
      if (mutationTimer) clearTimeout(mutationTimer);
      mutationTimer = setTimeout(translatePage, 300);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(initialTimer);
      if (mutationTimer) clearTimeout(mutationTimer);
      observer.disconnect();
    };
  }, [lang, pathname]);

  return null;
}
