# 09 — Progresso Persistente: ALFREDO.OS — A World Beneath the Code

> **Fonte única de verdade** sobre o estado técnico do ALFREDO.OS.
> Acessível no repositório (`docs/world-rebuild/09-progress.md`) e no vault Obsidian via junction (`Projects/ALFREDO.OS/RepositoryDocs/09-progress.md`).
> Última atualização (Checkpoint E.13 — Release Candidate): `2026-12-10T18:18-03:00` por `Antigravity` (**Checkpoint E.13 — Release Candidate** concluído: dados profissionais públicos autorizados em `SITE_CONFIG.social` (`LinkedIn`, `E-mail` com `mailto:` e copiar, `GitHub`, `public/resume/` preparado mantendo currículo pendente), `ML LAB` re-verificado em hibernação com fallback `9s`, `tsc=0`, `vite build=845ms`, `Vitest=32/32 PASS`, `dist/` estático validado nos 7 viewports, auditoria pré-commit e plano de publicação `.github/workflows/deploy.yml` documentados em `docs/world-rebuild/10-final-report.md`. Sem commit/push/deploy).

## 1. Objetivo completo do projeto

Reconstruir o portfólio como um universo vertical contínuo em pixel art, com cinco regiões interligadas:

1. **Sky Islands** (`#inicio`) — **Aprovada visualmente** (`ADR-0002`, `ADR-0004`) + **Parallax C.1 validado** (âncora em `0px` na carga inicial + dissolve de costura `sky-base`)
2. **Sky Descent** (`#descida`) — **Aprovada visualmente** (`ADR-0004`) + **Parallax C.1 validado** (transição contínua com `Sky Islands` e `Surface CRT`)
3. **Surface CRT** (`#jogo`) — **Aprovada visualmente** (`ADR-0004`) + **Parallax C.1 validado** com jogo HTML5 Canvas real no CRT (`crt-station-group`)
4. **The Roots** (`#trajetoria` / `#raizes`) — **Aprovada visualmente** (`ADR-0004`) + **Parallax C.1 validado** (26 nós estáticos + profundidade em cavernas, raízes e cristais)
5. **Underground City** (`#cidade`) — **Aprovada visualmente** (`ADR-0004`) + **Parallax C.1 validado** (`tower-group`, `ml-lab-group`, `logscope-group`, `projetos-group` acoplados às plataformas)

Preservar integralmente todas as funcionalidades existentes: jogo real no CRT (`TADSgraça Adventure`), `ML LAB` (3 projetos Streamlit reais), `LOGSCOPE` (`/logscope`), Projetos e Produtos (`AlfredoRH`, `DarkAgentBot` + links legais), Torre `ALFREDO.OS`, informações profissionais, troca PT-BR/EN, sistema de janelas retrô / Taskbar e rotas existentes (`/`, `/projetos/:slug`, `/logscope`, `404`).

## 2. Estado real validado em `2026-12-10T14:17-03:00` (Checkpoint C.2.1 — Polimento Visual e Coerência Física)

- **Repositório / Branch / HEAD**: `C:\Users\alfre\Alfredo'sSoftwere-legal\AlfredoBsantos.github.io` · `feat/world-beneath-code` · `HEAD b838b1f` (sem push/deploy).
- **Aprovações registradas**: `ADR-0005` (C.1) e `ADR-0006` (C.2).
- **Correções C.2.1 aplicadas em `/?world=v2` (Taskbar/OS estacionada em `?worldOs=1` durante C.2.1)**:
  1. `Sky Descent` (`src/world/regions/skyDescent.ts`): sobreposição vertical ampliada entre `distant-mountains` (`-14, -26, 128%`), `green-hills` (`-8, -12, 116%`) e `dense-forest` (`-6, 12, 112%, parallax 68%`) cobrindo todo o deslocamento relativo máximo (`±56px`), eliminando bolsões azuis em desktop e mobile.
  2. `Surface CRT → The Roots` (`WorldEngine.tsx`, `surface.ts`, `roots.ts`): `foreground-grass` com `clipPath` orgânico serrilhado (`72%..99%`) sem fade linear e `parallaxPct: 106`, unido às raízes naturais superiores elevadas (`y: -5.5%..-4.5%`, `zIndex: 14`).
  3. `The Roots → Underground City` (`worldManifest.ts`, `WorldEngine.tsx`, `roots.ts`): `roots.baseGradient` esvaído para transparente, máscaras suaves em `deep-cave-background` (fundo) e `cavern-background` (topo) no ramo `backdrop`, `rock-ledge-03/04` habilitados no mobile, névoas com máscara radial e `-mt-24 md:-mt-40` em `underground-city`.
  4. `Underground City` (`undergroundCity.ts`, `WorldEngine.tsx`): Torre `ALFREDO.OS`, edifícios e piso inferior com `loading="eager"` visíveis no mobile; plataformas alinhadas (`parallaxPct: 100` em `logscope-group`); novo primeiro plano inferior ancorado (`city-floor-rock-left`, `city-floor-deck-center`, `city-floor-rock-right`, total `105` nós) sustentando cerejeira, flores, samambaias e folhagens via `parentId` + `parallaxPct: 115`, e faixa `#073F41` inferior removida.
