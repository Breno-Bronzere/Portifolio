import type { Metadata } from "next";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import Contato from "@/components/form";
import { IconeGitHub, IconeInstagram, IconeLinkedIn, IconeWhatsApp } from "@/components/icones";

export const metadata: Metadata = {
  title: "Contato · Breno Bronzere",
  description: "Fale com Breno Bronzere por e-mail, WhatsApp, LinkedIn ou pelo formulário.",
};

const canais = [
  {
    nome: "E-mail",
    valor: "brenobronzere@gmail.com",
    href: "mailto:brenobronzere@gmail.com",
    Icone: Mail,
  },
  {
    nome: "WhatsApp",
    valor: "(15) 99661-0479",
    href: "https://wa.me/5515996610479",
    Icone: IconeWhatsApp,
  },
  {
    nome: "LinkedIn",
    valor: "Breno Bronzere",
    href: "https://www.linkedin.com/in/breno-bronzere-freitas-de-oliveira-184966365",
    Icone: IconeLinkedIn,
  },
  {
    nome: "GitHub",
    valor: "Breno-Bronzere",
    href: "https://github.com/Breno-Bronzere",
    Icone: IconeGitHub,
  },
  {
    nome: "Instagram",
    valor: "@breno_rsx",
    href: "https://www.instagram.com/breno_rsx/",
    Icone: IconeInstagram,
  },
];

export default function PaginaContato() {
  return (
    <main className="grid gap-16 pt-20 pb-8 sm:pt-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
      <div className="enter flex flex-col">
        <h1 className="text-display text-[clamp(3.25rem,7vw,5rem)] leading-[0.95] text-foreground">
          Vamos
          <br />
          conversar
        </h1>
        <p className="mt-8 max-w-md text-lg leading-8 text-foreground/90">
          Para uma vaga, um projeto ou só para trocar uma ideia. Respondo em até um dia útil.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={15} aria-hidden />
          Boituva, SP
        </p>

        <ul className="mt-12 flex flex-col border-t border-border">
          {canais.map(({ nome, valor, href, Icone }) => (
            <li key={nome} className="border-b border-border">
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-card/80 text-muted-foreground transition-colors group-hover:bg-secondary group-hover:text-foreground">
                  <Icone className="size-[18px]" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[13px] text-muted-foreground">{nome}</span>
                  <span className="truncate text-[15px] text-foreground">{valor}</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-muted-foreground transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/Curriculo.pdf"
          download
          className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-md px-4 text-sm font-medium text-foreground ring-1 ring-input transition-colors hover:bg-secondary"
        >
          <Download size={15} />
          Baixar currículo em PDF
        </a>
      </div>

      <div className="enter lg:pt-3 [animation-delay:120ms]">
        <Contato />
      </div>
    </main>
  );
}
