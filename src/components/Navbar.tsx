import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { GithubIcon as Github } from './BrandIcons';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { NAV_ITEMS, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#080D1A]/85 backdrop-blur-md">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-sky-400 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        {locale === 'pt' ? 'Pular para o conteúdo principal' : 'Skip to main content'}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100 hover:text-sky-300"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/40 bg-slate-900 font-mono text-xs font-bold text-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.18)]"
            aria-hidden="true"
          >
            AS
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav
          aria-label={locale === 'pt' ? 'Navegação principal' : 'Primary navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-sky-300"
            >
              {t(item.label, locale)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === 'pt'
                ? 'PT-BR — Alterar idioma para inglês'
                : 'EN — Switch language to Brazilian Portuguese'
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-300 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{locale === 'pt' ? 'PT-BR' : 'EN'}</span>
          </button>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Alfredo Santos"
            className="hidden items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-300 sm:inline-flex"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              mobileOpen
                ? locale === 'pt'
                  ? 'Fechar menu'
                  : 'Close menu'
                : locale === 'pt'
                  ? 'Abrir menu'
                  : 'Open menu'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-200 hover:border-sky-400/60 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-400"
        />
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={locale === 'pt' ? 'Navegação mobile' : 'Mobile navigation'}
          className="border-t border-slate-800 bg-[#080D1A] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80 hover:text-sky-300"
              >
                {t(item.label, locale)}
              </a>
            ))}
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm font-medium text-slate-200"
            >
              <Github className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