- **Validação & Telemetria (Playwright após último edit)**:
  - `1920×1080`, `1440×900`, `1366×768`, `1024×768`, `768×1024`, `390×844`, `360×800`: **`0 px` overflow**, **`0` imagens quebradas**, **`0` erros de console/página**, **`osOverlayPresent: false`** em `/?world=v2`.
  - Desktop Scroll (`1440×900`): **`59.8 FPS`** (`16.71 ms` avg / `16.8 ms` p95, `0` long tasks, `0` CLS, `0` re-renders). Mobile Scroll (`390×844`): **`60.0 FPS`** (`16.57 ms` avg, `0` long tasks, `0` CLS, `0` re-renders).
  - `npx tsc --noEmit` (**APROVADO**), `npx vite build` (**APROVADO**, `1.22s`), `npx vitest run src/test/WorldEngine.test.tsx` (**18/18 PASS**).

## 3. Classificação oficial das 5 regiões e Checkpoints

| Região | Classificação atual | Resumo técnico |
|---|---|---|
| **1. Sky Islands** | **Aprovada visualmente** | 22 nós estáticos desktop / 14 mobile em `/?world=v2`; aprovada em `ADR-0002`; parallax reservado ao Checkpoint C; botão `hero-island` (`actionId="alfredo-tower"`) aguarda handler de janela no Checkpoint C/D |
| **2. Sky Descent** | **Validada tecnicamente** | 6 nós estáticos + ajuste mobile da Etapa 1 costurando nuvens e montanhas; aguarda aprovação visual do usuário (Checkpoint B) |
| **3. Surface CRT** | **Validada tecnicamente** | 17 nós estáticos + 3 micro-ajustes da Etapa 1 + `CRTStationEmbed.tsx` com jogo real `TADSgraça Adventure` (`500×350`); aguarda aprovação visual do usuário (Checkpoint B) |
| **4. The Roots** | **Validada tecnicamente** | 26 nós estáticos (`roots.ts`) com 19 WebP únicos + `bio-root-01..04` + névoas e transição inferior `roots-arch-mist-purple`; UTF-8 limpo; captura desktop e mobile validadas sem overflow |
| **5. Underground City** | **Validada tecnicamente** | 31 nós estáticos (`undergroundCity.ts`) cobrindo os 31 WebP com hierarquia completa (caverna, skyline, cachoeiras, plataformas, torre `ALFREDO.OS`, `ML LAB`, `LOGSCOPE`, `PROJETOS`, raízes biomecânicas, cerejeira, flora e partículas); aguarda aprovação visual do usuário |

