import {
  AlertCircle,
  Clock,
  ExternalLink,
  FlaskConical,
  Loader2,
  Play,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { GithubIcon as Github } from './BrandIcons';

interface MLDemoItem {
  id: 'iris' | 'housing' | 'ethereum';
  dreamcoreTitle: string;
  subtitle: { pt: string; en: string };
  streamlitPath: string;
  previewImage: string;
  repoUrl: string;
  accent: 'sky' | 'violet' | 'emerald';
  metrics: Array<{ label: { pt: string; en: string }; value: string }>;
  simpleExplanation: { pt: string; en: string };
  technicalExplanation: { pt: string; en: string };
  limitations: { pt: string; en: string };
  technologies: string[];
  controlsSummary: { pt: string; en: string };
}

const ML_DEMOS: MLDemoItem[] = [
  {
    id: 'iris',
    dreamcoreTitle: 'Data Greenhouse',
    subtitle: {
      pt: 'Iris Classifier — KNN & Rede Neural (MLP)',
      en: 'Iris Classifier — KNN & Neural Network (MLP)',
    },
    streamlitPath: '/Data_Greenhouse',
    previewImage: '/ml-lab/data-greenhouse-preview.png',
    repoUrl: SITE_CONFIG.mlLab.repos.iris,
    accent: 'emerald',
    metrics: [
      { label: { pt: 'Accuracy KNN', en: 'KNN Accuracy' }, value: '93.3%' },
      { label: { pt: 'Accuracy MLP', en: 'MLP Accuracy' }, value: '90.0%' },
      { label: { pt: 'F1-Macro KNN', en: 'KNN F1-Macro' }, value: '0.9327' },
      { label: { pt: 'Amostras Teste', en: 'Test Samples' }, value: '30' },
    ],
    simpleExplanation: {
      pt: 'Ajuste o comprimento e a largura da pétala para ver qual espécie de flor Iris os modelos preveem e o grau de confiança de cada classe.',
      en: 'Adjust petal length and width to see which Iris flower species the models predict along with per-class confidence probabilities.',
    },
    technicalExplanation: {
      pt: 'Dois pipelines scikit-learn (StandardScaler + KNeighborsClassifier k=5 e StandardScaler + MLPClassifier 16×8) treinados em split estratificado 80/20 (120 treino / 30 teste), com probabilidades e matriz de confusão interativa.',
      en: 'Two scikit-learn pipelines (StandardScaler + KNeighborsClassifier k=5 and StandardScaler + MLPClassifier 16×8) trained on an 80/20 stratified split (120 train / 30 test), displaying probabilities and confusion matrix.',
    },
    limitations: {
      pt: 'Dataset pequeno (150 amostras) usando apenas 2 atributos de pétala; existe sobreposição natural entre Iris Versicolor e Iris Virginica.',
      en: 'Small benchmark dataset (150 rows) using only 2 petal features; natural class boundary overlap exists between Iris Versicolor and Iris Virginica.',
    },
    technologies: ['Python', 'Streamlit', 'scikit-learn', 'KNN', 'MLP Neural Net', 'Plotly'],
    controlsSummary: {
      pt: 'Sliders de comprimento e largura da pétala + seletor KNN / Rede Neural.',
      en: 'Petal length & width sliders + KNN / Neural Network classifier toggle.',
    },
  },
  {
    id: 'housing',
    dreamcoreTitle: 'California Dream Predictor',
    subtitle: {
      pt: 'California Housing — Regressão com Pipeline Real & Mapa',
      en: 'California Housing — Real Regression Pipeline & Map',
    },
    streamlitPath: '/California_Dream_Predictor',
    previewImage: '/ml-lab/california-dream-preview.png',
    repoUrl: SITE_CONFIG.mlLab.repos.housing,
    accent: 'violet',
    metrics: [
      { label: { pt: 'R² (Teste)', en: 'R² (Test)' }, value: '0.8196' },
      { label: { pt: 'MSE (Teste)', en: 'MSE (Test)' }, value: '2.35e9' },
      { label: { pt: 'RMSE (Teste)', en: 'RMSE (Test)' }, value: '~$48.5k' },
      { label: { pt: 'R² (Treino)', en: 'R² (Train)' }, value: '0.9076' },
    ],
    simpleExplanation: {
      pt: 'Informe localização geográfica na Califórnia, renda mediana, porte do imóvel e proximidade do mar para estimar o valor mediano do imóvel no censo de 1990.',
      en: 'Set California coordinates, median income, dwelling size, and ocean proximity to estimate median neighborhood house value from the 1990 census.',
    },
    technicalExplanation: {
      pt: 'Preserva o pipeline real serializado (ColumnTransformer com SimpleImputer, StandardScaler e OrdinalEncoder + RandomForestRegressor max_depth=15, min_samples_leaf=5) com features derivadas e validação de ranges.',
      en: 'Preserves the real serialized pipeline (ColumnTransformer with SimpleImputer, StandardScaler, and OrdinalEncoder + RandomForestRegressor max_depth=15, min_samples_leaf=5) with engineered ratios and input validation.',
    },
    limitations: {
      pt: 'Base histórica do censo de 1990 com teto artificial em $500,001; diferença entre R² treino (0.9076) e teste (0.8196) evidencia leve overfitting. Uso estritamente educacional.',
      en: '1990 census baseline capped at $500,001; train (0.9076) vs test (0.8196) R² gap indicates mild overfitting. Strictly educational.',
    },
    technologies: ['Python', 'Streamlit', 'ColumnTransformer', 'RandomForestRegressor', 'Pandas', 'Geo Map'],
    controlsSummary: {
      pt: 'Coordenadas lat/lon com mapa interativo, renda, idade, cômodos, quartos e proximidade do mar.',
      en: 'Lat/lon sliders with interactive map, income, median age, rooms, bedrooms, and ocean proximity.',
    },
  },
  {
    id: 'ethereum',
    dreamcoreTitle: 'Blockchain Night Terminal',
    subtitle: {
      pt: 'Ethereum Anomaly Explorer — Isolation Forest (Somente Leitura)',
      en: 'Ethereum Anomaly Explorer — Isolation Forest (Read-Only)',
    },
    streamlitPath: '/Blockchain_Night_Terminal',
    previewImage: '/ml-lab/blockchain-night-preview.png',
    repoUrl: SITE_CONFIG.mlLab.repos.phase3to6,
    accent: 'sky',
    metrics: [
      { label: { pt: 'Amostra Pública', en: 'Public Sample' }, value: '1,200' },
      { label: { pt: 'Contaminação', en: 'Contamination' }, value: '5.0%' },
      { label: { pt: 'Anomalias', en: 'Anomalies' }, value: '60' },
      { label: { pt: 'Schema Unificado', en: 'Unified Schema' }, value: '4 feat.' },
    ],
    simpleExplanation: {
      pt: 'Explora transações históricas públicas da rede Ethereum e permite testar valores sintéticos de gás e payload para identificar comportamentos estatisticamente fora do padrão.',
      en: 'Explores public historical Ethereum transactions and lets you test synthetic gas and payload parameters to flag statistically unusual outliers.',
    },
    technicalExplanation: {
      pt: 'Pipeline StandardScaler + IsolationForest (200 árvores) usando schema único compartilhado entre treinamento e API Flask (value, gas_limit, priority_fee, input_data_size) com validação automatizada em pytest.',
      en: 'StandardScaler + IsolationForest (200 trees) pipeline using a unified schema shared across training and Flask API (value, gas_limit, priority_fee, input_data_size) validated by pytest.',
    },
    limitations: {
      pt: 'Detecção não supervisionada sem rótulos de ground truth; uma anomalia estatística não implica fraude ou oportunidade financeira. Nenhuma transação real ou operação em mainnet é executada.',
      en: 'Unsupervised outlier detection without ground-truth labels; statistical anomalies do not imply fraud or trading profit. Zero live transactions or mainnet execution.',
    },
    technologies: ['Python', 'Go', 'Kafka', 'Isolation Forest', 'Flask API', 'Streamlit', 'Plotly'],
    controlsSummary: {
      pt: 'Simulador de transação sintética (ETH value, gas limit, priority fee, input data size) + scatter plot interativo.',
      en: 'Synthetic transaction simulator (ETH value, gas limit, priority fee, input data size) + interactive scatter plot.',
    },
  },
];

const ETHEREUM_PHASES = [
  { step: '01', pt: 'Protótipo Python, Kafka e Solidity (local)', en: 'Python, Kafka & Solidity local prototype' },
  { step: '02', pt: 'Coletor Go, Kafka e TimescaleDB/PostgreSQL', en: 'Go collector, Kafka & TimescaleDB/PostgreSQL' },
  { step: '03', pt: 'Pipeline simplificado Go → JSONL → Python', en: 'Simplified Go → JSONL → Python pipeline' },
  { step: '04', pt: 'Engenharia de features (schema unificado 4 campos)', en: 'Feature engineering (unified 4-field schema)' },
  { step: '05', pt: 'Detecção não supervisionada com Isolation Forest', en: 'Unsupervised Isolation Forest detection' },
  { step: '06', pt: 'API Flask de inferência com testes de contrato', en: 'Flask inference API with contract tests' },
  { step: '07', pt: 'Dashboard demonstrativo (Blockchain Night Terminal)', en: 'Interactive dashboard (Blockchain Night Terminal)' },
];

export function MLLabSection() {
  const { locale } = useLanguage();
  const [activeId, setActiveId] = useState<MLDemoItem['id']>('iris');
  const [loadedDemos, setLoadedDemos] = useState<Record<string, boolean>>({});
  const [loadingDemos, setLoadingDemos] = useState<Record<string, boolean>>({});
  const [errorDemos, setErrorDemos] = useState<Record<string, boolean>>({});
  const [hibernatingDemos, setHibernatingDemos] = useState<Record<string, boolean>>({});

  const activeDemo = ML_DEMOS.find((d) => d.id === activeId) || ML_DEMOS[0];
  const embedUrl = `${SITE_CONFIG.mlLab.appBaseUrl}${activeDemo.streamlitPath}${SITE_CONFIG.mlLab.embedQuery}`;
  const standaloneUrl = `${SITE_CONFIG.mlLab.appBaseUrl}${activeDemo.streamlitPath}`;
  const isActivated = Boolean(loadedDemos[activeDemo.id]);
  const isLoading = Boolean(loadingDemos[activeDemo.id]);
  const hasError = Boolean(errorDemos[activeDemo.id]);
  const isHibernating = Boolean(hibernatingDemos[activeDemo.id]);

  useEffect(() => {
    if (!isActivated || !isLoading) return;
    const timer = window.setTimeout(() => {
      setHibernatingDemos((prev) => ({ ...prev, [activeDemo.id]: true }));
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [activeDemo.id, isActivated, isLoading]);

  const handleActivate = (id: string) => {
    setErrorDemos((prev) => ({ ...prev, [id]: false }));
    setLoadingDemos((prev) => ({ ...prev, [id]: true }));
    setLoadedDemos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="ml-lab"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.1),transparent_45%)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === 'pt'
                  ? 'Machine Learning Lab · Tech Dreamcore'
                  : 'Machine Learning Lab · Tech Dreamcore'}
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {locale === 'pt'
                ? 'Modelos reais em operação sob demanda'
                : 'Real ML models launched on demand'}
            </h2>
            <p className="mt-3 text-base text-slate-300">
              {locale === 'pt'
                ? 'Três demonstrações interativas hospedadas no Alfredo ML Lab (Streamlit multipágina) com métricas reais auditadas, explicações técnicas e carregamento somente após clique.'
                : 'Three interactive demonstrations hosted in Alfredo ML Lab (multipage Streamlit app) with real audited metrics, technical breakdowns, and click-to-load embedding.'}
            </p>
          </div>

          <a
            href={SITE_CONFIG.mlLab.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-200 transition-colors hover:bg-violet-500/20"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>alfredo-ml-lab</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Demo selector tabs */}
        <div
          role="tablist"
          aria-label={locale === 'pt' ? 'Laboratórios de Machine Learning' : 'Machine Learning Labs'}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {ML_DEMOS.map((demo) => {
            const selected = demo.id === activeDemo.id;
            return (
              <button
                key={demo.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(demo.id)}
                className={`rounded-xl border px-4 py-2.5 text-left transition-all cursor-pointer ${
                  selected
                    ? 'border-sky-400/60 bg-sky-400/15 text-sky-100 shadow-[0_0_24px_rgba(56,189,248,0.14)]'
                    : 'border-slate-800 bg-slate-900/75 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                <div className="font-display text-sm font-bold">{demo.dreamcoreTitle}</div>
                <div className="font-mono text-[11px] text-slate-400">{demo.subtitle[locale]}</div>
              </button>
            );
          })}
        </div>

        {/* Active ML Lab Workbench */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left: Preview / Click-to-load Streamlit iframe */}
          <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#0B1222]/95 p-4 sm:p-5 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-50">
                  {activeDemo.dreamcoreTitle}
                </h3>
                <p className="font-mono text-xs text-sky-300">{activeDemo.subtitle[locale]}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={activeDemo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-sky-400/60"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === 'pt' ? 'Código' : 'Code'}</span>
                </a>
                <a
                  href={standaloneUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-sky-400/60"
                >
                  <span>{locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Cold start notice */}
            <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <span>
                {locale === 'pt'
                  ? 'Aviso de cold start: a aplicação roda no Streamlit Community Cloud e pode levar alguns segundos para despertar na primeira abertura.'
                  : 'Cold start notice: this app is hosted on Streamlit Community Cloud and may take a few seconds to wake up on first launch.'}
              </span>
            </div>

            {/* Preview OR Live Embed */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#050812]">
              {!isActivated ? (
                <div className="relative h-full w-full">
                  <img
                    src={activeDemo.previewImage}
                    alt={`Preview ${activeDemo.dreamcoreTitle}`}
                    loading="lazy"
                    width={1280}
                    height={760}
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/65 p-5 text-center backdrop-blur-[2px]">
                    <p className="max-w-md text-xs text-slate-200 sm:text-sm">
                      {activeDemo.controlsSummary[locale]}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleActivate(activeDemo.id)}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-colors hover:bg-sky-300 cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>
                        {locale === 'pt'
                          ? `Carregar ${activeDemo.dreamcoreTitle}`
                          : `Launch ${activeDemo.dreamcoreTitle}`}
                      </span>
                    </button>
                  </div>
                </div>
              ) : hasError ? (
                <div
                  role="alert"
                  className="flex h-full flex-col items-center justify-center p-6 text-center"
                >
                  <AlertCircle className="h-9 w-9 text-amber-300" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-slate-100">
                    {locale === 'pt'
                      ? 'Não foi possível incorporar o Streamlit agora.'
                      : 'Could not embed the Streamlit app right now.'}
                  </p>
                  <p className="mt-1 max-w-md text-xs text-slate-400">
                    {locale === 'pt'
                      ? 'Você pode abrir diretamente em nova guia ou conferir o código-fonte no GitHub.'
                      : 'You can open it directly in a new tab or inspect the source code on GitHub.'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={standaloneUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950"
                    >
                      {locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleActivate(activeDemo.id)}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-slate-200 cursor-pointer"
                    >
                      {locale === 'pt' ? 'Tentar novamente' : 'Retry'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {isLoading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950/90 p-5 text-center">
                      <Loader2 className="h-7 w-7 animate-spin text-sky-400" aria-hidden="true" />
                      <p className="mt-3 max-w-md font-mono text-xs text-slate-200">
                        {isHibernating
                          ? locale === 'pt'
                            ? 'O Streamlit Cloud pode estar acordando da hibernação. Aguarde ou abra diretamente em nova guia:'
                            : 'Streamlit Cloud may be waking from hibernation. Wait a moment or open directly in a new tab:'
                          : locale === 'pt'
                            ? 'Carregando aplicação Streamlit (pode haver cold start)...'
                            : 'Loading Streamlit application (cold start possible)...'}
                      </p>
                      {isHibernating && (
                        <div className="mt-4 flex flex-wrap justify-center gap-2">
                          <a
                            href={standaloneUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300"
                          >
                            <span>{locale === 'pt' ? 'Abrir ML Lab externo' : 'Open external ML Lab'}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleActivate(activeDemo.id)}
                            className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-slate-200 hover:border-slate-500 cursor-pointer"
                          >
                            {locale === 'pt' ? 'Tentar novamente' : 'Retry'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                  <iframe
                    src={embedUrl}
                    title={`${activeDemo.dreamcoreTitle} — Alfredo ML Lab`}
                    loading="lazy"
                    onLoad={() => {
                      setLoadingDemos((prev) => ({ ...prev, [activeDemo.id]: false }));
                      setHibernatingDemos((prev) => ({ ...prev, [activeDemo.id]: false }));
                    }}
                    onError={() => {
                      setLoadingDemos((prev) => ({ ...prev, [activeDemo.id]: false }));
                      setErrorDemos((prev) => ({ ...prev, [activeDemo.id]: true }));
                    }}
                    className="h-full w-full border-0"
                  />
                </>
              )}
            </div>

            {/* Real audited metrics row */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {activeDemo.metrics.map((metric) => (
                <div
                  key={metric.label.en}
                  className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center"
                >
                  <div className="font-mono text-[10px] text-slate-400">
                    {metric.label[locale]}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-sky-300">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Simple + Technical explanation, stack & limitations */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="font-mono text-xs font-semibold text-sky-400 uppercase">
                {locale === 'pt' ? 'Explicação simples' : 'Simple explanation'}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {activeDemo.simpleExplanation[locale]}
              </p>

              <div className="mt-5 font-mono text-xs font-semibold text-violet-300 uppercase">
                {locale === 'pt' ? 'Explicação técnica' : 'Technical architecture'}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {activeDemo.technicalExplanation[locale]}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeDemo.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-300 uppercase">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Limitações & Transparência' : 'Limitations & Transparency'}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {activeDemo.limitations[locale]}
              </p>
            </div>

            {/* 7-Phase Evolution Summary for Ethereum Anomaly Intelligence Pipeline */}
            {activeDemo.id === 'ethereum' && (
              <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300 uppercase">
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'pt'
                      ? 'Evolução em 7 Fases — Ethereum Anomaly Intelligence Pipeline'
                      : '7-Phase Evolution — Ethereum Anomaly Intelligence Pipeline'}
                  </span>
                </div>
                <ol className="mt-3 space-y-1.5 font-mono text-[11px] text-slate-300">
                  {ETHEREUM_PHASES.map((phase) => (
                    <li key={phase.step} className="flex gap-2">
                      <span className="text-sky-400">{phase.step}.</span>
                      <span>{phase[locale]}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
