import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Gamepad2, Layers, Network, Terminal } from 'lucide-react';
import { GithubIcon as Github } from './BrandIcons';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { ECOSYSTEM_NODES, HERO_CONTENT, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './originkit/MagneticButton';
import { ScrambleText } from './originkit/ScrambleText';

const accentStyles = {
  sky: {
    dot: 'bg-sky-400',
    ring: 'border-sky-400/50 bg-sky-400/10 text-sky-300',
    badge: 'text-sky-300 bg-sky-500/10 border-sky-500/30',
  },
  violet: {
    dot: 'bg-violet-400',
    ring: 'border-violet-400/50 bg-violet-400/10 text-violet-300',
    badge: 'text-violet-300 bg-violet-500/10 border-violet-500/30',
  },
  emerald: {
    dot: 'bg-emerald-400',
    ring: 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
  },
  lime: {
    dot: 'bg-lime-300',
    ring: 'border-lime-300/50 bg-lime-300/10 text-lime-200',
    badge: 'text-lime-200 bg-lime-400/10 border-lime-400/30',
  },
};

export function Hero() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string>('pizza-saas');

  const selectedNode =
    ECOSYSTEM_NODES.find((node) => node.id === selectedId) || ECOSYSTEM_NODES[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    sectionRef.current?.style.setProperty('--hero-x', `${e.clientX - rect.left}px`);
    sectionRef.current?.style.setProperty('--hero-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-b border-slate-800/80 bg-tech-grid"
    >
      {/* Controlled cursor spotlight */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity"
          style={{
            background:
              'radial-gradient(560px circle at var(--hero-x, 55%) var(--hero-y, 35%), rgba(56, 189, 248, 0.11), transparent 65%)',
          }}
        />
      )}

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        {/* Left copy */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-slate-900/90 px-3.5 py-1.5 font-mono text-xs text-sky-300">
            <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
            <ScrambleText text={t(HERO_CONTENT.eyebrow, locale)} />
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {t(HERO_CONTENT.title, locale)}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            {t(HERO_CONTENT.subtitle, locale)}
          </p>

          <p className="mt-4 max-w-2xl border-l-2 border-sky-400/50 pl-4 text-sm leading-relaxed text-slate-400">
            {t(HERO_CONTENT.professionalNote, locale)}
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#produtos" variant="primary">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{t(HERO_CONTENT.ctas.products, locale)}</span>
            </MagneticButton>

            <MagneticButton href="#projetos" variant="secondary">
              <Terminal className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>{t(HERO_CONTENT.ctas.projects, locale)}</span>
            </MagneticButton>

            <MagneticButton href="#jogo" variant="ghost">
              <Gamepad2 className="h-4 w-4 text-lime-300" aria-hidden="true" />
              <span>{t(HERO_CONTENT.ctas.play, locale)}</span>
            </MagneticButton>

            <MagneticButton
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{t(HERO_CONTENT.ctas.github, locale)}</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right interactive Ecosystem Architecture Map */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-slate-800 bg-[#0B1222]/95 p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                  {locale === 'pt' ? 'Ecossistema Interativo' : 'Interactive Ecosystem'}
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {locale === 'pt' ? 'Selecione um nó' : 'Select a node'}
              </span>
            </div>

            {/* Tree representation */}
            <div
              role="tablist"
              aria-label={
                locale === 'pt'
                  ? 'Árvore interativa do ecossistema Alfredo’s Software'
                  : 'Alfredo’s Software interactive ecosystem tree'
              }
              className="space-y-1.5 font-mono text-xs"
            >
              <div className="flex items-center gap-2 px-2 py-1 text-slate-300">
                <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
                <span className="font-semibold text-slate-100">Alfredo’s Software</span>
              </div>

              {ECOSYSTEM_NODES.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const styles = accentStyles[node.accent];
                const isChild = node.id === 'alfredo-rh' || node.id === 'dark-agent-bot';

                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(node.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                      isChild ? 'ml-4 w-[calc(100%-1rem)]' : ''
                    } ${
                      isSelected
                        ? styles.ring
                        : 'border-slate-800/90 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-slate-500" aria-hidden="true">
                        {isChild ? '└──' : '├──'}
                      </span>
                      <span className={`h-2 w-2 rounded-full ${styles.dot}`} aria-hidden="true" />
                      <span className="font-semibold">{node.label}</span>
                    </span>
                    <span className="hidden text-[10px] text-slate-400 sm:inline">
                      {node.branch}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active node inspector */}
            <div
              role="tabpanel"
              aria-live="polite"
              className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-100">
                  {selectedNode.label}
                </h2>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${accentStyles[selectedNode.accent].badge}`}
                >
                  {t(selectedNode.role, locale)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {t(selectedNode.summary, locale)}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300 ring-1 ring-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {selectedNode.targetHref.startsWith('/#') ? (
                  <a
                    href={selectedNode.targetHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300"
                  >
                    <span>{locale === 'pt' ? 'Explorar' : 'Explore'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={selectedNode.targetHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300"
                  >
                    <span>{locale === 'pt' ? 'Abrir Lab' : 'Open Lab'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
