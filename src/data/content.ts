import type { Locale } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../config/site';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ProductItem {
  id: 'pizza-saas' | 'alfredo-rh' | 'dark-bots' | 'dark-agent-bot';
  name: string;
  parentLabel?: LocalizedText;
  status: LocalizedText;
  statusTone: 'sky' | 'violet' | 'emerald';
  tagline: LocalizedText;
  description: LocalizedText;
  stack: string[];
  features: { pt: string[]; en: string[] };
  links?: Array<{
    label: LocalizedText;
    href: string;
    external?: boolean;
    variant?: 'primary' | 'outline';
  }>;
}

export interface ProjectCaseStudy {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
  status: LocalizedText;
  year: string;
  stack: string[];
  summary: LocalizedText;
  problem: LocalizedText;
  context: LocalizedText;
  solution: LocalizedText;
  contribution: LocalizedText;
  challenges: { pt: string[]; en: string[] };
  architectureDecisions: { pt: string[]; en: string[] };
  learnings: { pt: string[]; en: string[] };
  links: Array<{
    label: LocalizedText;
    href: string;
    external?: boolean;
  }>;
  highlights: { pt: string[]; en: string[] };
}

export const NAV_ITEMS = [
  { href: '/#inicio', label: { pt: 'Início', en: 'Home' } },
  { href: '/#produtos', label: { pt: 'Produtos', en: 'Products' } },
  { href: '/#projetos', label: { pt: 'Projetos', en: 'Projects' } },
  { href: '/#ml-lab', label: { pt: 'ML Lab', en: 'ML Lab' } },
  { href: '/#jogo', label: { pt: 'Jogue', en: 'Play' } },
  { href: '/#trajetoria', label: { pt: 'Trajetória', en: 'Experience' } },
  { href: '/#sobre', label: { pt: 'Sobre', en: 'About' } },
  { href: '/#contato', label: { pt: 'Contato', en: 'Contact' } },
];

export const HERO_CONTENT = {
  eyebrow: {
    pt: 'ALFREDO’S SOFTWARE // ENGENHARIA & AUTOMAÇÃO',
    en: 'ALFREDO’S SOFTWARE // ENGINEERING & AUTOMATION',
  },
  title: {
    pt: 'Software e automação para operações reais.',
    en: 'Software and automation built for real operations.',
  },
  subtitle: {
    pt: 'A Alfredo’s Software desenvolve plataformas SaaS, agentes inteligentes e ferramentas de automação para atendimento, gestão e análise de dados.',
    en: 'Alfredo’s Software builds SaaS platforms, intelligent agents, and automation tools for customer service, operations management, and data analysis.',
  },
  professionalNote: {
    pt: 'Produtos e projetos desenvolvidos por Alfredo Santos, desenvolvedor de software com experiência em Java, SQL, manutenção de sistemas, APIs, bancos de dados e automação.',
    en: 'Products and technical projects engineered by Alfredo Santos, a software developer experienced with Java, SQL, system maintenance, APIs, relational databases, and automation.',
  },
  ctas: {
    products: { pt: 'Conhecer os produtos', en: 'Explore products' },
    projects: { pt: 'Ver projetos técnicos', en: 'View technical projects' },
    play: { pt: 'Jogar TADSgraça Adventure', en: 'Play TADSgraça Adventure' },
    github: { pt: 'GitHub', en: 'GitHub' },
  },
};

