import {
  AlertCircle,
  ExternalLink,
  Gamepad2,
  Maximize2,
  Play,
  Users,
  X,
} from 'lucide-react';
import { GithubIcon as Github } from './BrandIcons';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';

const TEAM_CREDITS = [
  {
    name: 'Leandro Moura',
    github: 'https://github.com/leandromoura017',
    role: {
      pt: 'Sistema de vida, layout, NPCs animados, diálogos e ajustes de ataque',
      en: 'Health system, layout, animated NPCs, dialogues, and attack tuning',
    },
  },
  {
    name: 'Allefe Felipe',
    github: 'https://github.com/allefe1',
    role: {
      pt: 'Tela inicial, tela de game over, colisão, ajustes de inimigos e tela de vitória',
      en: 'Start screen, game-over screen, collision checks, enemy tuning, and victory screen',
    },
  },
  {
    name: 'Alfredo Santos',
    github: 'https://github.com/AlfredoBsantos',
    role: {
      pt: 'Estrutura inicial, mapa Tiled e tilesets, lógica de jogo/explosão e integração web',
      en: 'Initial scaffolding, Tiled map & tilesets, game/explosion logic, and web integration',
    },
  },
  {
    name: 'Lucas Emanoel',
    github: 'https://github.com/Lucas3ar',
    role: {
      pt: 'Apoio e colaboração durante o desenvolvimento acadêmico',
      en: 'Support and collaboration during academic development',
    },
  },
];

