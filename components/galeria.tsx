"use client";
import { useId, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Imagem } from "@/lib/projetos";

export function Galeria({ nome, itens, nota }: { nome: string; itens: Imagem[]; nota?: string }) {
  const [ativo, setAtivo] = useState(0);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const atual = itens[ativo];

  function teclado(e: React.KeyboardEvent, i: number) {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const prox = (i + passo + itens.length) % itens.length;
    setAtivo(prox);
    botoes.current[prox]?.focus();
  }

  return (
    <figure className="flex flex-col gap-4">
      <div
        id={`${base}-painel`}
        role={itens.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={itens.length > 1 ? `${base}-aba-${ativo}` : undefined}
        className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#0e171e] shadow-[0_30px_70px_-35px_rgb(0_0_0/0.95)] ring-1 ring-white/[0.06]"
      >
        {itens.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={`${nome}: ${img.legenda}`}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className={cn(
              "transition-opacity duration-500 ease-out",
              img.retrato ? "object-contain" : "object-cover object-top",
              i === ativo ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            aria-hidden={i !== ativo}
          />
        ))}
      </div>

      <figcaption className="flex flex-col gap-3">
        {itens.length > 1 && (
          <div role="tablist" aria-label={`Telas do ${nome}`} className="flex flex-wrap gap-1.5">
            {itens.map((img, i) => (
              <button
                key={img.src}
                ref={(el) => {
                  botoes.current[i] = el;
                }}
                id={`${base}-aba-${i}`}
                role="tab"
                type="button"
                aria-selected={i === ativo}
                aria-controls={`${base}-painel`}
                tabIndex={i === ativo ? 0 : -1}
                onClick={() => setAtivo(i)}
                onKeyDown={(e) => teclado(e, i)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  i === ativo
                    ? "bg-foreground text-background"
                    : "bg-card/80 text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {img.aba}
              </button>
            ))}
          </div>
        )}
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground/90">{atual.legenda}</span>
          {nota && <> {nota}</>}
        </p>
      </figcaption>
    </figure>
  );
}
