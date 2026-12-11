# 03 — Arquitetura Centralizada do Mundo (`ALFREDO.OS`)

## 1. Princípio Estrutural
Em vez de cinco seções de landing page separadas por blocos sólidos ou coordenadas mágicas espalhadas em JSX, o universo **ALFREDO.OS — A World Beneath the Code** passa a operar sobre uma arquitetura modular e declarativa centrada em um **Manifesto de Cenas e Ativos** (`src/world/worldManifest.ts`).

### Camadas de Código (`src/world/`)
- `src/world/types.ts`: Tipos estritos para regiões (`sky-islands`, `sky-descent`, `surface`, `roots`, `underground-city`), grupos hierárquicos (`parentId`), ancoragem (`anchorX`, `anchorY`), profundidade (`zIndex`, `parallaxPct`), interação (`interactive`, `actionId`) e estado de depuração (`WorldDebugState`).
- `src/world/worldManifest.ts`: Registro único com coordenadas percentuais, dimensões naturais verificadas, grupos pai/filho, velocidades semânticas (`100` = base da cena; `< 100` distante; `> 100` primeiro plano) e pontos de interação integrados aos objetos físicos.
- `src/world/WorldEngine.tsx`: Motor unificado com espinha cromática contínua, suporte completo ao modo estático (Checkpoint B) e ao futuro motor de parallax centralizado (Checkpoint C), além do inspetor visual ativável apenas por `?worldDebug=1`.
- `src/world/WorldDebugOverlay.tsx`: Painel opcional de depuração visual (`?worldDebug=1`), desativado por padrão em produção, exibindo bounding boxes, IDs, `zIndex`, `parallaxPct`, `parentId`, grupos por tipo e comparação estática instantânea.

---

## 2. Hierarquia de Transformações Pai → Filho

Objetos conectados fisicamente pertencem ao mesmo grupo hierárquico para nunca deslizarem entre si durante a rolagem ou responsividade:

1. **CRT Game Station Group (`crt-station-group`)**:
   - Pai: contêiner proporcional `aspect-[1246/1233]` posicionado sobre o gramado base (`meadow.webp`).
   - Filho 1 (`z-10`): tela real do jogo **TADSgraça Adventure** (`500×350`, `10:7`) encaixada nas coordenadas exatas da abertura da tela.
   - Filho 2 (`z-20`, `pointer-events-none`): moldura `crt-monitor.webp` (`alternatives/crt_nature.png`) com cavidade transparente e vinhas ao redor do bezel, sobrepondo organicamente a borda do vidro.
   - Filho 3: flores silvestres (`wildflower-04`, `wildflower-05`) e gramado frontal (`foreground-grass.webp`) ancorados na base do pedestal.
2. **Hero Island Group (`hero-island-group`)**:
   - Agrupa `hero-island.webp` (avatar, notebook, caneca, livro, árvore, lanterna e mascotes Claude/Codex/Antigravity) sem duplicar elementos no céu base.
3. **Underground City Building & Platform Groups**:
   - **`tower-group`**: `alfredo-tower.webp` (`ALFREDO.OS`) + base tecnológica + hitbox interativo para abrir Perfil / Trajetória.
   - **`ml-lab-group`**: `ml-lab.webp` + plataforma `platform-01.webp` + vegetação bioluminescente + hotspot interativo.
   - **`logscope-group`**: `logscope.webp` + plataforma `platform-02.webp` + hotspot interativo.
   - **`projetos-group`**: `projetos.webp` + plataforma `platform-04.webp` + flores roxas + hotspot interativo.
   - **`waterfalls`**: cachoeiras `waterfall-01..04.webp` originando fisicamente atrás das rochas e penhascos da caverna (nunca iniciando no ar).

---

## 3. Estratégia de Continuidade Espacial Entre as 5 Regiões

| Transição | Problema Resolvido | Mecanismo Arquitetural |
|---|---|---|
| **Sky Islands → Sky Descent** | Fundo azul `sky-base.webp` tem borda inferior azul-clara retangular | `sky-base` transita suavemente em azul claro atrás de um mar de nuvens (`cloud-01`, `cloud-03`, `cloud-04`), enquanto os picos sem transparência superior de `distant-mountains.webp` sobem sobre esse céu por sobreposição negativa, seguidos por `green-hills.webp` e `dense-forest.webp`. |
| **Sky Descent → Surface CRT** | Floresta densa precisa desaguar naturalmente no gramado onde repousam o monitor CRT e a árvore antiga | `meadow.webp` sobrepõe a base de `dense-forest.webp` em um único contêiner panorâmico compartilhado (`SkyDescent + Surface`), eliminando qualquer emenda horizontal. |
| **Surface CRT → The Roots** | O gramado de `21:9` (`meadow` + `foreground-grass`) precisa revelar o subsolo terroso de `geological-structure.webp` (`941×1672`) sem duplicar o CRT e sem faixas pretas laterais | O topo terroso de `geological-structure.webp` é encaixado imediatamente sob `foreground-grass.webp` com cor ambiente contínua `#1B140E`; em viewports panorâmicos (`md+`), `deep-cave-background.webp` (`cover`) e paredões `rock-ledge-01..04` fecham organicamente as laterais da caverna sem distorcer a estrutura central. |
| **The Roots → Underground City** | A arcada roxa inferior da caverna das raízes precisa abrir diretamente sobre o teto e as profundezas da metrópole subterrânea | O arco roxo inferior de `geological-structure.webp` (vazado com transparência real) sobrepõe o teto estalactítico de `cavern-background.webp`, acompanhado por raízes biomecânicas (`bio-root-01..04`) e trepadeiras roxas pendentes do teto da cidade. |
