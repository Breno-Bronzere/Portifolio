export type Imagem = { src: string; aba: string; legenda: string; retrato?: boolean };

export type Projeto = {
  slug: string;
  nome: string;
  tagline: string;
  resumo: string;
  situacao: string;
  ativo: boolean;
  ondeRoda: string;
  oQueE: string;
  equipe?: string;
  minhaParte?: string[];
  stack: { grupo?: string; itens: string[] }[];
  galeria?: Imagem[];
  notaGaleria?: string;
  link?: { href: string; label: string };
};

export const projetos: Projeto[] = [
  {
    slug: "mgr-call",
    nome: "MGR Call",
    tagline: "Chamados de manutenção abertos pelo QR Code colado no aparelho.",
    resumo:
      "Pensado para academias. Quem vê um aparelho com problema aponta o celular para a etiqueta e abre o chamado em segundos. O técnico atende pela fila no aplicativo, e o gestor acompanha pelo painel web o que está fora de uso, há quanto tempo e com quem.",
    situacao: "TCC em andamento",
    ativo: true,
    ondeRoda: "Celular e navegador",
    oQueE: "Chamados de manutenção por QR Code",
    equipe: "TCC em equipe com Yan Papa, Leo Nycolas e Pedro Ohara.",
    minhaParte: [
      "O sistema de cargos e permissões, na API e no app.",
      "O site do produto e o painel do gestor, com login pela API.",
      "O começo do fluxo de chamado aguardando peça.",
    ],
    stack: [
      { grupo: "API", itens: ["Node.js", "Express", "Prisma", "PostgreSQL"] },
      { grupo: "App", itens: ["React Native", "Expo"] },
      { grupo: "Site e painel", itens: ["Next.js", "Tailwind"] },
    ],
    galeria: [
      { src: "/projetos/mgr-site.webp", aba: "Site", legenda: "O site do produto." },
      { src: "/projetos/mgr-operador.webp", aba: "Operador", legenda: "O operador abre o chamado pelo QR Code." },
      { src: "/projetos/mgr-tecnico.webp", aba: "Técnico", legenda: "O técnico atende pela fila." },
    ],
  },
  {
    slug: "big-picture",
    nome: "Big Picture",
    tagline: "Um launcher para usar o PC como console, do sofá, só com o controle.",
    resumo:
      "Junta numa tela só os jogos da Steam, da Microsoft Store, de emuladores e qualquer .exe, além de Netflix, YouTube e Spotify. Tudo funciona pelo controle de PS5, até dentro dos sites que ele abre. Tem central de controle por cima do jogo, tempo de jogo, conquistas e repetição instantânea gravada com FFmpeg. O nome ainda é provisório.",
    situacao: "Em desenvolvimento, v0.15",
    ativo: true,
    ondeRoda: "Windows",
    oQueE: "Launcher de jogos e streaming",
    stack: [
      { grupo: "Núcleo", itens: ["Rust", "Tauri"] },
      { grupo: "Interface", itens: ["JavaScript", "HTML", "CSS"] },
      { grupo: "Vídeo", itens: ["FFmpeg"] },
    ],
    galeria: [
      { src: "/projetos/bp-inicio.webp", aba: "Início", legenda: "Tela inicial." },
      { src: "/projetos/bp-biblioteca.webp", aba: "Biblioteca", legenda: "Biblioteca com jogos de várias lojas." },
      { src: "/projetos/bp-central.webp", aba: "Central", legenda: "Central de controle por cima do jogo." },
    ],
    notaGaleria: "Prints com dados de exemplo.",
  },
  {
    slug: "reset-gg",
    nome: "Reset GG",
    tagline: "O servidor de GTA RP que eu operei e programei.",
    resumo:
      "Passaram pela cidade 3,4 mil jogadores, que somaram 23,7 mil horas de jogo, com pico de 148 online ao mesmo tempo. Além da operação, escrevi o que não vinha pronto: ranking de kills, eventos criados pelos próprios jogadores, cargos da staff, telas ajustadas para qualquer resolução e o /treino, um aim trainer com 10 modos dentro do servidor. Hoje o servidor está encerrado.",
    situacao: "Encerrado",
    ativo: false,
    ondeRoda: "PC, dentro do GTA V",
    oQueE: "Servidor de GTA RP (FiveM)",
    stack: [
      { grupo: "Jogo", itens: ["Lua", "vRP", "FiveM"] },
      { grupo: "Telas", itens: ["HTML", "CSS", "JavaScript"] },
      { grupo: "Infra", itens: ["MariaDB", "Docker", "Linux"] },
    ],
    galeria: [
      { src: "/nuis/guia.png", aba: "Guia", legenda: "Guia de boas-vindas, a primeira tela de quem entrava." },
      { src: "/nuis/treino.png", aba: "/treino", legenda: "/treino: escolha do modo e resultado da rodada." },
      { src: "/nuis/treino-benchmark.png", aba: "Benchmark", legenda: "/treino: benchmark com cenários fixos.", retrato: true },
      { src: "/nuis/treino-ranking.png", aba: "Ranking", legenda: "/treino: ranking por modo e dificuldade.", retrato: true },
    ],
    notaGaleria: "Os nomes nos prints são de exemplo.",
  },
  {
    slug: "resetgg-com",
    nome: "resetgg.com",
    tagline: "Site e loja do servidor, com entrega automática no jogo.",
    resumo:
      "Fiz no lugar de uma plataforma paga. O jogador entrava com o Discord, pagava com PIX, cartão ou PayPal, e o item chegava no personagem sozinho, sem entrega em dobro. Foram 155 pedidos. O site também tinha o ranking público de kills e um painel da staff com manual e quiz.",
    situacao: "Site no ar, servidor encerrado",
    ativo: false,
    ondeRoda: "Navegador",
    oQueE: "Loja com entrega no jogo",
    stack: [
      { grupo: "Back-end", itens: ["Node.js", "Express", "SQLite"] },
      { grupo: "Pagamento", itens: ["Mercado Pago", "PayPal"] },
      { grupo: "Infra", itens: ["Docker"] },
    ],
    galeria: [{ src: "/projetos/resetgg-loja.webp", aba: "Loja", legenda: "A loja, com a escolha de dias e nível do VIP." }],
    link: { href: "https://resetgg.com", label: "Abrir resetgg.com" },
  },
];

