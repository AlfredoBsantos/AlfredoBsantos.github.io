# PUBLIC_CONTENT_MANIFEST — Alfredo’s Software

Este documento registra todos os recursos visuais e demonstrativos publicados no site institucional e portfólio técnico **Alfredo’s Software** (`AlfredoBsantos/AlfredoBsantos.github.io`), bem como a revisão de privacidade e licenças dos recursos integrados.

## 1. Ativos Publicados no Repositório Principal (`AlfredoBsantos.github.io`)

| Arquivo / Recurso | Projeto de Origem | Contém Dados Fictícios? | Revisado? | Licença / Autoria | Observações de Privacidade |
| --- | --- | --- | --- | --- | --- |
| `public/favicon.svg` | Alfredo’s Software | N/A (ícone vetorial autoral) | Sim | Autoral (Alfredo’s Software) | Nenhum dado pessoal ou confidencial. |
| `public/og-image.png` | Alfredo’s Software | N/A (banner institucional 1200×630) | Sim | Gerado especificamente para a marca | Contém apenas nome da marca, stack geral e URL pública. |
| Mockups interativos (`ProductsSection.tsx`) | Pizza SaaS, AlfredoRH, Dark Bots, DarkAgentBot | Sim (100% fictícios: `pizzaria-exemplo-demo`, `#DEMO-104`, `M. Silva (Demo)`) | Sim | Autoral (React/Tailwind) | Nenhum código privado, telefone real, pedido real, cliente real ou endpoint interno exposto. |
| `LogScope — Log Analysis Lab` (`LogScopeLab.tsx`) | Projeto público independente | Sim (100% logs sintéticos) | Sim | Autoral (TypeScript/React) | Desenvolvido do zero; sem qualquer vínculo com código, telas, logs ou dados internos de terceiros. |
| `public/ml-lab/{data-greenhouse,california-dream,blockchain-night}-preview.png` | `alfredo-ml-lab` | Sim / Dados públicos históricos | Sim | Capturas autorais da aplicação Streamlit local | Nenhuma credencial, carteira ou dado privado; imagens externas sem licença do Iris foram removidas. |

## 2. Recursos Integrados via Repositório Externo (`AutoriaGame` — TADSgraça Adventure)

O jogo permanece desacoplado no repositório público `AlfredoBsantos/AutoriaGame` (incorporado por `<iframe>` com lazy loading e créditos completos de Leandro Moura, Allefe Felipe, Alfredo Santos e Lucas Emanoel).

| Arquivo / Recurso | Projeto de Origem | Contém Dados Fictícios? | Revisado? | Licença / Autoria | Observações |
| --- | --- | --- | --- | --- | --- |
| `musicas/musica1.mp3` *(REMOVIDO)* | AutoriaGame | N/A | Sim | **Licença não confirmada** (cabeçalho DASH/Lavf59) | **Removido** na branch `feat/portfolio-integration` e substituído por trilha chiptune 8-bit procedural via Web Audio API (100% autoral). |
| `img/Overworld.png`, `character.png`, `objects.png`, `Heart.png`, `log.png`, `NPC_test.png`, `Inner.png`, `cave.png`, `font.png` | AutoriaGame | N/A | Sim | Compatível com pacote OpenGameArt *Zelda-like tilesets and sprites* (ArMM1998, CC0) | Uso público compatível com CC0; manter atribuição amigável no README. |
| `img/TADSgraca.png`, `img/v.png`, `img/gameover.png`, `img/explosion.png`, `img/fundo.jpeg` | AutoriaGame | N/A | Sim | **Licença pendente de confirmação formal pelo grupo** | Mantidos como arte do projeto acadêmico original; recomendação de revisão pela equipe caso o projeto passe a ter fins comerciais. |

## 3. Política de Privacidade e Conformidade de Portfólio

- Nenhuma credencial, token, chave de API, variável `.env` ou endpoint administrativo foi publicado.
- Nenhum código-fonte de repositórios privados (`IApizzaria`, `pizzabot-nlu`, `DevAgents`, `mLog-AI-Analyzer`, etc.) foi copiado para o portfólio público.
- Os links legais do `DarkAgentBot` continuam apontando exclusivamente para o repositório estável `https://alfredobsantos.github.io/darkagentbot-legal/` sem alterações destrutivas.
