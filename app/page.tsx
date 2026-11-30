import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OutroProjeto, TabelaResumo, Vitrine } from "@/components/projeto";
import { ferramentas, outrosProjetos, projetos } from "@/lib/projetos";

const telasHero = [
  { href: "#mgr-call", src: "/projetos/mgr-site.webp", nome: "MGR Call", pos: "hero-tela-1" },
  { href: "#reset-gg", src: "/nuis/guia.png", nome: "Reset GG", pos: "hero-tela-2" },
  { href: "#big-picture", src: "/projetos/bp-inicio.webp", nome: "Big Picture", pos: "hero-tela-3" },
];

const equipe = [
  { nome: "Yan Papa", href: "https://yangdbr.github.io/Portfolio/" },
  { nome: "Pedro Ohara" },
  { nome: "Giovany Paula" },
];

function Secao({ id, titulo, texto, children }: { id: string; titulo: string; texto?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 pt-32">
      <div className="max-w-2xl">
        <h2 id={`${id}-titulo`} className="text-display text-5xl leading-[1.05] text-foreground sm:text-6xl">
          {titulo}
        </h2>
        {texto && <p className="mt-5 text-[17px] leading-8 text-muted-foreground">{texto}</p>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const todos = [...projetos, ...outrosProjetos];

  return (
    <main>
      <section className="grid items-center gap-16 pt-16 sm:pt-24 lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 lg:pt-0">
        <div className="enter">
          <h1 className="text-display text-[clamp(3.5rem,8vw,6rem)] leading-[0.95] text-foreground">
            Breno
            <br />
            Bronzere
          </h1>
          <p className="mt-8 max-w-md text-xl leading-8 text-foreground">
            Desenvolvedor full stack. Gosto de ideias que me tiram da zona de conforto.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
            Já fiz servidor de jogo, loja com pagamento, app de celular e agora um programa para Windows em Rust.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver os projetos
              <ArrowRight size={15} />
            </a>
            <Link
              href="/contato"
              className="inline-flex h-11 items-center gap-2 rounded-md px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Falar comigo
            </Link>
          </div>
        </div>

        <div className="hero-palco relative aspect-[5/4] w-full" aria-label="Telas dos projetos">
          {telasHero.map((t) => (
            <a
              key={t.href}
              href={t.href}
              className={`hero-tela ${t.pos} group absolute w-[68%] overflow-hidden rounded-lg bg-[#0e171e] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.95)] ring-1 ring-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`}
            >
              <span className="relative block aspect-[16/10]">
                <Image src={t.src} alt="" fill priority sizes="(min-width: 1024px) 440px, 68vw" className="object-cover object-top" />
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-sm text-white">
                {t.nome}
                <ArrowUpRight size={15} className="opacity-60 transition-opacity group-hover:opacity-100" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <Secao
        id="projetos"
        titulo="Projetos"
        texto="Os que mais me ensinaram. Dois estão em desenvolvimento agora; a Reset GG já foi encerrada."
      >
        <div className="mt-20 flex flex-col gap-32">
          {projetos.map((p) => (
            <Vitrine key={p.slug} p={p} />
          ))}
        </div>

        <div className="mt-32 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <h3 className="text-display text-3xl text-foreground sm:text-4xl">Outros projetos</h3>
          <div className="flex flex-col gap-10">
            {outrosProjetos.map((p) => (
              <OutroProjeto key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </Secao>

      <Secao id="resumo" titulo="Tudo em uma tabela">
        <div className="mt-12">
          <TabelaResumo itens={todos} />
        </div>
      </Secao>

      <Secao id="sobre" titulo="Sobre mim">
        <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
          <div className="flex max-w-[62ch] flex-col gap-5 text-[17px] leading-8 text-foreground/85">
            <p>
              Sou de Boituva, no interior de São Paulo. Faço o técnico em Desenvolvimento de Sistemas na Etec Sales
              Gomes junto com o ensino médio, e trabalho como suporte N1 de banco de dados na F2LTI, que atende a Arqia.
            </p>
            <p>
              Gosto de pegar ideias que me tiram da zona de conforto. Foi assim que saí de um servidor de jogo para uma
              loja com pagamento de verdade, depois para um app de celular e agora para um programa de Windows em Rust.
            </p>
            <p>
              Muita coisa eu não faço sozinho. A Equipe MGR é o meu grupo de colegas: a gente troca ideias, ajuda um ao
              outro e começa projetos juntos.
            </p>
            <ul className="flex flex-wrap gap-2 pt-1">
              {equipe.map((m) => (
                <li key={m.nome}>
                  {m.href ? (
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-card/80 px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-secondary"
                    >
                      {m.nome}
                      <ArrowUpRight size={13} className="text-muted-foreground" />
                    </a>
                  ) : (
                    <span className="inline-flex rounded-md bg-card/80 px-3 py-1.5 text-sm text-foreground">{m.nome}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <dl className="flex flex-col gap-8 self-start border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-1">
            <div>
              <dt className="text-sm text-muted-foreground">Uso no dia a dia</dt>
              <dd className="mt-2 text-lg leading-8 text-foreground">{ferramentas.dia.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Também já usei</dt>
              <dd className="mt-2 text-lg leading-8 text-foreground">{ferramentas.tambem.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Código aberto</dt>
              <dd className="mt-2">
                <a
                  href="https://github.com/Breno-Bronzere"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-lg text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground"
                >
                  github.com/Breno-Bronzere
                  <ArrowUpRight size={16} />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Secao>
    </main>
  );
}
