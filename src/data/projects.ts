export type ProjectCategory = "saas" | "mobile" | "web" | "ai" | "automation";

export interface ProjectLink {
  github?: string;
  demo?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  tags: string[];
  highlights: string[];
  gradient: string;
  icon: string;
  links: ProjectLink;
  featured: boolean;
  category: ProjectCategory;
  metrics?: string[];
  status: "production" | "development" | "shipped";
}

export const projects: Project[] = [
  {
    id: "trazpronto",
    title: "TrazPronto",
    tagline: "SaaS completo de gestão para restaurantes",
    description:
      "Plataforma multi-tenant para restaurantes com frente de caixa, controle de pedidos delivery/mesas, gestão de estoque, cálculo de CMV, relatórios analíticos e integração com pagamentos PIX via Asaas.",
    challenge:
      "Construir uma solução SaaS robusta que unificasse frente de caixa, delivery e controle financeiro, com múltiplos estabelecimentos isolados e onboarding simplificado.",
    solution:
      "Arquitetura dual-framework: landing page em React/Vite com Bootstrap para conversão rápida e sistema interno em Angular 17 com Firebase para operação em tempo real. Integração direta com a API Asaas para PIX.",
    tags: ["Angular 17", "React", "TypeScript", "Firebase", "Vite", "Bootstrap", "RxJS", "Asaas API", "PWA"],
    highlights: [
      "Sistema multi-tenant com isolamento por estabelecimento",
      "Frente de caixa com suporte a mesas e delivery",
      "Cálculo automático de CMV e relatórios de margem",
      "Integração PIX com geração de QR code em tempo real",
    ],
    metrics: ["Multi-tenant", "PIX integrado", "Real-time"],
    gradient: "from-orange-500/20 via-red-500/10 to-pink-500/20",
    icon: "UtensilsCrossed",
    links: {},
    featured: true,
    category: "saas",
    status: "production",
  },
  {
    id: "fluxypay",
    title: "FluxyPay",
    tagline: "SaaS de automação WhatsApp para afiliados Mercado Livre",
    description:
      "Plataforma SaaS completa para automação de grupos WhatsApp com foco em marketing de afiliados do Mercado Livre. Inclui dashboard admin, agendamento de campanhas, bot anti-ban e gerenciamento de grupos.",
    challenge:
      "Criar um sistema de automação resiliente que burle as proteções anti-bot do WhatsApp, mantendo custo operacional baixo (~R$35/mês) e escalabilidade para múltiplos clientes.",
    solution:
      "Monorepo com backend Node/Express usando Baileys para WhatsApp, Playwright para scraping de produtos ML, Prisma + Supabase para persistência e React para o dashboard. Implementação de 8 camadas anti-ban com delays randomizados e rotação de templates.",
    tags: ["Node.js", "TypeScript", "React", "Baileys", "Playwright", "Prisma", "Supabase", "Express"],
    highlights: [
      "8 camadas de proteção anti-ban implementadas",
      "Scraping automático de produtos com melhores comissões",
      "Dashboard com métricas de campanhas em tempo real",
      "Custo operacional de R$35/mês com Railway + Vercel",
    ],
    metrics: ["8 camadas anti-ban", "R$35/mês", "Multi-cliente"],
    gradient: "from-green-500/20 via-emerald-500/10 to-teal-500/20",
    icon: "Bot",
    links: {},
    featured: true,
    category: "automation",
    status: "production",
  },
  {
    id: "alugapro",
    title: "AlugaPro",
    tagline: "Plataforma de aluguel cross-platform (Web + iOS + Android)",
    description:
      "Aplicativo de aluguel completo com suporte nativo a iOS e Android via Capacitor, backend Firebase, exportação de contratos em PDF e planilhas Excel, e animações fluidas com Framer Motion.",
    challenge:
      "Entregar uma experiência nativa em mobile sem manter duas codebases separadas, mantendo performance aceitável para listas longas de imóveis e geração de contratos offline.",
    solution:
      "React + Vite como core web, Capacitor para bridging nativo, TanStack Query para cache otimista e sincronização offline-first, jsPDF + autotable para geração de contratos sem servidor.",
    tags: ["React", "TypeScript", "Capacitor", "Firebase", "TanStack Query", "Tailwind CSS", "Framer Motion", "jsPDF"],
    highlights: [
      "App nativo iOS/Android a partir de uma única codebase React",
      "Geração de contratos PDF com assinaturas offline",
      "Cache otimista com TanStack Query para UX instantânea",
      "45+ dependências gerenciadas com zero conflitos",
    ],
    metrics: ["iOS + Android", "Offline-first", "PDF generation"],
    gradient: "from-blue-500/20 via-teal-500/10 to-emerald-500/20",
    icon: "Home",
    links: {},
    featured: true,
    category: "mobile",
    status: "production",
  },
  {
    id: "design-generator",
    title: "Design Generator AI",
    tagline: "Geração automatizada de design briefs com Claude AI + Figma",
    description:
      "Ferramenta que lê arquivos Figma, envia contexto para Claude (Anthropic SDK) e gera design briefs estruturados em Markdown prontos para o Figma MCP. Suporta plugin Figma para geração de imagens e múltiplos formatos de exportação.",
    challenge:
      "Criar uma ponte entre análise de design no Figma e geração de conteúdo via IA que fosse confiável, com prompts estruturados e suporte ao protocolo MCP para integração direta com ferramentas de design.",
    solution:
      "Next.js 15 como hub central, integração com Figma API para leitura de frames e componentes, Anthropic SDK para geração de briefs contextualizados, servidor MCP customizado e integração com Google Drive API para exportação.",
    tags: ["Next.js 15", "TypeScript", "Anthropic SDK", "MCP", "Figma API", "Google Drive API", "React 19"],
    highlights: [
      "Servidor MCP próprio para integração com Claude Desktop",
      "Análise automática de componentes e estilos Figma",
      "Compressão inteligente de imagens para otimizar tokens",
      "Exportação para múltiplos formatos (Figma, Drive, Markdown)",
    ],
    metrics: ["MCP Server", "AI-powered", "Figma native"],
    gradient: "from-emerald-500/20 via-teal-500/10 to-green-500/20",
    icon: "Sparkles",
    links: {},
    featured: true,
    category: "ai",
    status: "production",
  },
  {
    id: "meu-estoque",
    title: "Meu Estoque",
    tagline: "Sistema de inventário multi-tenant com suporte offline (PWA)",
    description:
      "Aplicação PWA completa de controle de estoque com mapeamento de posições físicas, movimentações de entrada/saída, relatórios com exportação CSV/Excel e sistema de permissões em 4 níveis.",
    challenge:
      "Garantir operação contínua em ambientes com conectividade instável (galpões/armazéns), mantendo integridade dos dados com conflito de sincronização entre sessões offline.",
    solution:
      "PWA com Service Worker para cache inteligente, Firestore com listeners de tempo real, React Hook Form para validação otimizada e sistema de permissões baseado em claims do Firebase Auth.",
    tags: ["React 19", "Firebase", "Tailwind CSS", "PWA", "TypeScript", "React Hook Form", "React Router v7"],
    highlights: [
      "Funciona 100% offline com sync automático ao reconectar",
      "4 níveis de permissão com isolamento por tenant",
      "Mapeamento visual de posições físicas no armazém",
      "Exportação para CSV/Excel com filtros avançados",
    ],
    metrics: ["100% offline", "Multi-tenant", "4 níveis de acesso"],
    gradient: "from-cyan-500/20 via-sky-500/10 to-blue-500/20",
    icon: "Package",
    links: {},
    featured: false,
    category: "web",
    status: "production",
  },
  {
    id: "agendei",
    title: "Agendei",
    tagline: "Sistema de agendamento com calendário interativo e analytics",
    description:
      "Plataforma de agendamento de consultas e eventos com visualização em calendário (React Big Calendar), dashboards analíticos com Recharts e autenticação completa via Supabase.",
    challenge:
      "Implementar um calendário interativo de alta performance com suporte a múltiplos visualizadores (dia/semana/mês), drag-and-drop para reagendamento e notificações em tempo real.",
    solution:
      "Next.js 16 com React Big Calendar customizado, Supabase para auth e realtime subscriptions, Recharts para dashboards responsivos e Radix UI para componentes acessíveis.",
    tags: ["Next.js", "React 19", "TypeScript", "Supabase", "Recharts", "React Big Calendar", "Radix UI", "Tailwind CSS"],
    highlights: [
      "Calendário com drag-and-drop para reagendamento",
      "Dashboards analíticos com múltiplas métricas",
      "Notificações em tempo real via Supabase Realtime",
      "Interface acessível com Radix UI primitives",
    ],
    metrics: ["Realtime", "Drag & Drop", "Analytics"],
    gradient: "from-amber-500/20 via-yellow-500/10 to-orange-500/20",
    icon: "CalendarDays",
    links: {},
    featured: false,
    category: "web",
    status: "production",
  },
  {
    id: "ata-facilita",
    title: "Ata Facilita",
    tagline: "Extração automática de tarefas de atas via OCR",
    description:
      "Ferramenta que processa imagens/fotos de atas de reunião usando OCR (OCR.space API), extrai automaticamente tarefas e responsáveis, categoriza por tipo e gera relatórios exportáveis.",
    challenge:
      "Transformar texto bruto extraído por OCR (frequentemente ruidoso) em tarefas estruturadas com responsáveis, prazos e categorias de forma confiável.",
    solution:
      "Pipeline de processamento com OCR.space API, parsing regex adaptativo para padrões de ata, algoritmo de categorização por palavras-chave e exportação em múltiplos formatos.",
    tags: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "OCR.space API"],
    highlights: [
      "Upload por drag-and-drop com pré-visualização",
      "Extração inteligente de responsáveis e prazos",
      "Categorização automática de tarefas",
      "Exportação de relatórios estruturados",
    ],
    metrics: ["OCR automático", "Zero backend own", "Exportação PDF"],
    gradient: "from-teal-500/20 via-emerald-500/10 to-green-500/20",
    icon: "ClipboardList",
    links: {},
    featured: false,
    category: "web",
    status: "shipped",
  },
];

