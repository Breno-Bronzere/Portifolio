import { ArrowUpRight } from "lucide-react";
import { Galeria } from "@/components/galeria";
import { cn } from "@/lib/utils";
import type { Projeto } from "@/lib/projetos";

export function Situacao({ p, className }: { p: Projeto; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[13px] text-muted-foreground", className)}>
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", p.ativo ? "bg-success" : "bg-muted-foreground/50")}
      />
      {p.situacao}
    </span>
  );
}

function StackAgrupada({ stack }: { stack: Projeto["stack"] }) {
  return (
    <dl className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
      {stack.map((g) => (
        <div key={g.grupo ?? g.itens.join()} className="contents">
          <dt className="text-muted-foreground">{g.grupo ?? "Feito com"}</dt>
          <dd className="text-foreground/90">{g.itens.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Vitrine({ p }: { p: Projeto }) {
  return (
    <article
      id={p.slug}
      className="grid scroll-mt-24 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14"
    >
      <div className="flex flex-col">
        <h3 className="text-display text-5xl leading-none text-foreground sm:text-6xl">{p.nome}</h3>
        <p className="mt-4 text-lg leading-snug text-foreground">{p.tagline}</p>
        <Situacao p={p} className="mt-4" />

        <p className="mt-6 max-w-[62ch] text-[15px] leading-7 text-foreground/80">{p.resumo}</p>

        {p.minhaParte && (
          <div className="mt-7">
            <h4 className="text-sm font-medium text-foreground">Minha parte</h4>
            <ul className="mt-2 flex flex-col gap-1.5 text-[15px] leading-relaxed text-foreground/80">
              {p.minhaParte.map((m) => (
                <li key={m} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-muted-foreground/60" />
                  {m}
                </li>
              ))}
            </ul>
            {p.equipe && <p className="mt-3 text-sm text-muted-foreground">{p.equipe}</p>}
          </div>
        )}

        <div className="mt-8 border-t border-border pt-6">
          <StackAgrupada stack={p.stack} />
        </div>

        {p.link && (
          <a
            href={p.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-fit items-center gap-1.5 text-[15px] text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground"
          >
            {p.link.label}
            <ArrowUpRight size={15} />
          </a>
        )}
      </div>

      {p.galeria && <Galeria nome={p.nome} itens={p.galeria} nota={p.notaGaleria} />}
    </article>
  );
}

export function OutroProjeto({ p }: { p: Projeto }) {
  return (
    <article id={p.slug} className="scroll-mt-24 border-t border-border pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="text-display text-3xl text-foreground">{p.nome}</h3>
        <Situacao p={p} />
      </div>
      <p className="mt-3 text-[15px] leading-7 text-foreground/80">
        {p.tagline} {p.resumo}
      </p>
      <p className="mt-3 text-[13px] text-muted-foreground">{p.stack.flatMap((g) => g.itens).join(" · ")}</p>
    </article>
  );
}

export function TabelaResumo({ itens }: { itens: Projeto[] }) {
  return (
    <div className="overflow-x-auto rounded-lg ring-1 ring-border">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead className="bg-card/70 text-muted-foreground">
          <tr>
            {["Projeto", "O que é", "Onde roda", "Situação"].map((h) => (
              <th key={h} scope="col" className="px-5 py-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {itens.map((p) => (
            <tr key={p.slug} className="border-t border-border transition-colors hover:bg-card/40">
              <th scope="row" className="px-5 py-3.5 font-normal">
                <a href={`#${p.slug}`} className="text-foreground underline-offset-4 hover:underline">
                  {p.nome}
                </a>
              </th>
              <td className="px-5 py-3.5 text-foreground/80">{p.oQueE}</td>
              <td className="px-5 py-3.5 text-foreground/80">{p.ondeRoda}</td>
              <td className="px-5 py-3.5">
                <Situacao p={p} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