export function GameSection() {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const frameContainerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [isNearViewport, setIsNearViewport] = useState(false);
  const [activated, setActivated] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  // Lazy detect proximity & pause iframe when out of viewport to save CPU
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setIsNearViewport(true);
        } else if (activated && iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage({ type: 'AUTORIA_PAUSE' }, '*');
        }
      },
      { rootMargin: '240px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [activated]);

  const handleFullscreen = () => {
    const target = frameContainerRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="jogo"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-lime-400/20 bg-[#0A1016] bg-pixel-grid py-20 md:py-24"
    >
      {/* Visual transition strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-lime-300 to-emerald-400"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border-2 border-lime-300/60 bg-[#101C18] px-3 py-1.5 font-mono text-xs font-bold text-lime-200">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === 'pt'
                  ? 'Projeto acadêmico — 2024'
                  : 'Academic Team Project — 2024'}
              </span>
            </div>

            <h2
              className="mt-4 text-2xl font-bold tracking-tight text-lime-200 sm:text-3xl"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              TADSgraça Adventure
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {locale === 'pt'
                ? 'Um jogo 2D desenvolvido em equipe com JavaScript, HTML5 Canvas, mapas em tiles, colisões, NPCs, inimigos, combate, câmera e interface de vida.'
                : 'A 2D game built as a team project with JavaScript, HTML5 Canvas, tile maps, collisions, NPCs, enemies, combat, camera tracking, and a health HUD.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowCredits((v) => !v)}
              aria-expanded={showCredits}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-lime-300/50 bg-[#101C18] px-3.5 py-2 font-mono text-xs font-semibold text-lime-200 hover:bg-lime-300 hover:text-slate-950 cursor-pointer"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Créditos da equipe' : 'Team Credits'}</span>
            </button>

            <a
              href={SITE_CONFIG.autoriaGameRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs font-medium text-slate-200 hover:border-lime-300/60 hover:text-lime-200"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Código no GitHub' : 'GitHub Code'}</span>
            </a>
          </div>
        </div>

        {/* Credits drawer/panel */}
        {showCredits && (
          <div
            role="region"
            aria-label={locale === 'pt' ? 'Créditos do projeto acadêmico' : 'Academic project credits'}
            className="mt-6 rounded-xl border-2 border-lime-300/40 bg-[#0E1722] p-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <h3 className="font-mono text-sm font-bold text-lime-200">
                {locale === 'pt'
                  ? 'Autores — Projeto Acadêmico UFRN (2024)'
                  : 'Authors — UFRN Academic Team Project (2024)'}
              </h3>
              <button
                type="button"
                onClick={() => setShowCredits(false)}
                aria-label={locale === 'pt' ? 'Fechar créditos' : 'Close credits'}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {TEAM_CREDITS.map((member) => (
                <div
                  key={member.name}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-3.5"
                >
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-lime-200 hover:underline"
                  >
                    <span>{member.name}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <p className="mt-1 text-xs text-slate-300">{member.role[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Retro Console Frame */}
        <div className="mt-8 rounded-2xl border-4 border-lime-300/60 bg-[#0C131C] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-5">
          {/* Console header bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-300" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-lime-300" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-slate-300">
                TADS-CONSOLE // CANVAS 500×350
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!activated && (
                <button
                  type="button"
                  onClick={() => {
                    setIframeError(false);
                    setActivated(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-lime-300 px-3.5 py-1.5 font-mono text-xs font-bold text-slate-950 hover:bg-lime-200 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{locale === 'pt' ? 'Jogar' : 'Play'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleFullscreen}
                disabled={!activated}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-lime-300/60 disabled:opacity-45 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Tela cheia' : 'Fullscreen'}</span>
              </button>

              <a
                href={SITE_CONFIG.autoriaGamePublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-lime-300/60 hover:text-lime-200"
              >
                <span>{locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Viewport container preserving aspect ratio */}
          <div
            ref={frameContainerRef}
            className="arcade-scanlines relative aspect-[16/11] w-full overflow-hidden rounded-xl border-2 border-slate-800 bg-[#050911] sm:aspect-[16/10]"
          >
            {!activated ? (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-lime-300/60 bg-lime-300/10 text-lime-200">
                  <Gamepad2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3
                  className="text-base text-lime-200 sm:text-lg"
                  style={{ fontFamily: 'var(--font-pixel)' }}
                >
                  {locale === 'pt' ? 'PRONTO PARA JOGAR?' : 'READY TO PLAY?'}
                </h3>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {locale === 'pt'
                    ? 'O jogo só é carregado após a sua interação, mantendo o áudio desligado até você escolher ativar.'
                    : 'The game loads only on demand, with audio muted until you explicitly enable it.'}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setIframeError(false);
                    setActivated(true);
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-lime-300 px-6 py-3 font-mono text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(224,248,120,0.28)] transition-transform hover:scale-[1.02] hover:bg-lime-200 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>{locale === 'pt' ? 'Ativar e Jogar Agora' : 'Launch Game Now'}</span>
                </button>
              </div>
            ) : iframeError ? (
              <div
                role="alert"
                className="flex h-full flex-col items-center justify-center p-6 text-center"
              >
                <AlertCircle className="h-10 w-10 text-amber-300" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-slate-100">
                  {locale === 'pt'
                    ? 'Não foi possível carregar o jogo incorporado'
                    : 'Could not load the embedded game'}
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-300">
                  {locale === 'pt'
                    ? 'Você pode abrir TADSgraça Adventure diretamente na página oficial do GitHub Pages.'
                    : 'You can launch TADSgraça Adventure directly on its official GitHub Pages URL.'}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={SITE_CONFIG.autoriaGamePublicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-lime-300 px-4 py-2.5 font-mono text-xs font-bold text-slate-950"
                  >
                    <span>{locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setIframeError(false)}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs text-slate-200 cursor-pointer"
                  >
                    {locale === 'pt' ? 'Tentar novamente' : 'Retry'}
                  </button>
                </div>
              </div>
            ) : isNearViewport ? (
              <iframe
                ref={iframeRef}
                src={SITE_CONFIG.autoriaGameEmbedUrl}
                title="TADSgraça Adventure — Jogo 2D interativo em HTML5 Canvas"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
                allow="fullscreen"
                onError={() => setIframeError(true)}
                className="h-full w-full border-0 bg-[#050911]"
              />
            ) : null}
          </div>

          {/* Controls legend below screen */}
          <div className="mt-4 grid gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 font-mono text-xs text-slate-300 sm:grid-cols-4">
            <div className="flex items-center gap-2">
              <kbd className="rounded border border-lime-300/40 bg-[#101C18] px-2 py-0.5 text-[11px] text-lime-200">
                ↑ ↓ ← →
              </kbd>
              <span>{locale === 'pt' ? 'Movimentação' : 'Movement'}</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="rounded border border-lime-300/40 bg-[#101C18] px-2 py-0.5 text-[11px] text-lime-200">
                Espaço
              </kbd>
              <span>{locale === 'pt' ? 'Ataque' : 'Attack'}</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="rounded border border-lime-300/40 bg-[#101C18] px-2 py-0.5 text-[11px] text-lime-200">
                Q
              </kbd>
              <span>{locale === 'pt' ? 'Interação / Diálogo' : 'Interact / Dialogue'}</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="rounded border border-lime-300/40 bg-[#101C18] px-2 py-0.5 text-[11px] text-lime-200">
                P / R
              </kbd>
              <span>{locale === 'pt' ? 'Pausa / Reiniciar' : 'Pause / Restart'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