export const categories: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "Todos", value: "all" },
  { label: "SaaS", value: "saas" },
  { label: "Automação", value: "automation" },
  { label: "Mobile", value: "mobile" },
  { label: "IA & Ferramentas", value: "ai" },
  { label: "Web Apps", value: "web" },
];

export const techStack = [
  { name: "Angular (2+)", level: 92 },
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 90 },
  { name: "RxJS", level: 80 },
  { name: "Vue.js", level: 78 },
  { name: "React Native", level: 75 },
  { name: "Tailwind CSS / SCSS", level: 88 },
  { name: "Firebase / AWS", level: 82 },
  { name: "API REST / GraphQL", level: 88 },
  { name: "Figma / Adobe XD", level: 80 },
];

export const stats = [
  { value: "5+", label: "Anos de experiência" },
  { value: "30+", label: "Projetos entregues" },
  { value: "8+", label: "Empresas atendidas" },
  { value: "3", label: "SaaS em produção" },
];

export const experience = [
  {
    period: "Nov/2024 — Atual",
    role: "Desenvolvedor Front-End",
    company: "Wiser Experience",
    stack: ["React", "TypeScript", "React Native", "Expo", "Fluent UI", "GraphQL"],
    description:
      "Desenvolvimento de aplicações com React e TypeScript, integração com APIs REST e GraphQL, implementação de interfaces via Figma e atuação em projetos React Native/Expo voltados à experiência do usuário.",
    current: true,
  },
  {
    period: "Nov/2024 — Atual",
    role: "Desenvolvedor Front-End Freelancer",
    company: "Aquarela",
    stack: ["React", "Next.js", "Vue.js", "Tailwind CSS"],
    description:
      "Desenvolvimento de aplicações web com React, Next.js e Vue.js, construção de interfaces responsivas, componentes reutilizáveis e integrações com APIs REST.",
    current: true,
  },
  {
    period: "2024 — Atual",
    role: "Desenvolvedor Front-End Freelancer",
    company: "AssistechPWR",
    stack: ["Angular", "TypeScript", "API REST"],
    description:
      "Desenvolvimento de sistemas web com Angular e TypeScript, criação de componentes/módulos reutilizáveis e manutenção evolutiva de aplicações.",
    current: true,
  },
  {
    period: "Abr/2024 — Nov/2024",
    role: "Desenvolvedor Front-End",
    company: "Voupra",
    stack: ["WordPress", "PHP", "C#", "CSHTML", "jQuery"],
    description:
      "Desenvolvimento e manutenção de websites corporativos e sistemas institucionais com foco em UX/UI e metodologia Mobile First.",
    current: false,
  },
  {
    period: "Nov/2023 — Abr/2024",
    role: "Desenvolvedor Front-End",
    company: "Resoluti Soluções em TI",
    stack: ["Angular 12+", "TypeScript", "RxJS", "Angular Material", "AWS"],
    description:
      "Desenvolvimento com Angular 12+, TypeScript e RxJS. Implementação de interfaces com Angular Material, integração com APIs REST e projetos hospedados em AWS.",
    current: false,
  },
  {
    period: "Ago/2023 — Out/2023",
    role: "Desenvolvedor Front-End Pleno",
    company: "Crypttus Sistemas",
    stack: ["Vue.js", "Tailwind CSS", "SCSS", "Axios", "Figma"],
    description:
      "Desenvolvimento de sistemas corporativos com Vue.js, consumo de APIs REST via Axios, participação em squads ágeis e colaboração com equipes de UX/UI.",
    current: false,
  },
  {
    period: "Jan/2023 — Jul/2023",
    role: "Desenvolvedor Front-End",
    company: "Reweb – Acelere suas Vendas",
    stack: ["TypeScript", "JavaScript", "Sass", "Gulp"],
    description:
      "Criação de landing pages e websites responsivos para agência de marketing digital, integrações com CRM e APIs, processos ágeis com Scrum e Kanban.",
    current: false,
  },
  {
    period: "Out/2021 — Dez/2022",
    role: "Desenvolvedor Front-End",
    company: "Educa Mais Brasil",
    stack: ["Angular 2+", "AngularJS", "TypeScript", "RxJS", "WordPress"],
    description:
      "Desenvolvimento e manutenção de sistemas educacionais com Angular, interfaces responsivas Mobile First e manutenção de projetos WordPress.",
    current: false,
  },
];
