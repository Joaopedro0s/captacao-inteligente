"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Entrada em cascata do hero: cada [data-cascade] e cada linha do título (palavras em .line-mask)
 * recebe um --i em ordem; o CSS (globals.css, .cascade) atrasa a entrada em --i × 70 ms.
 */
export function HeroCascade({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let i = -1;
    let top = -Infinity;
    el.querySelectorAll<HTMLElement>("[data-cascade], .line-mask").forEach((node) => {
      if (!node.classList.contains("line-mask")) {
        i++;
        top = -Infinity;
      } else if (node.offsetTop > top + 2) {
        i++;
        top = node.offsetTop;
      }
      node.style.setProperty("--i", String(i));
    });
    el.classList.add("is-ready");
  }, []);

  return (
    <div ref={ref} className={`cascade ${className}`}>
      <noscript>
        <style>{".cascade [data-cascade],.cascade .line-word{opacity:1!important;transform:none!important}"}</style>
      </noscript>
      {children}
    </div>
  );
}

/** Palavras do título, cada uma numa máscara. O h1 leva aria-label com o texto inteiro. */
export function MaskedWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i} aria-hidden="true">
      <span className="line-mask">
        <span className="line-word">{word}</span>
      </span>
      {i < words.length - 1 && " "}
    </span>
  ));
}