export const outrosProjetos: Projeto[] = [
  {
    slug: "financas-familia",
    nome: "Controle Financeiro Familiar",
    tagline: "Um app para a minha família ver para onde o dinheiro vai.",
    resumo:
      "Importa extratos em OFX e CSV, conecta aos bancos pela Pluggy e separa os gastos por categoria, pessoa e assinatura. Roda no meu servidor de casa, com backup toda noite.",
    situacao: "Em uso em casa",
    ativo: true,
    ondeRoda: "Navegador",
    oQueE: "Finanças da casa",
    stack: [{ itens: ["Next.js", "TypeScript", "PostgreSQL", "Vitest"] }],
  },
  {
    slug: "bots-discord",
    nome: "Bots do Discord",
    tagline: "Os bots que ligavam a comunidade da Reset ao servidor.",
    resumo:
      "Whitelist por painel gravando direto no banco do jogo, tickets de suporte, pesquisa de jogador e ferramentas da staff. Passaram 4,6 mil contas pela whitelist.",
    situacao: "Encerrado",
    ativo: false,
    ondeRoda: "Discord",
    oQueE: "Whitelist, suporte e staff",
    stack: [{ itens: ["TypeScript", "discord.js", "Node.js", "Docker"] }],
  },
];

export const ferramentas = {
  dia: ["TypeScript", "Node.js", "React", "Next.js", "SQL"],
  tambem: ["Rust", "Lua", "React Native", "PostgreSQL", "MariaDB", "Docker", "Linux"],
};
