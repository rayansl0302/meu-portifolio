# Rayan Silva Lima — Portfolio

Portfólio pessoal desenvolvido com Next.js 15, TypeScript, Tailwind CSS e Framer Motion. Design dark premium com glassmorphism, gradientes e animações.

## Stack

- **Next.js 15** — App Router + React 19
- **TypeScript** — strict mode
- **Tailwind CSS** — tema customizado (dark palette + utilities)
- **Framer Motion** — animações de scroll, stagger, flip cards e tilt 3D
- **Lucide React** — ícones

## Funcionalidades

- Hero com typewriter animado e parallax suave
- Seção Sobre com foto, timeline de experiências, barras de proficiência e idiomas
- Cards de projetos com flip revelando desafio técnico, solução e stack completa
- Filtro de projetos por categoria com animação de layout
- Formulário de contato
- Navbar responsiva com indicador de seção ativa
- 100% responsivo (mobile first)

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Estrutura

```
src/
├── app/          # layout, globals.css, page.tsx
├── components/   # ui (Badge, Button, Section) + layout (Navbar)
├── data/         # projects.ts — projetos, experiências, stack, stats
├── hooks/        # useScroll, useActiveSection
└── sections/     # Hero, About, Projects, ProjectCard, Contact
```

## Customização

Todos os dados ficam em [`src/data/projects.ts`](src/data/projects.ts): projetos, experiências, tech stack e estatísticas. Edite apenas esse arquivo para atualizar o conteúdo.

O tema de cores fica em [`tailwind.config.ts`](tailwind.config.ts) e os utilitários globais em [`src/app/globals.css`](src/app/globals.css).
