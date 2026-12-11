# 00 — Inventário Completo de Assets (`ALFREDO.OS`)

Auditoria realizada antes da reconstrução visual estática na branch isolada `feat/world-beneath-code`, combinando:
1. Os **35 arquivos** contidos em `C:\Users\alfre\Downloads\ALFREDO_OS_Assets_Completos.zip`;
2. Os **assets complementares previamente enviados** (ilha principal com avatar/mascotes, nuvens independentes, raízes naturais/tecnológicas originais e vaga-lumes), reprocessados sem cortes ou fragmentos residuais.

Folhas de contato visuais geradas em:
- `docs/world-rebuild/contact-sheets/01_Sky_Islands.png`
- `docs/world-rebuild/contact-sheets/02_Surface.png`
- `docs/world-rebuild/contact-sheets/03_The_Roots.png`
- `docs/world-rebuild/contact-sheets/04_Underground_City.png`
- `docs/world-rebuild/contact-sheets/05_Processed_Production_Sprites.png`

---

## Resumo Quantitativo

- **Total de arquivos no ZIP:** 35 PNGs (`~58.9 MB` originais)
- **Composições completas de referência:** 1 (`03_The_Roots/01_transition_reference.png`)
- **Backgrounds / planos panorâmicos base:** 11 (`01_sky`, `01_distant_mountains`, `02_green_hills`, `03_dense_forest`, `04_meadow`, `07_foreground_grass`, `02_geological_structure`, `03_deep_cave_background`, `01_cavern_background`, `02_distant_skyline`, `03_midground_buildings`)
- **Objetos independentes (isolados em PNG RGBA):** 11 (`02_ruins_island`, `03_sakura_island`, `04_forest_island`, `05_ancient_tree`, `06_crt_monitor`, `crt_nature`, `crt_vines`, `05_ml_lab`, `06_logscope`, `07_projetos`, `08_alfredo_tower_updated`, `alfredo_os_tower_original`)
- **Coleções de sprites (sprite sheets no ZIP):** 11 (`05_distant_islands_sheet`, `06_floating_rocks_sheet`, `08_wildflowers_sheet`, `09_foreground_foliage_sheet`, `04_crystals_sheet`, `05_foreground_rocks_sheet`, `04_waterfalls_sheet`, `09_platforms_bridges_sheet`, `10_biomechanical_roots_sheet`, `11_underground_vegetation_sheet`, `12_atmospheric_effects_sheet`)
- **Variantes alternativas no ZIP:** 3 (`crt_nature.png`, `crt_vines.png`, `alfredo_os_tower_original.png`)
- **Assets complementares externos ao ZIP aproveitados (re-extraídos sem fragmentos):** 15 (`hero-island`, `cloud-01..05`, `natural-root-01..03`, `hanging-vine-01`, `techno-root-01..03`, `firefly-yellow`, `firefly-green`, `firefly-glow-01`)
- **Total de assets de produção processados (`public/assets/world/...` WebP lossless):** **88 arquivos** (`53,300.3 KB → 39,677.9 KB` sem perda pixel-art)

---

## Tabela Integral dos 35 Arquivos do ZIP

