"use client";

import { useEffect, useRef } from "react";
import type { Step } from "@/lib/types";
import { IconCheck, IconMinus, IconX } from "./Icons";

const STATUS = {
  ok: { text: "ok", icon: IconCheck, dot: "border-line-strong text-text", label: "text-muted" },
  erro: { text: "erro", icon: IconX, dot: "border-danger/60 text-danger", label: "text-danger" },
  pulada: { text: "pulada", icon: IconMinus, dot: "border-line text-muted", label: "text-muted" },
  pendente: { text: "aguardando", icon: null, dot: "border-line text-muted", label: "text-muted" },
  executando: {
    text: "executando",
    icon: null,
    dot: "border-accent text-accent motion-safe:animate-[step-pulse_1.2s_ease-in-out_infinite]",
    label: "text-accent",
  },
} as const;

/** Linha do tempo das etapas como stepper vertical. Texto puro: o React escapa tudo que vem do banco. */
/** `animated`: a linha entre as etapas se desenha (stroke-dashoffset) quando a etapa de cima conclui. */
export function StepList({ steps, animated = false }: { steps: Step[]; animated?: boolean }) {
  return (
    <ol className="text-sm">
      {steps.map((step, i) => {
        const s = STATUS[step.status] ?? STATUS.pulada;
        const Icon = s.icon;
        const last = i === steps.length - 1;
        return (
          <li key={step.key} className="relative flex gap-3 pb-4 last:pb-0">
            {!last && <span aria-hidden="true" className="absolute left-[11px] top-7 bottom-1 w-px bg-line" />}
            {!last && animated && (
              <span aria-hidden="true" className="absolute left-[11px] top-7 bottom-1 w-px text-accent">
                <svg className="block size-full overflow-visible" viewBox="0 0 1 1" preserveAspectRatio="none">
                  <line
                    x1="0.5"
                    y1="0"
                    x2="0.5"
                    y2="1"
                    pathLength={1}
                    stroke="currentColor"
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={1}
                    strokeDashoffset={step.status === "ok" ? 0 : 1}
                    className="transition-[stroke-dashoffset] duration-500 ease-out"
                  />
                </svg>
              </span>
            )}
            <span
              aria-hidden="true"
              className={`relative grid size-6 shrink-0 place-items-center rounded-full border bg-surface-2 transition-colors duration-300 ${s.dot}`}
            >
              {Icon ? <Icon className="size-3.5" /> : <span className="size-1.5 rounded-full bg-current" />}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className={step.status === "pendente" ? "text-muted" : "text-text"}>{step.label}</span>
                <span className={`text-xs ${s.label}`}>{step.status === "ok" && step.fallback ? "ok (padrão)" : s.text}</span>
                {step.ms > 0 &&
                  (animated ? (
                    <CountMs ms={step.ms} />
                  ) : (
                    <span className="ml-auto font-mono text-xs tabular-nums text-muted">{step.ms} ms</span>
                  ))}
              </div>
              {step.detail && <p className="mt-0.5 break-words text-xs text-muted">{step.detail}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Conta de 0 até `ms` em 400 ms ao aparecer (sem animação com movimento reduzido). */
function CountMs({ ms }: { ms: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / 400, 1);
      el.textContent = `${Math.round(ms * (1 - (1 - t) ** 3))} ms`;
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [ms]);

  return (
    <span ref={ref} className="ml-auto font-mono text-xs tabular-nums text-muted">
      {ms} ms
    </span>
  );
}