export interface EcosystemNode {
  id: string;
  label: string;
  branch: string;
  role: LocalizedText;
  summary: LocalizedText;
  tech: string[];
  targetHref: string;
  accent: 'sky' | 'violet' | 'emerald' | 'lime';
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'pizza-saas',
    label: 'Pizza SaaS',
    branch: 'SaaS Multi-Tenant',
    role: { pt: 'Plataforma Principal', en: 'Flagship Platform' },
    summary: {
      pt: 'Atendimento, pedidos, estoque, entregas, relatórios e automação pelo WhatsApp em arquitetura multiempresa.',
      en: 'Order management, inventory, delivery tracking, analytics, and WhatsApp automation in a multi-tenant architecture.',
    },
    tech: ['FastAPI', 'Angular', 'PostgreSQL', 'Docker'],
    targetHref: '/#produtos',
    accent: 'sky',
  },
  {
    id: 'alfredo-rh',
    label: 'AlfredoRH',
    branch: 'Pizza SaaS ↳ Módulo',
    role: { pt: 'Módulo Integrado de Equipe', en: 'Integrated Workforce Module' },
    summary: {
      pt: 'Gestão de funcionários, cargos, permissões, jornadas, escalas e registros operacionais dentro do ecossistema Pizza SaaS.',
      en: 'Staff management, roles, permissions, shifts, schedules, and operational logs integrated into the Pizza SaaS ecosystem.',
    },
    tech: ['RBAC', 'FastAPI', 'PostgreSQL', 'Angular'],
    targetHref: '/#produtos',
    accent: 'sky',
  },
  {
    id: 'dark-bots',
    label: 'Dark Bots',
    branch: 'Agentes & Automação',
    role: { pt: 'Frente de Agentes de IA', en: 'AI Agents Suite' },
    summary: {
      pt: 'Agentes com ferramentas, orquestração com n8n, copilotos empresariais e integrações com modelos locais e APIs.',
      en: 'Tool-using agents, n8n workflow orchestration, business copilots, and integrations with local models and APIs.',
    },
    tech: ['Python', 'n8n', 'LLMs', 'REST APIs'],
    targetHref: '/#produtos',
    accent: 'violet',
  },
  {
    id: 'dark-agent-bot',
    label: 'DarkAgentBot',
    branch: 'Dark Bots ↳ Produto',
    role: { pt: 'Publicação Autorizada (OAuth)', en: 'Authorized Publishing (OAuth)' },
    summary: {
      pt: 'Organização, agendamento e publicação de vídeos verticais em contas autorizadas via OAuth 2.0 e APIs oficiais.',
      en: 'Organization, scheduling, and publishing of vertical videos to creator-authorized accounts via official OAuth 2.0 APIs.',
    },
    tech: ['OAuth 2.0', 'Official APIs', 'Scheduling', 'Python'],
    targetHref: '/#produtos',
    accent: 'violet',
  },
  {
    id: 'logscope',
    label: 'LogScope Lab',
    branch: 'Projetos Técnicos',
    role: { pt: 'Análise de Logs & Incidentes', en: 'Log & Incident Analysis' },
    summary: {
      pt: 'Laboratório interativo independente para inspeção de logs fictícios, agrupamento de exceções e diagnóstico de falhas.',
      en: 'Independent interactive lab for inspecting synthetic logs, grouping exceptions, and diagnosing operational failures.',
    },
    tech: ['TypeScript', 'React', 'Log Parsing', 'Diagnostics'],
    targetHref: '/logscope',
    accent: 'emerald',
  },
  {
    id: 'tadsgraca',
    label: 'TADSgraça Adventure',
    branch: 'Laboratório Criativo',
    role: { pt: 'Projeto Acadêmico em Equipe (2024)', en: 'Academic Team Project (2024)' },
    summary: {
      pt: 'Jogo 2D em HTML5 Canvas com mapas Tiled, colisões, NPCs, diálogos e combate desenvolvido em equipe na UFRN.',
      en: '2D HTML5 Canvas game featuring Tiled maps, collisions, NPCs, dialogues, and combat built as a team project at UFRN.',
    },
    tech: ['HTML5 Canvas', 'JavaScript', 'Tiled', 'Web Audio'],
    targetHref: '/#jogo',
    accent: 'lime',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pizza-saas',
    name: 'Pizza SaaS',
    parentLabel: { pt: 'Ecossistema Alfredo’s Software', en: 'Alfredo’s Software Ecosystem' },
    status: { pt: 'Em desenvolvimento · Validação', en: 'In Development · Validation' },
    statusTone: 'sky',
    tagline: {
      pt: 'Plataforma multiempresa para atendimento e gestão completa de pizzarias.',
      en: 'Multi-tenant platform for end-to-end pizzeria service and operations.',
    },
    description: {
      pt: 'Plataforma multiempresa para atendimento e gestão de pizzarias, reunindo pedidos, produtos, estoque, clientes, equipe, entregadores, monitoramento e automação pelo WhatsApp.',
      en: 'A multi-tenant platform designed for pizzeria customer service and operations, unifying orders, catalog, inventory, customers, staff, couriers, monitoring, and WhatsApp automation.',
    },
    stack: ['FastAPI', 'Angular', 'PostgreSQL', 'Docker', 'WhatsApp API', 'IA / LLMs', 'Observabilidade'],
    features: {
      pt: [
        'Atendimento e automação de pedidos via WhatsApp',
        'Gestão de produtos, sabores, bordas e ingredientes',
        'Controle de estoque e alertas de reposição',
        'Cadastro de clientes, usuários e permissões (RBAC)',
        'Gestão de entregadores e status de despacho',
        'Monitoramento operacional, relatórios e copiloto empresarial',
        'Arquitetura multi-tenant com isolamento por empresa',
      ],
      en: [
        'Customer service and automated order capture via WhatsApp',
        'Catalog management for items, toppings, and ingredients',
        'Inventory tracking and low-stock operational alerts',
        'Customer CRM, staff accounts, and role-based permissions',
        'Courier dispatch and delivery status monitoring',
        'Operational dashboards, reports, and business copilot',
        'Multi-tenant architecture with strict tenant isolation',
      ],
    },
    links: [
      {
        label: { pt: 'Ver estudo de caso', en: 'Read case study' },
        href: '/projetos/pizza-saas',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'alfredo-rh',
    name: 'AlfredoRH',
    parentLabel: {
      pt: 'Módulo integrado ao ecossistema Pizza SaaS',
      en: 'Integrated module inside the Pizza SaaS ecosystem',
    },
    status: { pt: 'Módulo em desenvolvimento', en: 'Module in Development' },
    statusTone: 'emerald',
    tagline: {
      pt: 'Gestão de pessoas integrada ao ecossistema Alfredo’s Software.',
      en: 'People and shift management integrated into the Alfredo’s Software ecosystem.',
    },
    description: {
      pt: 'Módulo de gestão de equipe embutido na operação do Pizza SaaS para organizar funcionários, cargos, permissões, jornadas, escalas e acompanhamento diário sem depender de planilhas soltas.',
      en: 'An integrated workforce management module inside Pizza SaaS built to organize staff profiles, roles, permissions, shifts, schedules, and operational attendance without disconnected spreadsheets.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'Angular', 'RBAC', 'Auditoria'],
    features: {
      pt: [
        'Cadastro de funcionários e vínculo por unidade',
        'Definição de cargos e matriz de permissões',
        'Controle de jornadas e escalas de turnos',
        'Registros operacionais e histórico de equipe',
        'Acompanhamento de disponibilidade por turno',
      ],
      en: [
        'Staff directory mapped to multi-unit operations',
        'Role definitions and granular permission matrix',
        'Shift scheduling and work-hour organization',
        'Operational records and team audit logs',
        'Shift coverage and daily team visibility',
      ],
    },
    links: [
      {
        label: { pt: 'Ver arquitetura no Pizza SaaS', en: 'See Pizza SaaS architecture' },
        href: '/projetos/pizza-saas',
        variant: 'outline',
      },
    ],
  },
  {
    id: 'dark-bots',
    name: 'Dark Bots',
    parentLabel: { pt: 'Frente de Automação & IA', en: 'Automation & AI Suite' },
    status: { pt: 'Em evolução ativa', en: 'Active Development' },
    statusTone: 'violet',
    tagline: {
      pt: 'Agentes inteligentes e automação de processos para operações conectadas.',
      en: 'Intelligent agents and workflow automation for connected operations.',
    },
    description: {
      pt: 'Soluções de agentes inteligentes e automação de processos para atendimento, publicação, operações e integração entre sistemas, combinando LLMs, ferramentas determinísticas e monitoramento de respostas.',
      en: 'Intelligent agent and process automation solutions for customer service, content publishing, internal operations, and cross-system integration combining LLMs, deterministic tools, and response monitoring.',
    },
    stack: ['Python', 'n8n', 'REST APIs', 'Tool Calling', 'Modelos Locais & Cloud', 'Observabilidade'],
    features: {
      pt: [
        'Agentes com chamada estruturada de ferramentas (tool calling)',
        'Atendimento automatizado com validação de regras de negócio',
        'Orquestração de fluxos e webhooks com n8n',
        'Publicação em canais autorizados via integrações oficiais',
        'Copilotos empresariais e monitoramento de respostas',
        'Suporte híbrido a modelos locais e APIs de IA',
      ],
      en: [
        'Structured tool-calling agents for deterministic actions',
        'Automated customer service guarded by business rules',
        'Workflow and webhook orchestration with n8n',
        'Authorized channel publishing through official APIs',
        'Business copilots with response quality monitoring',
        'Hybrid support for local models and cloud AI services',
      ],
    },
    links: [
      {
        label: { pt: 'Ver estudo de caso', en: 'Read case study' },
        href: '/projetos/ai-content-automation',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'dark-agent-bot',
    name: 'DarkAgentBot',
    parentLabel: { pt: 'Produto do ecossistema Dark Bots', en: 'Product inside Dark Bots' },
    status: { pt: 'Documentação legal ativa', en: 'Active Legal Docs' },
    statusTone: 'violet',
    tagline: {
      pt: 'Organização, agendamento e publicação de vídeos verticais via OAuth oficial.',
      en: 'Organization, scheduling, and publishing of vertical videos via official OAuth.',
    },
    description: {
      pt: 'Ferramenta pertencente ao ecossistema Dark Bots voltada à organização, agendamento e publicação de vídeos verticais em contas autorizadas pelo próprio criador, utilizando OAuth 2.0 e APIs oficiais das plataformas.',
      en: 'A Dark Bots ecosystem tool built for organizing, scheduling, and publishing vertical short-form videos to accounts explicitly authorized by the creator using OAuth 2.0 and official platform APIs.',
    },
    stack: ['OAuth 2.0', 'Official Platform APIs', 'Python', 'Scheduling Queue', 'Compliance'],
    features: {
      pt: [
        'Conexão explícita de contas via OAuth 2.0 com escopos granulares',
        'Agendamento e organização de vídeos verticais e legendas',
        'Suporte a revisão em rascunho/inbox antes da publicação',
        'Documentação pública de Termos de Serviço e Política de Privacidade',
      ],
      en: [
        'Explicit OAuth 2.0 account connection with granular permissions',
        'Vertical video queue scheduling and caption management',
        'Draft/inbox review workflow before publishing',
        'Public Terms of Service and Privacy Policy documentation',
      ],
    },
    links: [
      {
        label: { pt: 'Conhecer o projeto', en: 'Project overview' },
        href: SITE_CONFIG.legal.darkAgentBotHome,
        external: true,
        variant: 'primary',
      },
      {
        label: { pt: 'Termos de Serviço', en: 'Terms of Service' },
        href: SITE_CONFIG.legal.darkAgentBotTerms,
        external: true,
        variant: 'outline',
      },
      {
        label: { pt: 'Política de Privacidade', en: 'Privacy Policy' },
        href: SITE_CONFIG.legal.darkAgentBotPrivacy,
        external: true,
        variant: 'outline',
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'pizza-saas',
    title: {
      pt: 'Alfredo’s Software — Pizza SaaS & AlfredoRH',
      en: 'Alfredo’s Software — Pizza SaaS & AlfredoRH',
    },
    subtitle: {
      pt: 'Plataforma multi-tenant de atendimento, gestão operacional e módulo integrado de equipe.',
      en: 'Multi-tenant customer service, operations platform, and integrated workforce module.',
    },
    category: { pt: 'SaaS Full-Stack & IA', en: 'Full-Stack SaaS & AI' },
    status: { pt: 'Em desenvolvimento / Validação', en: 'In Development / Validation' },
    year: '2025 – 2026',
    stack: ['Python', 'FastAPI', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker', 'WhatsApp API'],
    summary: {
      pt: 'Arquitetura multiempresa para operações de delivery, unindo atendimento automatizado via WhatsApp, controle de pedidos, ingredientes, estoque, entregadores e o módulo AlfredoRH.',
      en: 'Multi-tenant architecture for delivery operations combining automated WhatsApp ordering, inventory, ingredients, couriers, and the integrated AlfredoRH module.',
    },
    problem: {
      pt: 'Pequenas e médias pizzarias sofrem com atendimento fragmentado no WhatsApp, erros manuais na montagem de pedidos meio a meio, falta de controle de estoque e dificuldade para organizar escalas de equipe em horários de pico.',
      en: 'Small and mid-sized pizzerias struggle with fragmented WhatsApp ordering, manual errors on custom half-and-half orders, disconnected inventory, and chaotic shift coordination during peak hours.',
    },
    context: {
      pt: 'Idealizado como o produto principal da Alfredo’s Software para validar uma solução completa que una engenharia de backend confiável, interface administrativa clara e automação conversacional com guardrails determinísticos.',
      en: 'Conceived as Alfredo’s Software’s flagship product to validate an end-to-end solution combining reliable backend engineering, a clear operations UI, and conversational automation guarded by deterministic rules.',
    },
    solution: {
      pt: 'API modular em FastAPI com PostgreSQL multi-tenant, painel web em Angular, conteinerização com Docker, fluxo transacional de carrinho/pedidos, camada de testes automatizados e módulo integrado AlfredoRH para escalas e permissões.',
      en: 'A modular FastAPI backend with multi-tenant PostgreSQL, an Angular operations dashboard, Docker containerization, transactional cart/order flows, automated test suites, and the integrated AlfredoRH module for roles and shifts.',
    },
    contribution: {
      pt: 'Concepção da arquitetura, modelagem relacional no PostgreSQL, desenvolvimento de endpoints REST em FastAPI, interface administrativa em Angular, integração com mensageria e desenho da suíte de testes de invariantes de negócio.',
      en: 'Architecture design, PostgreSQL relational modeling, FastAPI REST API development, Angular admin UI, messaging integration, and business-invariant test design.',
    },
    challenges: {
      pt: [
        'Garantir consistência transacional em pedidos compostos (sabores fracionados, adicionais, bordas e estoque).',
        'Evitar alucinações no atendimento automatizado aplicando validação determinística de catálogo e preços no backend.',
        'Manter isolamento rigoroso de dados entre diferentes tenants no banco relacional.',
      ],
      en: [
        'Ensuring transactional consistency for composite orders (split flavors, add-ons, crusts, and inventory).',
        'Preventing conversational hallucinations by enforcing deterministic catalog and pricing validation in the backend.',
        'Maintaining strict tenant data isolation across relational tables.',
      ],
    },
    architectureDecisions: {
      pt: [
        'FastAPI + Pydantic para contratos tipados e documentação OpenAPI automática.',
        'PostgreSQL como fonte única de verdade com chaves compostas e controle de permissões por tenant.',
        'Separação clara entre motor conversacional e serviços de domínio de pedido/estoque.',
      ],
      en: [
        'FastAPI + Pydantic for strictly typed contracts and automatic OpenAPI docs.',
        'PostgreSQL as the single source of truth with tenant-scoped access control.',
        'Strict separation between conversational orchestration and core order/inventory domain services.',
      ],
    },
    learnings: {
      pt: [
        'Automação com IA em operações reais só é confiável quando a regra de negócio vive em código determinístico e testado.',
        'Modelar permissões e módulos (como AlfredoRH) desde cedo evita retrabalho estrutural.',
      ],
      en: [
        'AI automation in real operations is only reliable when business rules live in deterministic, tested code.',
        'Designing RBAC and modular boundaries (such as AlfredoRH) early avoids costly structural rewrites.',
      ],
    },
    highlights: {
      pt: ['Arquitetura multi-tenant', 'Validação determinística de pedidos', 'Módulo integrado AlfredoRH'],
      en: ['Multi-tenant architecture', 'Deterministic order validation', 'Integrated AlfredoRH module'],
    },
    links: [
      { label: { pt: 'Ver na vitrine de produtos', en: 'View in product showcase' }, href: '/#produtos' },
    ],
  },
  {
    slug: 'logscope',
    title: {
      pt: 'LogScope — Log Analysis Lab',
      en: 'LogScope — Log Analysis Lab',
    },
    subtitle: {
      pt: 'Ferramenta interativa para investigação de incidentes, agrupamento de exceções e análise de logs fictícios.',
      en: 'Interactive tool for incident investigation, exception grouping, and synthetic log analysis.',
    },
    category: { pt: 'Ferramentas & Diagnóstico', en: 'DevTools & Diagnostics' },
    status: { pt: 'Demo interativa disponível', en: 'Interactive Demo Live' },
    year: '2026',
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Log Parsing', 'Pattern Detection'],
    summary: {
      pt: 'Projeto independente criado para demonstrar conhecimentos em investigação de incidentes, análise de logs e desenvolvimento de ferramentas de apoio à manutenção de sistemas.',
      en: 'An independent project created to demonstrate skills in incident investigation, log exploration, and building developer tools that support system maintenance.',
    },
    problem: {
      pt: 'Durante a investigação de defeitos em produção ou homologação, ler milhares de linhas brutas de log manualmente atrasa o diagnóstico de causas raiz, timeouts em cascata e exceções repetidas.',
      en: 'During incident investigation, manually scanning thousands of raw log lines slows down root-cause analysis of cascading timeouts, database lock errors, and repeated exceptions.',
    },
    context: {
      pt: 'Desenvolvido 100% do zero como projeto público e independente utilizando exclusivamente logs sintéticos/fictícios gerados para fins demonstrativos.',
      en: 'Built 100% from scratch as a public, independent project using exclusively synthetic/fictional logs generated for demonstration purposes.',
    },
    solution: {
      pt: 'Analisador client-side com upload de arquivos de log fictícios, datasets de exemplo prontos, filtros combinados (nível, serviço, janela de tempo e texto), agrupamento automático de exceções, gráfico por intervalo, resumo técnico e exportação de relatório.',
      en: 'A client-side analyzer featuring synthetic log upload, built-in sample datasets, combined filters (level, service, time window, and full-text search), automatic exception grouping, time-bucket chart, technical summary, and report export.',
    },
    contribution: {
      pt: 'Design completo da experiência de investigação, parser estruturado para múltiplos formatos de log, heurísticas de detecção de padrões (burst de erros, timeouts, pool exhaustion) e exportação de relatório técnico.',
      en: 'Full UX design, structured parser for multiple log formats, pattern detection heuristics (error bursts, timeouts, pool exhaustion), and technical report export.',
    },
    challenges: {
      pt: [
        'Normalizar mensagens com IDs dinâmicos (UUIDs, timestamps, request IDs) para agrupar exceções semelhantes com precisão.',
        'Manter filtragem instantânea no navegador sem travar a interface.',
      ],
      en: [
        'Normalizing dynamic tokens (UUIDs, timestamps, request IDs) to accurately cluster recurring exceptions.',
        'Keeping interactive filtering responsive in the browser without blocking the UI.',
      ],
    },
    architectureDecisions: {
      pt: [
        'Processamento 100% local no navegador para privacidade e resposta imediata.',
        'Assinatura normalizada de exceções por regex + agrupamento por serviço e intervalo de minuto.',
      ],
      en: [
        '100% client-side processing for zero-latency exploration and privacy.',
        'Regex-based exception signature normalization paired with per-service and time-bucket aggregation.',
      ],
    },
    learnings: {
      pt: [
        'Boas ferramentas de observabilidade reduzem drasticamente o tempo entre sintoma e causa raiz.',
        'Agrupar por assinatura normalizada revela padrões invisíveis na leitura linear.',
      ],
      en: [
        'Well-crafted observability tools dramatically shorten the path from symptom to root cause.',
        'Signature-based clustering surfaces systemic patterns invisible in linear log reading.',
      ],
    },
    highlights: {
      pt: ['100% logs fictícios', 'Agrupamento de exceções', 'Exportação de relatório'],
      en: ['100% synthetic logs', 'Exception clustering', 'Report export'],
    },
    links: [
      { label: { pt: 'Abrir LogScope Lab interativo', en: 'Launch interactive LogScope Lab' }, href: '/logscope' },
    ],
  },
  {
    slug: 'defi-arbitrage-pipeline',
    title: {
      pt: 'Ethereum Anomaly Intelligence Pipeline',
      en: 'Ethereum Anomaly Intelligence Pipeline',
    },
    subtitle: {
      pt: 'Evolução em 7 fases: do protótipo Python/Kafka/Solidity ao coletor Go, Isolation Forest, API com schema unificado e dashboard interativo.',
      en: '7-phase evolution: from a Python/Kafka/Solidity prototype to a Go collector, Isolation Forest, unified-schema API, and interactive dashboard.',
    },
    category: { pt: 'Engenharia de Dados & ML (7 Fases)', en: 'Data Engineering & ML (7 Phases)' },
    status: { pt: 'Somente leitura · Dados históricos públicos', en: 'Read-only · Public historical data' },
    year: '2025 – 2026',
    stack: ['Go', 'Python', 'Kafka', 'TimescaleDB', 'Isolation Forest', 'Flask', 'Streamlit'],
    summary: {
      pt: 'Estudo de caso unificado reunindo 3 repositórios evolutivos (arbitragem-kafka-ia → sniper-bot-ecosystem → Projeto_Final_ML) e o Blockchain Night Terminal, usando exclusivamente dados históricos públicos e sintéticos — sem transações reais ou operações em mainnet.',
      en: 'Unified case study connecting 3 evolutionary repositories (arbitragem-kafka-ia → sniper-bot-ecosystem → Projeto_Final_ML) and Blockchain Night Terminal using exclusively public historical and synthetic data — zero live transactions or mainnet execution.',
    },
    problem: {
      pt: 'Monitorar telemetria pública de mempool Ethereum e detectar transações estatisticamente anômalas exigiu superar gargalos de ingestão, simplificar infraestrutura pesada e eliminar divergência de schema entre notebook de treinamento e API de inferência.',
      en: 'Monitoring public Ethereum mempool telemetry and detecting statistically anomalous transactions required solving ingestion bottlenecks, simplifying heavy infrastructure, and fixing schema drift between training notebooks and the inference API.',
    },
    context: {
      pt: 'Evolução em 7 fases: (1) Protótipo Python, Kafka e Solidity local; (2) Coletor Go, Kafka e TimescaleDB/PostgreSQL; (3) Pipeline simplificado Go → JSONL → Python; (4) Engenharia de features; (5) Isolation Forest; (6) API Flask de inferência; (7) Dashboard demonstrativo Blockchain Night Terminal.',
      en: '7-phase evolution: (1) Python, Kafka & local Solidity prototype; (2) Go collector, Kafka & TimescaleDB/PostgreSQL; (3) Simplified Go → JSONL → Python pipeline; (4) Feature engineering; (5) Isolation Forest; (6) Flask inference API; (7) Blockchain Night Terminal dashboard.',
    },
    solution: {
      pt: 'Unificação do contrato de 4 features (value, gas_limit/gasLimit, priority_fee calculado em Gwei e input_data_size) em módulo compartilhado entre treinamento e API, remoção de segredos/duplicatas e publicação do explorador interativo em Streamlit.',
      en: 'Unified 4-feature contract (value, gas_limit/gasLimit, Gwei priority_fee calculation, and input_data_size) shared across training and Flask API, security hardening, and interactive Streamlit explorer.',
    },
    contribution: {
      pt: 'Concepção e evolução arquitetural das 7 fases, auditoria de segurança (.env purgado do histórico Git), correção da incompatibilidade de schema com testes pytest e construção do Blockchain Night Terminal.',
      en: 'End-to-end architecture across all 7 phases, security audit (.env purged from Git history), schema-drift fix with pytest coverage, and Blockchain Night Terminal implementation.',
    },
    challenges: {
      pt: [
        'Alinhar o schema entre notebook (value, gasLimit, priority_fee, input_data_size) e API (value, gas_limit, input_data_size) com testes automatizados.',
        'Garantir isolamento estrito em modo somente leitura utilizando apenas amostras históricas públicas e dados sintéticos.',
      ],
      en: [
        'Aligning feature schemas between exploratory notebooks (value, gasLimit, priority_fee, input_data_size) and the API (value, gas_limit, input_data_size) via automated tests.',
        'Enforcing strict read-only operation using only public historical samples and synthetic inputs.',
      ],
    },
    architectureDecisions: {
      pt: [
        'Substituir Kafka + TimescaleDB por JSONL na fase de pesquisa de ML para acelerar reprodutibilidade e testes.',
        'Centralizar a extração de features em `ml/schema.py` como fonte única de verdade entre treino, API e dashboard.',
      ],
      en: [
        'Replacing Kafka + TimescaleDB with JSONL during ML research for faster reproducibility and testing.',
        'Centralizing feature extraction in `ml/schema.py` as the single source of truth across training, API, and dashboard.',
      ],
    },
    learnings: {
      pt: [
        'Treino e inferência precisam compartilhar o mesmo contrato de features testado em CI para evitar falhas silenciosas.',
        'Anomalias estatísticas não supervisionadas exigem transparência sobre limitações e ausência de ground truth.',
      ],
      en: [
        'Training and inference must share a single CI-tested feature contract to prevent silent production drift.',
        'Unsupervised anomaly detection requires clear communication of limitations and lack of ground-truth labels.',
      ],
    },
    highlights: {
      pt: ['Evolução em 7 fases', 'Schema unificado + pytest', 'Somente leitura (sem mainnet)'],
      en: ['7-phase evolution', 'Unified schema + pytest', 'Read-only (no mainnet)'],
    },
    links: [
      { label: { pt: 'Abrir Blockchain Night Terminal', en: 'Open Blockchain Night Terminal' }, href: '/#ml-lab' },
      { label: { pt: 'Fase 1: arbitragem-kafka-ia', en: 'Phase 1: arbitragem-kafka-ia' }, href: SITE_CONFIG.mlLab.repos.phase1, external: true },
      { label: { pt: 'Fase 2: sniper-bot-ecosystem', en: 'Phase 2: sniper-bot-ecosystem' }, href: SITE_CONFIG.mlLab.repos.phase2, external: true },
      { label: { pt: 'Fases 3–6: Projeto_Final_ML', en: 'Phases 3–6: Projeto_Final_ML' }, href: SITE_CONFIG.mlLab.repos.phase3to6, external: true },
    ],
  },
  {
    slug: 'ai-content-automation',
    title: {
      pt: 'Automação de Conteúdo com IA — Dark Bots & DarkAgentBot',
      en: 'AI Content Automation — Dark Bots & DarkAgentBot',
    },
    subtitle: {
      pt: 'Pipelines automatizados de roteiro, mídia e publicação autorizada via OAuth 2.0 e APIs oficiais.',
      en: 'Automated script, media, and authorized publishing pipelines using OAuth 2.0 and official APIs.',
    },
    category: { pt: 'Agentes de IA & Integrações', en: 'AI Agents & Integrations' },
    status: { pt: 'Em evolução · OAuth/Legal publicados', en: 'Active · Legal Docs Published' },
    year: '2025 – 2026',
    stack: ['Python', 'OAuth 2.0', 'n8n', 'LLMs', 'FFmpeg', 'Official APIs'],
    summary: {
      pt: 'Ecossistema Dark Bots e ferramenta DarkAgentBot para organizar, revisar, agendar e publicar vídeos verticais em contas autorizadas pelo próprio criador seguindo requisitos oficiais de conformidade.',
      en: 'The Dark Bots ecosystem and DarkAgentBot tool for organizing, reviewing, scheduling, and publishing vertical videos to creator-authorized accounts in compliance with official platform policies.',
    },
    problem: {
      pt: 'Criadores que produzem vídeos curtos enfrentam tarefas repetitivas de preparação de ativos, metadados, agendamento e conformidade com fluxos de revisão das plataformas.',
      en: 'Short-form creators deal with repetitive asset preparation, metadata formatting, scheduling, and platform review compliance workflows.',
    },
    context: {
      pt: 'Desenvolvido dentro da frente Dark Bots da Alfredo’s Software com foco em automação responsável, transparência legal e uso exclusivo de APIs oficiais e consentimento explícito via OAuth 2.0.',
      en: 'Built under Alfredo’s Software’s Dark Bots initiative with a focus on responsible automation, legal transparency, official APIs, and explicit OAuth 2.0 consent.',
    },
    solution: {
      pt: 'Orquestração modular de etapas (organização de mídia, geração assistida de legendas, fila de agendamento e publicação autorizada), acompanhada de portal institucional de Termos de Serviço e Política de Privacidade.',
      en: 'Modular workflow orchestration (media preparation, assisted captioning, scheduling queue, and authorized publishing), paired with dedicated Terms of Service and Privacy Policy documentation.',
    },
    contribution: {
      pt: 'Implementação da arquitetura de automação, integração OAuth 2.0, estruturação da fila de publicação e criação da documentação legal institucional.',
      en: 'Implementation of the automation architecture, OAuth 2.0 integration, publishing queue design, and institutional legal documentation.',
    },
    challenges: {
      pt: [
        'Atender aos requisitos rigorosos de verificação de aplicativos e revisão de escopos OAuth.',
        'Garantir controle explícito do criador (rascunho/revisão) antes da publicação.',
      ],
      en: [
        'Meeting strict platform app-verification and OAuth scope review requirements.',
        'Ensuring explicit creator control (draft/inbox review) prior to publication.',
      ],
    },
    architectureDecisions: {
      pt: [
        'Repositório dedicado e estável para documentação legal (`darkagentbot-legal`) desacoplado do portfólio principal.',
        'Separação entre pipeline de mídia e conectores de publicação por plataforma.',
      ],
      en: [
        'Dedicated, stable repository for legal documentation (`darkagentbot-legal`) decoupled from the main portfolio.',
        'Clear separation between media preparation pipelines and platform publishing connectors.',
      ],
    },
    learnings: {
      pt: [
        'Conformidade, privacidade e documentação clara são parte central de qualquer integração com APIs públicas.',
      ],
      en: [
        'Compliance, privacy, and clear documentation are core engineering requirements for public API integrations.',
      ],
    },
    highlights: {
      pt: ['OAuth 2.0 oficial', 'Fluxo de revisão do criador', 'Termos e Privacidade publicados'],
      en: ['Official OAuth 2.0', 'Creator review workflow', 'Published Terms & Privacy'],
    },
    links: [
      { label: { pt: 'Portal DarkAgentBot', en: 'DarkAgentBot Portal' }, href: SITE_CONFIG.legal.darkAgentBotHome, external: true },
      { label: { pt: 'Termos de Serviço', en: 'Terms of Service' }, href: SITE_CONFIG.legal.darkAgentBotTerms, external: true },
      { label: { pt: 'Política de Privacidade', en: 'Privacy Policy' }, href: SITE_CONFIG.legal.darkAgentBotPrivacy, external: true },
    ],
  },
  {
    slug: 'tadsgraca-adventure',
    title: {
      pt: 'TADSgraça Adventure',
      en: 'TADSgraça Adventure',
    },
    subtitle: {
      pt: 'Jogo 2D acadêmico em equipe construído com JavaScript, HTML5 Canvas e mapas Tiled.',
      en: 'Academic team 2D game built with vanilla JavaScript, HTML5 Canvas, and Tiled maps.',
    },
    category: { pt: 'Projeto Acadêmico · Game Dev', en: 'Academic Project · Game Dev' },
    status: { pt: 'Jogável online (GitHub Pages)', en: 'Playable Online (GitHub Pages)' },
    year: '2024',
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS3', 'Tiled Map Editor', 'Web Audio API'],
    summary: {
      pt: 'Um jogo 2D desenvolvido em equipe na UFRN (2024) por Leandro Moura, Allefe Felipe, Alfredo Santos e Lucas Emanoel, com mapas em tiles, colisões, NPCs, inimigos, combate, câmera e interface de vida.',
      en: 'A 2D top-down game developed as a team project at UFRN (2024) by Leandro Moura, Allefe Felipe, Alfredo Santos, and Lucas Emanoel, featuring tile maps, collisions, NPCs, enemies, combat, camera, and a health HUD.',
    },
    problem: {
      pt: 'Construir do zero, sem engine comercial, um jogo 2D jogável no navegador aplicando conceitos de programação web, manipulação de Canvas, mapas em tiles e trabalho colaborativo com Git.',
      en: 'Building a playable browser-based 2D game from scratch without a commercial engine while applying web programming, Canvas rendering, tile maps, and collaborative Git workflows.',
    },
    context: {
      pt: 'Projeto acadêmico em grupo no curso de Análise e Desenvolvimento de Sistemas (UFRN, 2024), posteriormente aprimorado em uma branch de integração para rodar com segurança, responsividade e controles móveis dentro do portfólio.',
      en: 'Academic team project in Systems Analysis and Development (UFRN, 2024), later hardened on an integration branch to run safely with responsive pixel-art scaling and mobile touch controls inside the portfolio.',
    },
    solution: {
      pt: 'Renderização de múltiplas camadas de tiles exportadas do Tiled, câmera acompanhando o jogador, sistema de 3 NPCs com diálogo, combate corpo a corpo com animação de explosão e controles adaptados para desktop e celular.',
      en: 'Multi-layer Tiled map rendering, player-following camera, 3 animated NPCs with dialogue boxes, melee combat with explosion sprites, and adapted desktop + mobile controls.',
    },
    contribution: {
      pt: 'Com base no histórico de commits do repositório: estrutura inicial do projeto (HTML/JS), configuração do mapa principal e tilesets Tiled (`mapaPrincipal.js`, `chaoBasico.tsx`, `colisao.tsx`), organização de lógica de jogo/explosão e hardening para publicação web. O sistema de vida, NPCs/diálogos, telas de início/vitória/game over e ajustes de colisão foram construídos em conjunto com Leandro Moura, Allefe Felipe e Lucas Emanoel.',
      en: 'Based on the repository commit history: initial HTML/JS scaffolding, main Tiled map and tilesets (`mapaPrincipal.js`, `chaoBasico.tsx`, `colisao.tsx`), game logic/explosion effects, and web publishing hardening. Health HUD, NPCs/dialogues, start/victory/game-over screens, and collision tuning were built collaboratively with Leandro Moura, Allefe Felipe, and Lucas Emanoel.',
    },
    challenges: {
      pt: [
        'Coordenar câmera, camadas de mapa e detecção de colisão em tiles 16x16.',
        'Corrigir na integração web o carregamento assíncrono de assets, controle de game loop único, prevenção de scroll e substituição da trilha sem licença por áudio Web Audio procedural.',
      ],
      en: [
        'Coordinating camera bounds, tile map layers, and 16x16 tile collision detection.',
        'Hardening web integration with asset preloading, single-loop management, scroll prevention, and replacing an unverified MP3 with procedural Web Audio chiptune.',
      ],
    },
    architectureDecisions: {
      pt: [
        'Manter o jogo em seu repositório original (`AutoriaGame`) publicado via GitHub Pages e incorporado por iframe com lazy loading, preservando histórico e créditos da equipe.',
      ],
      en: [
        'Keeping the game in its original repository (`AutoriaGame`) published via GitHub Pages and embedded via lazy-loaded iframe, preserving team history and credits.',
      ],
    },
    learnings: {
      pt: [
        'Colaboração em equipe com Git exige disciplina em branches, revisão de conflitos e documentação clara de créditos.',
        'Hardening para web (acessibilidade, foco de teclado, responsividade e licenças) transforma um trabalho acadêmico em demonstração sólida.',
      ],
      en: [
        'Team collaboration with Git requires branch discipline, clean merges, and clear attribution.',
        'Web hardening (accessibility, keyboard focus, responsiveness, and asset licensing) elevates an academic project into a durable live demo.',
      ],
    },
    highlights: {
      pt: ['Projeto em equipe (4 autores)', 'HTML5 Canvas + Tiled', 'Jogável em desktop e mobile'],
      en: ['Team project (4 authors)', 'HTML5 Canvas + Tiled', 'Playable on desktop & mobile'],
    },
    links: [
      { label: { pt: 'Jogar agora', en: 'Play now' }, href: '/#jogo' },
      { label: { pt: 'Repositório no GitHub', en: 'GitHub Repository' }, href: SITE_CONFIG.autoriaGameRepoUrl, external: true },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: { pt: '2026 – atual', en: '2026 – Present' },
    role: {
      pt: 'Estagiário de Desenvolvimento de Software',
      en: 'Software Development Intern',
    },
    org: 'ESIG Software',
    type: { pt: 'Experiência Profissional', en: 'Professional Experience' },
    summary: {
      pt: 'Atuação em ambiente corporativo no desenvolvimento e manutenção de sistemas em Java e SQL, trabalhando na investigação de defeitos, consistência de dados e entregas colaborativas.',
      en: 'Working in a production engineering environment on Java and SQL system development and maintenance, focusing on defect investigation, data consistency, and collaborative delivery.',
    },
    bullets: {
      pt: [
        'Desenvolvimento e manutenção de sistema Java',
        'Investigação de defeitos e análise de inconsistências de dados',
        'Consultas SQL e análise de regras de negócio',
        'Implementação de correções, testes automatizados e manuais',
        'Versionamento com Git, revisão de alterações e colaboração em equipe',
      ],
      en: [
        'Java system development and ongoing maintenance',
        'Defect investigation and data inconsistency analysis',
        'SQL querying and business rule analysis',
        'Bug-fix implementation and software testing',
        'Git version control, code review, and team collaboration',
      ],
    },
  },
  {
    period: { pt: '2025 – atual', en: '2025 – Present' },
    role: {
      pt: 'Desenvolvedor & Idealizador de Produtos',
      en: 'Software Developer & Product Builder',
    },
    org: 'Alfredo’s Software',
    type: { pt: 'Ecossistema de Projetos', en: 'Project Ecosystem' },
    summary: {
      pt: 'Construção do ecossistema Pizza SaaS (com módulo integrado AlfredoRH), agentes e automações Dark Bots / DarkAgentBot e ferramentas técnicas como o LogScope Lab.',
      en: 'Building the Pizza SaaS ecosystem (with integrated AlfredoRH module), Dark Bots / DarkAgentBot automations, and engineering tools such as LogScope Lab.',
    },
    bullets: {
      pt: [
        'APIs REST em FastAPI, bancos PostgreSQL multi-tenant e Docker',
        'Interfaces administrativas em Angular e React/TypeScript',
        'Agentes de IA com validação determinística e integrações OAuth 2.0',
      ],
      en: [
        'FastAPI REST APIs, multi-tenant PostgreSQL databases, and Docker',
        'Operational dashboards in Angular and React/TypeScript',
        'AI agents with deterministic guardrails and official OAuth 2.0 integrations',
      ],
    },
  },
  {
    period: { pt: '2024 – 2027 (previsão)', en: '2024 – 2027 (expected)' },
    role: {
      pt: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
      en: 'B.Tech. in Systems Analysis and Development',
    },
    org: 'Universidade Federal do Rio Grande do Norte (UFRN)',
    type: { pt: 'Formação Acadêmica', en: 'Education' },
    summary: {
      pt: 'Base sólida em orientação a objetos com Java, bancos de dados relacionais, engenharia de software, testes, desenvolvimento web e projetos colaborativos.',
      en: 'Strong foundation in object-oriented programming with Java, relational databases, software engineering, testing, web development, and collaborative team projects.',
    },
    bullets: {
      pt: [
        'Java, programação orientada a objetos, estruturas de dados e SQL',
        'Desenvolvimento web, arquitetura de software e qualidade/testes',
        'Projeto acadêmico em equipe TADSgraça Adventure (HTML5 Canvas)',
      ],
      en: [
        'Java, object-oriented design, data structures, and SQL',
        'Web development, software architecture, and quality assurance',
        'Team academic project TADSgraça Adventure (HTML5 Canvas)',
      ],
    },
  },
];

export const TECH_CATEGORIES = [
  {
    title: { pt: 'Backend & APIs', en: 'Backend & APIs' },
    items: ['Java', 'Python', 'FastAPI', 'Spring Boot', 'APIs REST', 'OAuth 2.0'],
  },
  {
    title: { pt: 'Dados & Persistência', en: 'Data & Databases' },
    items: ['SQL', 'PostgreSQL', 'Modelagem Relacional', 'Análise de Consistência'],
  },
  {
    title: { pt: 'Frontend & Web', en: 'Frontend & Web' },
    items: ['TypeScript', 'Angular', 'React', 'Tailwind CSS', 'HTML5 Canvas'],
  },
  {
    title: { pt: 'Infra, Qualidade & Automação', en: 'Infra, QA & Automation' },
    items: ['Git', 'Docker', 'Testes de Software', 'n8n', 'LLMs & Agentes', 'GitHub Actions'],
  },
];

export const ABOUT_CONTENT = {
  intro: {
    pt: 'Alfredo Santos é desenvolvedor de software e estudante de Análise e Desenvolvimento de Sistemas na Universidade Federal do Rio Grande do Norte. Possui experiência profissional com Java, SQL, Git, manutenção de sistemas, investigação de defeitos e testes.',
    en: 'Alfredo Santos is a software developer and Systems Analysis and Development student at the Federal University of Rio Grande do Norte (UFRN). He has professional experience with Java, SQL, Git, system maintenance, defect investigation, and software testing.',
  },
  ecosystem: {
    pt: 'É responsável pela Alfredo’s Software, um ecossistema de projetos voltados para SaaS, automação, inteligência artificial, APIs e soluções para operações reais.',
    en: 'He leads Alfredo’s Software, an ecosystem of projects focused on SaaS platforms, automation, artificial intelligence, APIs, and practical software for real-world operations.',
  },
  journeySteps: {
    pt: [
      { label: '2024 · Base', text: 'Início da graduação em TADS na UFRN, primeiros projetos web e o jogo 2D em equipe TADSgraça Adventure.' },
      { label: '2024–2025 · Engenharia', text: 'Aprofundamento em Java, orientação a objetos, bancos de dados relacionais, Spring Boot e APIs REST.' },
      { label: '2025 · Produto & Stack Moderna', text: 'Construção do Pizza SaaS com FastAPI, Angular, PostgreSQL, Docker e automações com agentes de IA.' },
      { label: '2026 · Mercado & Visão', text: 'Estágio em desenvolvimento de software na ESIG Software, evolução do ecossistema Alfredo’s Software e ferramentas de diagnóstico como o LogScope.' },
    ],
    en: [
      { label: '2024 · Foundation', text: 'Started Systems Analysis and Development at UFRN, built early web projects and the collaborative 2D game TADSgraça Adventure.' },
      { label: '2024–2025 · Core Engineering', text: 'Focused on Java, object-oriented programming, relational databases, Spring Boot, and REST API design.' },
      { label: '2025 · Product & Modern Stack', text: 'Architected Pizza SaaS using FastAPI, Angular, PostgreSQL, Docker, and AI-powered operational workflows.' },
      { label: '2026 · Industry & Product Vision', text: 'Joined ESIG Software as a Software Development Intern while evolving the Alfredo’s Software ecosystem and diagnostic tools like LogScope.' },
    ],
  },
  languages: {
    pt: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Intermediário' },
      { name: 'Espanhol', level: 'Básico' },
    ],
    en: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Intermediate' },
      { name: 'Spanish', level: 'Basic' },
    ],
  },
};

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
