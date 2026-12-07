# Portfólio — Roger Valentim

Portfólio profissional voltado a oportunidades em Desenvolvimento Front-End e Engenharia de Software. Reúne projetos com estudos de caso, experiência, certificações e contato em uma interface bilíngue (PT/EN), responsiva e orientada a desempenho.

Construído com Next.js App Router, React 19, TypeScript e Tailwind CSS 4, com Server Components, SEO técnico centralizado e acessibilidade por padrão.

[![Next.js](https://img.shields.io/badge/Next.js-16.0.10-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visitar-10B981?style=for-the-badge)](https://roger-portfolio-gamma.vercel.app/)

[![Prévia do portfólio](./image.png)](https://roger-portfolio-gamma.vercel.app/)

## Destaques de Arquitetura & Engenharia

- **Renderização & Performance:** App Router com React Server Components; JavaScript no cliente só onde há interação (header, filtros, diálogo, animações). Fontes via `next/font/google` (`DM Sans` e `JetBrains Mono`, `display: swap`) e imagens com `next/image`, com carregamento tardio fora da primeira dobra. Sem dependências de runtime além de `next`, `react` e `react-dom`.
- **UI & Design System:** Tailwind CSS 4 com tokens em `@theme` (`app/globals.css`): superfícies em camadas a partir de `#09090B`, hairlines de 1px no lugar de sombras e um único acento, `#10B981`. Componentes reutilizáveis como `ActionLink`, `ActionButton`, `SectionShell`, `SectionHeading`, `FilterTabs`, `ProjectCard` e `BrandLogo`. Estudos de caso abrem em um `<dialog>` nativo.
- **Motion:** tokens de duração e easing centralizados em `app/lib/motion.ts` e expostos como variáveis CSS pelo `MotionProvider`. As seções entram com `SectionReveal` (IntersectionObserver), e tudo respeita `prefers-reduced-motion`: sem JS ou com movimento reduzido, nenhum conteúdo fica oculto.
- **Internacionalização (i18n):** rotas `/pt` e `/en` geradas estaticamente (`generateStaticParams`), com textos de interface em `app/i18n.ts` e conteúdo localizado (`{ pt, en }`) em `app/data/`. Metadados, canonical e `alternates.languages` configurados para `pt-BR` e `en-US`.
- **SEO Técnico:** domínio e dados estruturados centralizados em `app/lib/seo.ts`, com JSON-LD `ProfilePage`/`Person`, `/sitemap.xml`, `/robots.txt`, imagem Open Graph de 1200 × 630 e canonical por localidade. Deploys de preview na Vercel recebem `noindex` e bloqueio por robots.
- **Acessibilidade (a11y):** um `h1` por página, seções em `h2`, cards em `h3`, projetos como `<article>` e skip link para o conteúdo principal. Foco visível, nomes acessíveis dinâmicos por idioma, alvos de toque de 44 px no mobile e navegação completa por teclado.

## Projetos em Destaque

| Projeto | Breve descrição | Stack principal | Links |
| --- | --- | --- | --- |
| FlowForge UI | Editor visual de pipelines de agentes de IA com canvas interativo, streaming em tempo real e Design System no Storybook. | React, TypeScript, Tailwind CSS, Storybook, Docker | [Código](https://github.com/rogervalentim/flow-forge) |
| [CineVerse](https://movies-next-seven.vercel.app/) | Catálogo de filmes e séries com busca, destaques e páginas de detalhe alimentadas pela API do TMDB. | Next.js, TypeScript, Tailwind CSS, TanStack Query | [Código](https://github.com/rogervalentim/movies-next) |
| [FoodDelivery UI](https://ifood-fsw.vercel.app/) | Fluxo completo de pedido: restaurantes, cardápios, carrinho e resumo antes do checkout. | Next.js, TypeScript, Prisma, Tailwind CSS | [Código](https://github.com/rogervalentim/ifood-fsw) |
| [Evogym](https://gym-app-mocha.vercel.app/) | Landing page de academia com programas, provas sociais e formulário de contato. | React.js, TypeScript, Tailwind CSS | [Código](https://github.com/rogervalentim/gym_app) |
| [CommerceFlow](https://blog-28ma.vercel.app/) | Landing page de conversão para uma plataforma de lojas online, com planos, benefícios e CTA. | Next.js, TypeScript, Tailwind CSS | [Código](https://github.com/rogervalentim/blog) |
| [Panto Furniture](https://panto-funiture.vercel.app/) | Vitrine de móveis em HTML, CSS e JavaScript puro, com catálogo por categorias. | HTML5, CSS3, JavaScript | [Código](https://github.com/rogervalentim/panto-funiture) |
| [Green Bank](https://green-bank-pied.vercel.app/) | Landing page institucional de banco digital com benefícios, depoimentos e FAQ. | Next.js, TypeScript, Tailwind CSS | [Código](https://github.com/rogervalentim/green-bank) |

## Estrutura do Projeto

```text
app/
├── [locale]/            # Rotas localizadas /pt e /en (metadados por idioma)
├── site/                # Seções: Header, Hero, About, Projects, Experience, Certificates, Cta, Footer
├── components/          # UI reutilizável: links, badges, filtros, cards, diálogo, logo, motion
├── data/
│   ├── profile.ts       # Dados pessoais, contatos, stack e textos do Hero/About
│   ├── projects.ts      # Projetos, estudos de caso, tags, links e linha do tempo
│   └── certificates.ts  # Certificações por categoria
├── lib/
│   ├── seo.ts           # Domínio, metadados, JSON-LD e controle de preview
│   ├── motion.ts        # Tokens de duração, easing e springs
│   └── fonts.ts         # DM Sans e JetBrains Mono via next/font
├── i18n.ts              # Traduções de navegação e interface
├── globals.css          # Tokens do tema (Tailwind @theme) e utilitários
├── sitemap.ts           # Sitemap dinâmico
├── robots.ts            # Regras de indexação para produção e preview
├── opengraph-image.tsx  # Imagem social 1200 × 630
└── icon.svg             # Favicon (monograma RV)
public/
├── projects/            # Capturas dos projetos
├── curriculo-roger-valentim.pdf
└── curriculo-roger-valentim-en.pdf
```

## Como Executar Localmente

**Pré-requisitos:** Node.js `>= 20.9` e npm.

```bash
git clone https://github.com/rogervalentim/roger-portfolio.git
cd roger-portfolio
npm ci
npm run dev
```

A aplicação fica disponível em `http://localhost:3000` e redireciona `/` para `/pt`.

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run lint` | ESLint (config do Next.js) |
| `npm run typecheck` | Checagem de tipos com `tsc --noEmit` |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção |

## Adicionando um Projeto

1. Coloque a captura em `public/projects/`.
2. Adicione uma entrada em `app/data/projects.ts` com título, descrição e estudo de caso em `{ pt, en }`, tecnologias e links. Informe `githubUrl` apenas se o repositório for público.
3. Rode `npm run lint && npm run typecheck`. O card, o filtro e o diálogo são gerados a partir dos dados.

---

- **Live Demo:** [roger-portfolio-gamma.vercel.app](https://roger-portfolio-gamma.vercel.app/)
- **GitHub:** [github.com/rogervalentim](https://github.com/rogervalentim)
- **LinkedIn:** [linkedin.com/in/rogervalentim33](https://www.linkedin.com/in/rogervalentim33)
