"use client";

import type { PointerEvent, ReactNode } from "react";

/** Lista cujos itens .halo recebem --x/--y do cursor; o brilho em si é CSS (globals.css), só com pointer: fine. */
export function HaloList({ children, className = "" }: { children: ReactNode; className?: string }) {
  function onPointerMove(e: PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as Element).closest<HTMLElement>(".halo");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <ul className={className} onPointerMove={onPointerMove}>
      {children}
    </ul>
  );
}
