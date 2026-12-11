# 10 — Relatório Final de Produção: ALFREDO.OS (Checkpoint E.13 — Release Candidate)

> **Data:** `2026-12-10` · **Branch atual:** `feat/world-beneath-code` (`HEAD b838b1f`, alterações locais não publicadas)
> **Branch de produção (GitHub Pages):** `main` via `.github/workflows/deploy.yml`
> **Status:** **RELEASE CANDIDATE — APROVADO TECNICAMENTE PARA PUBLICAÇÃO** (`0` erros TypeScript, `Vite build OK` em `845 ms`, `32/32 Vitest PASS`, `dist/` estático validado nos 7 viewports).

---

## 1. Resumo Executivo (Apresentação do Portfólio)

**ALFREDO.OS — A World Beneath the Code** é um portfólio interativo em pixel art composto por **5 regiões verticais contínuas** (`105` nós declarativos em `src/world/`), **motor centralizado de parallax em `requestAnimationFrame`** (`useWorldParallax.ts`), **animações ambientais desacopladas** com pausa fora da viewport e suporte a `prefers-reduced-motion`, e uma **interface retrô independente** (`RetroTaskbar`, `RetroStartMenu`, `RetroOSWindow`) conectando as aplicações reais do portfólio (`TADSgraça Adventure` no monitor CRT, `ML LAB`, `LOGSCOPE`, `Projetos Técnicos`, `Produtos`, `Sobre & Trajetória`, `Contato & Redes`).

---

## 2. E.1 — Auditoria e Calibração do Parallax

Calibração aplicada em `src/world/useWorldParallax.ts` (`50-54`):
- **Camadas de conteúdo (não-backdrop):** `strength` ampliado para `0.14` (mobile) / `0.22` (desktop), `maxShift` de `42 px` (mobile) / `88 px` (desktop).
- **Camadas de fundo (`data-parallax-backdrop="true"`):** preservadas com teto `18 px` (mobile) / `32 px` (desktop), evitando exposição de bordas.
- **Evidências comparativas:** `e1_parallax_on_scroll.webm` e `e1_parallax_off_scroll.webm` (`1440×900`, mesma sequência de rolagem).

| Elemento (`node.id`) | Parallax configurado (`parallaxPct`) | Deslocamento efetivo máximo (`1440×900`) | Grupo físico (`parentId` / grupo) | Resultado visual |
|---|---:|---:|---|---|
| `cloud-bg-ruins` | `12%` | `0 → 88 px` | Independente | Profundidade distante perceptível sem costura |
| `hero-island` | `100%` | `0 px` | `hero-island-group` | Referência 1:1 fixa ao scroll |
| `ruins-island` | `55%` | `0 → 88 px` | `ruins-island-group` | Ilha + cachoeira acopladas, separação clara do hero |
| `distant-mountains` | `25%` | `-88 → 88 px` | `Sky Descent` | Camada distante contínua sem bolsões azuis |
| `green-hills` | `42%` | `-79.17 → 88 px` | `Sky Descent` | Profundidade intermediária acoplada às colinas |
| `dense-forest` | `68%` | `-43.68 → 63.36 px` | `Sky Descent` | Cobertura plena antes do `Surface CRT` |
| `natural-root-01` | `100%` | `0 px` | `The Roots` | Solo e raízes principais estáveis na transição |
| `distant-skyline` | `20%` | `-88 → 0 px` | `Underground City` | Skyline cyberpunk recuado na caverna |
| `alfredo-tower` | `75%` | `-49.5 → 0 px` | `tower-group` | Torre monumental descola do skyline com solidez |
| `underground-plant-01` | `115%` | `0 → 29.7 px` | `city-floor-left-group` | Primeiro plano conectado ao piso inferior |

---

## 3. E.2 — Otimização e Benchmarks Controlados (`1440×900`, 12 cenários)

Medições reais via Playwright (`scratch/e1_e2_e3_report.json`): **0 long tasks**, **0 CLS**, **`40.15 MB`** de heap e **0 re-renderizações da `WorldEngine`** (`renderDelta: 0`) em todos os 12 cenários:

| Cenário | FPS | Frame avg | Frame p95 | Long tasks | CLS | `renderDelta` |
|---|---:|---:|---:|---:|---:|---:|
| `01_no_windows` | `60.0` | `16.55 ms` | `16.7 ms` | `0` | `0` | `0` |
| `02_one_window_about` | `59.2` | `16.90 ms` | — | `0` | `0` | `0` |
| `03_two_windows` | `54.7` | `18.27 ms` | `33.3 ms` | `0` | `0` | `0` |
| `04_three_windows` | `46.2` | `21.64 ms` | `49.9 ms` | `0` | `0` | `0` |
| `05_minimized_windows` | `60.0` | `16.45 ms` | — | `0` | `0` | `0` |
| `06_mllab_no_iframe` | `58.7` | `17.05 ms` | — | `0` | `0` | `0` |
| `07_mllab_loading_streamlit` | `59.3` | `16.86 ms` | — | `0` | `0` | `0` |
| `08_mllab_minimized` | `58.7` | `17.03 ms` | — | `0` | `0` | `0` |
| `09_logscope_active` | `60.0` | `16.52 ms` | — | `0` | `0` | `0` |
| `10_crt_active` | `59.0` | `16.94 ms` | — | `0` | `0` | `0` |
| `11_parallax_off` | `60.0` | `16.59 ms` | — | `0` | `0` | `0` |
| `12_ambient_off` | `59.2` | `16.90 ms` | — | `0` | `0` | `0` |

---

## 4. E.3 — ML LAB (Re-verificação ao vivo em E.13)

Nova sondagem direta em Chromium (`https://alfredo-ml-lab.streamlit.app/`) confirmou `HTTP 200` com título `"Streamlit"` ainda em estado de hibernação na Streamlit Community Cloud (`"Zzzz — This app has gone to sleep due to inactivity. Would you like to wake it back up? Yes, get this app back up!"`).
- **Comportamento no ALFREDO.OS:** `MLLabSection.tsx` mantém lazy-mount, timer honesto de `9s` sem previsões simuladas e botão para abrir/despertar externamente.
- **Limitação documentada:** a execução ao vivo de `Iris KNN/MLP`, `California Housing` e `Ethereum Isolation Forest` permanece condicionada ao despertar manual do app Streamlit pelo proprietário da conta.

---

## 5. E.4 — Dados Profissionais Públicos Autorizados (E.13)

Configurados de forma centralizada em `src/config/site.ts` (`SITE_CONFIG.social`, com suporte a override via `VITE_LINKEDIN_URL` / `VITE_CONTACT_EMAIL` / `VITE_RESUME_URL`, mas já embutidos no build estático de produção sem depender de `.env` local):
- **Nome:** `Alfredo Santos`
- **GitHub:** `https://github.com/AlfredoBsantos`
- **LinkedIn:** `https://www.linkedin.com/in/alfredo-santos-08230121a` (removida a indicação `"Em breve"`, abertura em nova aba `target="_blank"` `rel="noopener noreferrer"`).
- **E-mail profissional:** `alfredohenrique199@gmail.com` (`mailto:alfredohenrique199@gmail.com` + botão **Copiar e-mail** com feedback PT-BR/EN em `ContactSection.tsx`).
- **Currículo:** infraestrutura `public/resume/` criada (`.gitkeep`) e `VITE_RESUME_URL` mantida vazia (`Currículo PDF (sob solicitação)` / `Resume PDF (on request)`) até disponibilização do PDF definitivo.
- **Pontos atualizados:** `src/config/site.ts`, `index.html` (JSON-LD `sameAs`), `RetroTaskbar.tsx` (Start Menu dinâmico), `WorldOSWelcomeContent.tsx` (Torre / janela inicial), `ContactSection.tsx`, `Footer.tsx`.

---

## 6. E.5, E.6 & E.7–E.10 — Validação Técnica Final (Pós-Alterações E.13)

- **`npx tsc --noEmit`:** **PASS** (`0` erros).
- **`npx vite build`:** **PASS** (`845 ms`).
- **`npx vitest run`:** **32/32 PASS** (`src/test/App.test.tsx` `10/10 PASS` incluindo testes de LinkedIn, GitHub, `mailto:`, copiar e-mail, currículo pendente e PT-BR/EN + `src/test/WorldEngine.test.tsx` `22/22 PASS`).
- **Servidor estático `dist/` (`scratch/verify_e_production.py`):**
  - `dist/` total: `42.99 MB` (`40.79 MB` em `public/assets/world/`, `658.4 KB` JS em chunks, `102.1 KB` CSS).
  - `/` renderiza `WorldEngine` (`105` nós + `RetroTaskbar`); `/?world=classic` e `/?world=v1` restauram `<WorldPureCanvas />`; `/non-existent-route-e9` recebe `404.html`.
  - **7 Viewports (`1920×1080`, `1440×900`, `1366×768`, `1024×768`, `768×1024`, `390×844`, `360×800`):** **`0 px` overflow** e **`0` imagens quebradas**.
  - Acessibilidade teclado (`startMenuKeyboardOpen`, `Escape` no menu e janela inicial, `prefers-reduced-motion`) OK; `0` segredos detectados.