| Checkpoint | Escopo | Status comprovado |
|---|---|---|
| **A** | `WorldPureCanvas.tsx` em `/` | Concluído (mantido como fallback em `/`) |
| **B.1** | `WorldEngine.tsx` + `?world=v2` + `Sky Islands` estática | **Concluído e aprovado visualmente (`ADR-0002`)** |
| **B.2** | `Sky Descent` + `Surface CRT` + jogo real no CRT + 3 micro-ajustes | **Concluído e validado tecnicamente — aguardando aprovação visual** |
| **B.3** | `The Roots` (`26` nós) + `Underground City` (`31` nós) + 5 regiões contínuas em `/?world=v2` | **Concluído e aprovado artisticamente (`ADR-0004`)** |
| **C.1** | Motor centralizado de parallax rAF em `useWorldParallax.ts` + `WorldEngine.tsx` + costura `sky-base` | **Concluído e aprovado para continuidade (`ADR-0005`)** |
| **C.2** | Animações ambientais nas 5 regiões + partículas + pausa fora da viewport + validação C.3/C.4 | **Concluído, validado com 5 vídeos/telemetria e aprovado pelo `OpenCode QA` — aguardando aprovação do usuário** |
| **C.5** | Taskbar retrô + janela inicial leve (`Alfredo_CV.sys`) após aprovação de C.2 | **Próxima etapa (após aprovação de C.2)** |
| **D** | Reintegração interativa completa (`MLLabSection`, `CRTStationEmbed`, `LOGSCOPE`, Projetos, Produtos, Torre, PT/EN, `WorldOS`) | **Concluído e aprovado para continuidade (`ADR-0009`)** |
| **E** | Calibração parallax, benchmarks 12 cenários, promoção `/`, dados profissionais E.4, `32/32 Vitest`, auditoria estática `dist/`, pré-commit e plano de publicação | **RELEASE CANDIDATE — aguardando autorização explícita para commit/merge/push (`docs/world-rebuild/10-final-report.md`)** |

## 4. Arquivos modificados e criados na árvore local (`git status`)

- **Modificados (`M`)**: `src/App.tsx`, `src/pages/HomePage.tsx`, `vite.config.ts`.
- **Removidos de `public/` (`D`, arquivados em `docs/world-rebuild/source-originals/`)**: 7 arquivos `media_17967475*`.
- **Criados (`??`)**: `src/world/{types.ts, worldManifest.ts, useWorldParallax.ts, ambientOverlays.ts, WorldAmbientParticles.tsx, WorldDebugOverlay.tsx, WorldEngine.tsx, CRTStationEmbed.tsx}`, `src/world/regions/{skyIslands.ts, skyDescent.ts, surface.ts, roots.ts, undergroundCity.ts}`, `src/components/world/WorldPureCanvas.tsx`, `src/test/WorldEngine.test.tsx`, `docs/world-rebuild/*`, e os assets WebP em `public/assets/world/*`.

## 5. Pendências conhecidas e diagnósticos registrados

1. **Validação real de `/AutoriaGame/` no ambiente de produção GitHub Pages (PENDENTE)**:
   - Nos ambientes locais (`vite dev` e `vite preview`), `/AutoriaGame/` é servido por `localAutoriaGamePlugin()` em `vite.config.ts`. Permanece pendente comprovar o funcionamento da rota/jogo em build publicado no GitHub Pages.
2. **Teste intermitente `/projetos/pizza-saas` em jsdom (`App.test.tsx`)**:
   - Diagnosticado em `src/App.tsx`: `ProjectDetailPage` usa `React.lazy(() => import('./pages/ProjectDetailPage'))`. Sem contenção de CPU, o import a frio conclui em `366ms` (`PASS`, `< 1000ms` padrão de `findByRole`); sob contenção paralela de I/O no Vitest, a compilação sob demanda pode exceder `1000ms`. No Playwright, `/projetos/pizza-saas` carrega em `0` erros. As **7 demais falhas de `App.test.tsx`** são esperadas em `/` até a reintegração interativa (Checkpoints C/D).
3. **Handlers `onClick` nos marcos da cidade (`alfredo-tower`, `ml-lab`, `logscope`, `projetos`)**:
   - Estrutura hierárquica (`data-world-group` e `actionId`) já preparada; abertura de janelas/rotas reservada para os Checkpoints C/D.
4. **Efeito atmosférico / parallax estáticos**:
   - Modo estático (`Parallax OFF`) preservado em todo o `WorldEngine.tsx` aguardando aprovação do Checkpoint B antes do Checkpoint C.

## 6. Próxima ação exata recomendada

1. **Revisão e aprovação final do usuário** com base em `docs/world-rebuild/10-final-report.md` (sem alterações ou publicações automáticas).
2. **Somente após autorização explícita:** configurar eventuais `VITE_LINKEDIN_URL` / `VITE_CONTACT_EMAIL` / `VITE_RESUME_URL`, despertar `alfredo-ml-lab.streamlit.app` se necessário e executar `git commit` / `merge` / `push` para publicar no GitHub Pages.
