# Alfredo’s Software — Site Institucional, Portfólio Técnico e Vitrine de Produtos

Site oficial da **Alfredo’s Software** e portfólio técnico de **Alfredo Santos**, desenvolvido com foco em clareza de engenharia, interatividade, acessibilidade e alta performance no GitHub Pages.

- **URL de produção:** https://alfredobsantos.github.io/
- **Documentação legal do DarkAgentBot:** https://alfredobsantos.github.io/darkagentbot-legal/
- **Jogo acadêmico (TADSgraça Adventure):** https://alfredobsantos.github.io/AutoriaGame/

## Stack Tecnológica

- **Frontend:** Vite, React 19, TypeScript, Tailwind CSS v4
- **Movimento & Componentes:** Framer Motion (`MotionConfig reducedMotion="user"`), componentes adaptados do [OriginKit](https://www.originkit.dev/) (`MagneticButton`, `ScrambleText`, `TiltCard`, `FloatingDock`), Lucide Icons
- **Rotas:** React Router v7 com fallback SPA (`public/404.html`) para GitHub Pages
- **Qualidade & Testes:** ESLint, Vitest, Testing Library, Playwright (E2E + inspeção visual em 4 viewports)
- **CI/CD:** GitHub Actions + GitHub Pages

## Estrutura do Projeto

```text
├── .github/workflows/deploy.yml   # Pipeline de lint, testes, build e deploy no GitHub Pages
├── e2e/                           # Testes E2E e screenshots Playwright
├── public/                        # Assets estáticos, 404.html, favicon, og-image, sitemap, robots, manifest
├── src/
│   ├── components/
│   │   ├── originkit/             # Componentes interativos adaptados do OriginKit
│   │   ├── Hero.tsx               # Hero com mapa interativo do ecossistema
│   │   ├── ProductsSection.tsx    # Vitrine Pizza SaaS, AlfredoRH, Dark Bots e DarkAgentBot
│   │   ├── ProjectsSection.tsx    # Cards de estudos de caso
│   │   ├── LogScopeLab.tsx        # Laboratório interativo de análise de logs fictícios
│   │   ├── GameSection.tsx        # Seção pixel art com iframe lazy-loaded do TADSgraça Adventure
│   │   ├── ExperienceSection.tsx  # Trajetória profissional e formação
│   │   ├── TechStackSection.tsx   # Stack categorizada + marquee acessível
│   │   ├── AboutSection.tsx       # Narrativa de evolução e idiomas
│   │   └── ContactSection.tsx     # CTA final e canais de contato
│   ├── config/site.ts             # Constantes configuráveis (URLs, jogo, links legais e sociais)
│   ├── data/content.ts            # Conteúdo bilíngue revisado (PT-BR / EN)
│   ├── i18n/LanguageContext.tsx   # Seletor de idioma PT-BR / EN
│   ├── pages/                     # HomePage, ProjectDetailPage, LogScopePage, NotFoundPage
│   └── test/                      # Testes unitários e de integração (Vitest)
└── PUBLIC_CONTENT_MANIFEST.md     # Registro de revisão de privacidade e licenças
```

## Desenvolvimento Local

```bash
npm install
npm run dev
```

### Variáveis de Ambiente Opcionais

Crie um `.env.local` (não versionado) se desejar testar o jogo local ou preencher canais adicionais:

```env
VITE_AUTORIA_GAME_URL=http://localhost:8080/
VITE_LINKEDIN_URL=https://www.linkedin.com/in/seu-perfil
VITE_CONTACT_EMAIL=contato@seudominio.com
VITE_RESUME_URL=/curriculo.pdf
```

## Build e Testes

```bash
# Lint
npm run lint

# Testes unitários e de integração (Vitest)
npm run test

# Build estático de produção (gera dist/)
npm run build

# Testes E2E e verificação visual (Playwright)
npm run test:e2e
```

## Deploy Automático

O workflow `.github/workflows/deploy.yml` executa instalação (`npm ci`), lint, testes Vitest, build e publica a pasta `dist/` automaticamente no GitHub Pages a cada push na branch `main`.

## Créditos e Conformidade

- **TADSgraça Adventure** é um projeto acadêmico em equipe (UFRN, 2024) desenvolvido por Leandro Moura, Allefe Felipe, Alfredo Santos e Lucas Emanoel.
- Os links de Termos de Serviço e Política de Privacidade do **DarkAgentBot** apontam exclusivamente para o repositório oficial `AlfredoBsantos/darkagentbot-legal`.
- Consulte [`PUBLIC_CONTENT_MANIFEST.md`](./PUBLIC_CONTENT_MANIFEST.md) para detalhes sobre dados fictícios e verificação de licenças.