---

## 7. Auditoria Pré-Commit (Classificação das Alterações Locais)

| Categoria | Caminhos | Incluir no commit de release? | Tamanho aproximado |
|---|---|---|---:|
| **Código de produção** | `index.html`, `vite.config.ts`, `src/App.tsx`, `src/index.css`, `src/config/site.ts`, `src/pages/HomePage.tsx`, `src/components/{ContactSection,Footer,MLLabSection}.tsx`, `src/components/world/WorldPureCanvas.tsx`, `src/world/**` | **Sim** | `~250 KB` |
| **Assets necessários (produção)** | `public/assets/world/{sky,sky-islands,sky-descent,surface,roots,underground-city,shared}/` (WebP otimizados) + remoção dos 7 `originals/media_*` + `public/resume/.gitkeep` | **Sim** | `40.79 MB` |
| **Testes** | `src/test/App.test.tsx`, `src/test/WorldEngine.test.tsx` | **Sim** | `~35 KB` |
| **Documentação técnica** | `docs/world-rebuild/*.md` (`00`..`10`) | **Sim** | `41.91 KB` |
| **Evidências artísticas locais** | `docs/world-rebuild/contact-sheets/` | **Opcional / Excluir do push leve** | `5.57 MB` |
| **Assets originais não usados** | `docs/world-rebuild/source-originals/` | **Não commitar** (manter apenas local) | `10.19 MB` |
| **Temporários / Vault / Caches** | `dist/`, `node_modules/`, `scratch/`, `C:\Users\alfre\DevAgents-Memory` | **Nunca commitar** (`dist/` e `node_modules/` já ignorados) | — |

- **Tamanho previsto do commit de produção (código + testes + assets WebP + docs `.md`):** **~41.1 MB** (em vez de `~57 MB` se `contact-sheets` e `source-originals` entrassem).

---

## 8. Plano de Publicação no GitHub Pages (NÃO EXECUTADO)

- **Workflow existente:** `.github/workflows/deploy.yml` dispara em `push` para `branches: ["main"]`, executa `npm ci`, `npm run lint`, `npm run test`, `npm run build` e publica `dist/` em `github-pages` via `actions/deploy-pages@v4`.
- **Estado atual:** branch `feat/world-beneath-code` (`HEAD b838b1f`, com alterações locais não commitadas); `main` e `origin/main` estão na base anterior.
- **Estratégia recomendada:**
  1. Commitar em `feat/world-beneath-code` apenas os arquivos de produção, assets WebP necessários, testes e documentação `.md` (excluindo `docs/world-rebuild/source-originals/` e `docs/world-rebuild/contact-sheets/`).
  2. Fazer merge (`--no-ff` ou fast-forward) para `main`.
  3. Executar `git push origin main` para acionar `.github/workflows/deploy.yml`.
- **Comandos exatos (executar SOMENTE após autorização explícita):**
  ```powershell
  cd "C:\Users\alfre\Alfredo'sSoftwere-legal\AlfredoBsantos.github.io"
  git add index.html vite.config.ts src/ public/assets/world/ public/resume/.gitkeep docs/world-rebuild/*.md
  git commit -m "feat(world): finalize ALFREDO.OS release candidate with retro OS, authorized contact links and static dist verification"
  git checkout main
  git merge feat/world-beneath-code
  git push origin main
  ```
- **Estratégia de Rollback:**
  - **Imediata via URL (sem redeploy):** `/?world=classic` ou `/?world=v1` restaura `<WorldPureCanvas />`.
  - **Via Git (caso necessário reverter `main`):** `git revert -m 1 HEAD && git push origin main` (ou reverter apenas `src/pages/HomePage.tsx`).
- **Validação após deploy (pós-push):**
  - Acompanhar execução do workflow `Build, Test and Deploy Alfredo’s Software Portfolio` no GitHub Actions.
  - Verificar `https://alfredobsantos.github.io/`, `https://alfredobsantos.github.io/?world=classic`, `https://alfredobsantos.github.io/AutoriaGame/`, `https://alfredobsantos.github.io/logscope`, `https://alfredobsantos.github.io/projetos/pizza-saas` e links LinkedIn / GitHub / `mailto:`.
