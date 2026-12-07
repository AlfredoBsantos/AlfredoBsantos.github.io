import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Store,
  Users,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, t, type ProductItem } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './originkit/TiltCard';

function ProductInteractiveMockup({ productId, locale }: { productId: ProductItem['id']; locale: 'pt' | 'en' }) {
  if (productId === 'pizza-saas') {
    const orders = [
      { id: '#DEMO-104', item: '1/2 Calabresa + 1/2 Quatro Queijos (G)', channel: 'WhatsApp', status: locale === 'pt' ? 'Forno' : 'Oven' },
      { id: '#DEMO-105', item: 'Portuguesa (M) + Refrigerante 2L', channel: 'Balcão', status: locale === 'pt' ? 'Despacho' : 'Dispatch' },
      { id: '#DEMO-106', item: 'Margherita (G) · Borda Catupiry', channel: 'WhatsApp', status: locale === 'pt' ? 'Validado' : 'Validated' },
    ];
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4 font-mono text-xs">
        <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="flex items-center gap-2 text-sky-300">
            <Store className="h-3.5 w-3.5" aria-hidden="true" />
            <span>tenant: pizzaria-exemplo-demo</span>
          </span>
          <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-300">
            {locale === 'pt' ? 'DADOS FICTÍCIOS' : 'SYNTHETIC DATA'}
          </span>
        </div>
        <div className="space-y-2">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-900/70 px-3 py-2"
            >
              <div>
                <span className="text-sky-400">{order.id}</span>
                <p className="mt-0.5 text-[11px] text-slate-200">{order.item}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                  {order.channel}
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2">
            <div className="text-[10px] text-slate-400">{locale === 'pt' ? 'Estoque' : 'Stock'}</div>
            <div className="mt-0.5 font-semibold text-emerald-300">OK</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2">
            <div className="text-[10px] text-slate-400">{locale === 'pt' ? 'Multi-tenant' : 'Multi-tenant'}</div>
            <div className="mt-0.5 font-semibold text-sky-300">RLS</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2">
            <div className="text-[10px] text-slate-400">{locale === 'pt' ? 'Bot Guardrails' : 'Bot Guardrails'}</div>
            <div className="mt-0.5 font-semibold text-violet-300">ON</div>
          </div>
        </div>
      </div>
    );
  }

  if (productId === 'alfredo-rh') {
    const shifts = [
      { person: 'M. Silva (Demo)', role: locale === 'pt' ? 'Atendimento' : 'Front Desk', shift: '18:00 – 23:30' },
      { person: 'R. Costa (Demo)', role: locale === 'pt' ? 'Forno' : 'Kitchen', shift: '17:30 – 23:30' },
      { person: 'C. Lima (Demo)', role: locale === 'pt' ? 'Entregador' : 'Courier', shift: '18:30 – 00:00' },
    ];
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4 font-mono text-xs">
        <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="flex items-center gap-2 text-emerald-300">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pizza SaaS / AlfredoRH</span>
          </span>
          <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-300">
            {locale === 'pt' ? 'ESCALA DEMO' : 'DEMO SHIFT'}
          </span>
        </div>
        <div className="space-y-2">
          {shifts.map((row) => (
            <div
              key={row.person}
              className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-900/70 px-3 py-2"
            >
              <div>
                <div className="text-slate-100">{row.person}</div>
                <div className="text-[10px] text-slate-400">{row.role}</div>
              </div>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                {row.shift}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (productId === 'dark-bots') {
    const steps = [
      { step: '01', name: 'Webhook / Trigger', detail: 'n8n · REST API' },
      { step: '02', name: 'Agent Router + Tools', detail: 'LLM + Deterministic Rules' },
      { step: '03', name: 'Audit & Response Monitor', detail: 'Structured Telemetry' },
    ];
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4 font-mono text-xs">
        <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="flex items-center gap-2 text-violet-300">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dark Bots // Pipeline</span>
          </span>
          <span className="text-[10px] text-slate-400">Local + Cloud LLMs</span>
        </div>
        <div className="space-y-2.5">
          {steps.map((s) => (
            <div
              key={s.step}
              className="flex items-center gap-3 rounded-lg border border-slate-800/80 bg-slate-900/70 px-3 py-2.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-violet-500/20 text-[10px] font-bold text-violet-300">
                {s.step}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-slate-100">{s.name}</div>
                <div className="text-[10px] text-slate-400">{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4 font-mono text-xs">
      <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="flex items-center gap-2 text-violet-300">
          <Video className="h-3.5 w-3.5" aria-hidden="true" />
          <span>DarkAgentBot // OAuth Flow</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
          OAuth 2.0
        </span>
      </div>
      <div className="space-y-2 text-[11px] text-slate-300">
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
          <span className="text-sky-400">1.</span>{' '}
          {locale === 'pt'
            ? 'Consentimento explícito do criador via API oficial'
            : 'Explicit creator consent via official platform API'}
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
          <span className="text-sky-400">2.</span>{' '}
          {locale === 'pt'
            ? 'Fila de vídeos verticais com revisão em rascunho/inbox'
            : 'Vertical video queue with draft/inbox review workflow'}
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
          <span className="text-sky-400">3.</span>{' '}
          {locale === 'pt'
            ? 'Termos e Privacidade publicados no portal oficial'
            : 'Public Terms and Privacy Policy hosted on official portal'}
        </div>
      </div>
    </div>
  );
}

export function ProductsSection() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<ProductItem['id']>('pizza-saas');

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) || PRODUCTS[0];

  const toneBadge = {
    sky: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    violet: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
    emerald: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  };

  return (
    <section id="produtos" className="border-b border-slate-800/80 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Ecossistema de Produtos' : 'Product Ecosystem'}</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {locale === 'pt'
              ? 'Produtos construídos para operações reais'
              : 'Products engineered for real operations'}
          </h2>
          <p className="mt-3 text-base text-slate-400">
            {locale === 'pt'
              ? 'Cada iniciativa abaixo apresenta seu escopo técnico e estágio real de desenvolvimento — com demonstrações feitas exclusivamente com dados fictícios.'
              : 'Each initiative below reflects its real technical scope and current development stage, using exclusively synthetic data for demonstrations.'}
          </p>
        </div>

        {/* Product tabs */}
        <div
          role="tablist"
          aria-label={locale === 'pt' ? 'Produtos da Alfredo’s Software' : 'Alfredo’s Software products'}
          className="mt-8 flex flex-wrap gap-2"
        >
          {PRODUCTS.map((product) => {
            const selected = product.id === activeId;
            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(product.id)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer ${
                  selected
                    ? 'border-sky-400/60 bg-sky-400/15 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.12)]'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                {product.name}
              </button>
            );
          })}
        </div>

        {/* Featured active product showcase */}
        <motion.div
          key={activeProduct.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          role="tabpanel"
          className="mt-6 grid gap-6 lg:grid-cols-12"
        >
          <TiltCard className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {activeProduct.parentLabel && (
                <span className="font-mono text-xs text-slate-400">
                  {t(activeProduct.parentLabel, locale)}
                </span>
              )}
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${toneBadge[activeProduct.statusTone]}`}
              >
                {t(activeProduct.status, locale)}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
              {activeProduct.name}
            </h3>
            <p className="mt-2 text-base font-medium text-sky-200/90">
              {t(activeProduct.tagline, locale)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {t(activeProduct.description, locale)}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {activeProduct.features[locale].map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {activeProduct.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            {activeProduct.links && activeProduct.links.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {activeProduct.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        link.variant === 'primary'
                          ? 'inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300'
                          : 'inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-200'
                      }
                    >
                      <span>{t(link.label, locale)}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={
                        link.variant === 'primary'
                          ? 'inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300'
                          : 'inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-200'
                      }
                    >
                      <span>{t(link.label, locale)}</span>
                    </Link>
                  )
                )}
              </div>
            )}
          </TiltCard>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <ProductInteractiveMockup productId={activeProduct.id} locale={locale} />

            {/* Compact overview grid of all 4 products */}
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.map((p) => {
                const isCurrent = p.id === activeProduct.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-sky-400/50 bg-sky-400/10'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-display text-sm font-semibold text-slate-100">{p.name}</div>
                    <div className="mt-1 line-clamp-2 text-xs text-slate-400">
                      {t(p.status, locale)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