| Arquivo (ZIP) | Região | Dimensões | Tamanho | Alpha Real | Objetos | Função & Camada | Status |
|---|---|---|---|---:|---:|---|---|
| `01_Sky_Islands/01_sky.png` | Sky Islands | 1672×941 | 1428.4 KB | Não (RGB) | 1 | Céu base limpo (`5%`) | Pronto (WebP q95: 139.3 KB) |
| `01_Sky_Islands/02_ruins_island.png` | Sky Islands | 1254×1254 | 2443.0 KB | Sim (42.4%) | 1 | Ilha ruínas + cachoeiras (`55%`) | Trim RGBA aplicado |
| `01_Sky_Islands/03_sakura_island.png` | Sky Islands | 1254×1254 | 1842.1 KB | Sim (46.5%) | 1 | Ilha cerejeira rosa (`70%`) | Trim RGBA aplicado |
| `01_Sky_Islands/04_forest_island.png` | Sky Islands | 1254×1254 | 1982.2 KB | Sim (38.6%) | 1 | Ilha pequena floresta (`70%`) | Trim RGBA aplicado |
| `01_Sky_Islands/05_distant_islands_sheet.png` | Sky Islands | 1672×941 | 876.1 KB | Sim (77.3%) | 3 | Sprite sheet: 3 ilhas distantes (`20–35%`) | Recortado em 3 WebPs |
| `01_Sky_Islands/06_floating_rocks_sheet.png` | Sky Islands | 1672×941 | 704.9 KB | Sim (81.6%) | 5 | Sprite sheet: 5 rochas com cristais (`35–120%`) | Recortado em 5 WebPs |
| `02_Surface/01_distant_mountains.png` | Sky Descent | 1914×822 | 1219.5 KB | Sim (56.3%) | 1 | Montanhas distantes (`20%`) | Pronto |
| `02_Surface/02_green_hills.png` | Sky Descent | 1913×822 | 1162.6 KB | Sim (65.0%) | 1 | Colinas verdes intermediárias (`40%`) | Pronto |
| `02_Surface/03_dense_forest.png` | Sky Descent | 1913×822 | 1823.6 KB | Sim (45.0%) | 1 | Floresta densa (`65%`) | Pronto |
| `02_Surface/04_meadow.png` | Surface CRT | 1913×822 | 2042.6 KB | Sim (29.1%) | 1 | Gramado base (`100%`) | Pronto |
| `02_Surface/05_ancient_tree.png` | Surface CRT | 1254×1254 | 2259.3 KB | Sim (43.3%) | 1 | Árvore antiga à direita (`100%`) | Trim RGBA aplicado |
| `02_Surface/06_crt_monitor.png` | Surface CRT | 1254×1254 | 1905.2 KB | Sim (17.9%) | 1 | Monitor CRT (tela opaca) | Arquivado (alternativa selecionada) |
| `02_Surface/alternatives/crt_nature.png` | Surface CRT | 1254×1254 | 1866.3 KB | Sim (22.5%) | 1 | Monitor CRT com cavidade transparente real (`100%`) | **Selecionado para produção** |
| `02_Surface/alternatives/crt_vines.png` | Surface CRT | 1254×1254 | 2019.2 KB | Sim (17.8%) | 1 | Monitor CRT com mancha semitransparente na tela | Descartado da produção |
| `02_Surface/07_foreground_grass.png` | Surface CRT | 1913×822 | 1254.0 KB | Sim (61.1%) | 1 | Grama alta de primeiro plano (`115–130%`) | Pronto |
| `02_Surface/08_wildflowers_sheet.png` | Surface CRT | 1672×941 | 1664.8 KB | Sim (51.3%) | 6 | Sprite sheet: 6 moitas de flores silvestres | Recortado em 6 WebPs |
| `02_Surface/09_foreground_foliage_sheet.png` | Surface CRT | 1672×941 | 1780.7 KB | Sim (47.5%) | 4 | Sprite sheet: galhos, vinhas e samambaias (`125%`) | Recortado em 4 WebPs |
| `03_The_Roots/01_transition_reference.png` | The Roots | 941×1672 | 3055.5 KB | Não (RGB) | 1 | Composição de referência (fora do bundle) | Arquivado em `docs/` |
| `03_The_Roots/02_geological_structure.png` | The Roots | 941×1672 | 2223.6 KB | Sim (20.5%) | 1 | Estrutura rochosa com fendas transparentes (`100%`) | Pronto |
| `03_The_Roots/03_deep_cave_background.png` | The Roots | 941×1672 | 1739.2 KB | Não (RGB) | 1 | Caverna profunda ao fundo (`15%`) | Pronto |
| `03_The_Roots/04_crystals_sheet.png` | The Roots | 1672×941 | 1200.0 KB | Sim (60.1%) | 6 | Sprite sheet: 6 grupos de cristais luminosos | Recortado em 6 WebPs |
| `03_The_Roots/05_foreground_rocks_sheet.png` | The Roots | 1672×941 | 1654.3 KB | Sim (45.2%) | 4 | Sprite sheet: 4 formações rochosas/plataformas | Recortado em 4 WebPs |
| `04_Underground_City/01_cavern_background.png` | Underground City | 1914×822 | 1871.1 KB | Não (RGB) | 1 | Background limpo da caverna cyberpunk (`5%`) | Pronto |
| `04_Underground_City/02_distant_skyline.png` | Underground City | 1916×821 | 895.0 KB | Sim (69.4%) | 1 | Skyline distante (`20%`) | Pronto |
| `04_Underground_City/03_midground_buildings.png` | Underground City | 1916×821 | 1446.6 KB | Sim (55.3%) | 1 | Edifícios intermediários (`45%`) | Pronto |
| `04_Underground_City/04_waterfalls_sheet.png` | Underground City | 1672×941 | 1880.7 KB | Sim (24.7%) | 4 | Sprite sheet: 4 cachoeiras neon (`55%`) | Recortado em 4 WebPs (glow preservado) |
| `04_Underground_City/05_ml_lab.png` | Underground City | 1254×1254 | 1642.9 KB | Sim (41.5%) | 1 | Edifício interativo `ML LAB` (`100%`) | Trim RGBA aplicado |
| `04_Underground_City/06_logscope.png` | Underground City | 1254×1254 | 1971.2 KB | Sim (28.4%) | 1 | Edifício interativo `LOGSCOPE` (`100%`) | Trim RGBA aplicado |
| `04_Underground_City/07_projetos.png` | Underground City | 1254×1254 | 2191.2 KB | Sim (24.6%) | 1 | Edifício interativo `PROJETOS` (`100%`) | Trim RGBA aplicado |
| `04_Underground_City/08_alfredo_tower_updated.png` | Underground City | 941×1672 | 1788.5 KB | Sim (40.0%) | 1 | Torre com erro de grafia `ALFREDO'S SOFTWERE` | Descartado / arquivado |
| `04_Underground_City/alternatives/alfredo_os_tower_original.png` | Underground City | 941×1672 | 1835.9 KB | Sim (40.4%) | 1 | Torre central `ALFREDO.OS` grafia correta (`75%`) | **Selecionado para produção** |
| `04_Underground_City/09_platforms_bridges_sheet.png` | Underground City | 1672×941 | 1432.9 KB | Sim (52.0%) | 4 | Sprite sheet: 4 passarelas/plataformas | Recortado em 4 WebPs |
| `04_Underground_City/10_biomechanical_roots_sheet.png` | Underground City | 1672×941 | 1855.7 KB | Sim (55.5%) | 4 | Sprite sheet: 4 raízes biomecânicas/cabos | Recortado em 4 WebPs |
| `04_Underground_City/11_underground_vegetation_sheet.png` | Underground City | 1672×941 | 2146.1 KB | Sim (44.2%) | 6 | Sprite sheet: cerejeira, samambaias e vinhas | Recortado em 6 WebPs |
| `04_Underground_City/12_atmospheric_effects_sheet.png` | Underground City | 1672×941 | 1554.3 KB | Sim (35.4%) | 6 grupos | Névoa ciano/roxa/azul, faíscas e pétalas | Recortado em 6 WebPs (halo intacto) |
