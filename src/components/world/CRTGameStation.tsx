import {
  AlertCircle,
  ExternalLink,
  Gamepad2,
  Loader2,
  Maximize2,
  Power,
  PowerOff,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { GithubIcon } from '../BrandIcons';
import { RetroWindow } from '../os/RetroWindow';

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

const FIREFLIES = [
  { kind: 'yellow', left: '12%', top: '76%', size: 22, dur: '6.8s', delay: '0s' },
  { kind: 'green', left: '24%', top: '82%', size: 18, dur: '7.6s', delay: '1.2s' },
  { kind: 'yellow', left: '68%', top: '79%', size: 20, dur: '8.2s', delay: '0.6s' },
  { kind: 'green', left: '79%', top: '71%', size: 16, dur: '6.4s', delay: '2.1s' },
  { kind: 'yellow', left: '86%', top: '84%', size: 22, dur: '7.2s', delay: '1.7s' },
  { kind: 'green', left: '17%', top: '66%', size: 15, dur: '9.0s', delay: '2.8s' },
];

export function CRTGameStation() {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const gameSlotRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [isNearViewport, setIsNearViewport] = useState(false);
  const [poweredOn, setPoweredOn] = useState(false);
  const [booting, setBooting] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  // Determine safe postMessage target origin
  const getAllowedOrigin = () => {
    try {
      return new URL(SITE_CONFIG.autoriaGameEmbedUrl, window.location.origin).origin;
    } catch {
      return window.location.origin;
    }
  };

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
        } else if (poweredOn && iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            { type: 'AUTORIA_PAUSE' },
            getAllowedOrigin()
          );
        }
      },
      { rootMargin: '220px 0px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [poweredOn]);

  const handlePowerToggle = () => {
    if (poweredOn) {
      setPoweredOn(false);
      setBooting(false);
      setIframeLoaded(false);
      return;
    }
    setIframeError(false);
    setIframeLoaded(false);
    setBooting(true);
    setPoweredOn(true);
    window.setTimeout(() => setBooting(false), 520);
  };

  const handleFullscreen = () => {
    const target = gameSlotRef.current;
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
      className="relative overflow-hidden bg-gradient-to-b from-[#58A9E6] via-[#68B262] to-[#466436] py-10 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RetroWindow
          title={
            locale === 'pt'
              ? 'THE SURFACE // CRT GAME STATION — TADSgraça Adventure'
              : 'THE SURFACE // CRT GAME STATION — TADSgraça Adventure'
          }
          variant="nature"
        >
          {/* Full-bleed Approved CRT Artwork with Embedded Real Game + Foreground Foliage */}
          <div className="relative mx-auto w-full max-w-4xl overflow-hidden border-2 border-[#3E5D41] bg-[#54A9E9] shadow-xl">
            <div className="relative aspect-[4/3] w-full">
              {/* Layer 1: Approved CRT scene artwork */}
              <img
                src="/assets/world/surface/crt-scene.webp"
                alt={
                  locale === 'pt'
                    ? 'Monitor CRT antigo coberto por vegetação e flores em um gramado iluminado'
                    : 'Vintage CRT computer monitor covered with vines and wildflowers on a sunlit meadow'
                }
                loading="lazy"
                width={1024}
                height={768}
                className="block h-full w-full object-cover"
              />

              {/* Layer 2: Interactive real game screen fitted inside tilted CRT bezel */}
              <div
                ref={gameSlotRef}
                className="absolute overflow-hidden rounded-[10px]"
                style={{
                  left: '35.8%',
                  top: '35.2%',
                  width: '24.4%',
                  height: '27.6%',
                  transform: 'rotate(-1.4deg) skewX(-1.8deg)',
                  backgroundColor: poweredOn ? '#081018' : 'transparent',
                }}
              >
                {!poweredOn ? (
                  <button
                    type="button"
                    onClick={handlePowerToggle}
                    aria-label={
                      locale === 'pt'
                        ? 'Ativar e Jogar Agora — TADSgraça Adventure'
                        : 'Power on and play TADSgraça Adventure'
                    }
                    className="group flex h-full w-full flex-col items-center justify-center bg-[#091822]/25 p-2 text-center transition-colors hover:bg-[#091822]/45 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#EBD98B] bg-[#18281C]/90 px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#EBD98B] shadow-lg transition-transform group-hover:scale-105 sm:text-xs">
                      <Power className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{locale === 'pt' ? 'Ligar & Jogar' : 'Power On'}</span>
                    </span>
                  </button>
                ) : iframeError ? (
                  <div
                    role="alert"
                    className="flex h-full w-full flex-col items-center justify-center bg-[#09131C] p-2 text-center text-[#F4F3E6]"
                  >
                    <AlertCircle className="h-5 w-5 text-amber-300" aria-hidden="true" />
                    <span className="mt-1 font-mono text-[10px]">
                      {locale === 'pt' ? 'Falha ao carregar' : 'Load error'}
                    </span>
                    <a
                      href={SITE_CONFIG.autoriaGamePublicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 underline font-mono text-[10px] text-sky-300"
                    >
                      {locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}
                    </a>
                  </div>
                ) : isNearViewport ? (
                  <>
                    {!iframeLoaded && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#09131C]/90 text-[#EBD98B]">
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        <span className="mt-1 font-mono text-[10px]">
                          {locale === 'pt' ? 'Inicializando...' : 'Booting...'}
                        </span>
                      </div>
                    )}
                    <iframe
                      ref={iframeRef}
                      src={SITE_CONFIG.autoriaGameEmbedUrl}
                      title="TADSgraça Adventure — Jogo 2D interativo em HTML5 Canvas"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                      allow="fullscreen"
                      onLoad={() => setIframeLoaded(true)}
                      onError={() => setIframeError(true)}
                      className="h-full w-full border-0 bg-[#081018]"
                    />
                  </>
                ) : null}

                {/* Layer 3: Subtle CRT scanlines + power-on flash (never blocks clicks) */}
                {poweredOn && (
                  <div
                    aria-hidden="true"
                    className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-60"
                  />
                )}
                {booting && (
                  <div
                    aria-hidden="true"
                    className="animate-crt-boot pointer-events-none absolute inset-0 z-30"
                  />
                )}
              </div>

              {/* Layer 4: Foreground foliage overlapping CRT bezel (pointer-events-none!) */}
              <img
                src="/assets/world/surface/crt-foreground.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={1024}
                height={768}
                className="pointer-events-none absolute inset-0 z-30 h-full w-full object-cover"
              />

              {/* Layer 5: Subtle independent yellow & green fireflies over the meadow */}
              {FIREFLIES.map((ff, idx) => (
                <img
                  key={idx}
                  src={
                    ff.kind === 'yellow'
                      ? '/assets/world/surface/firefly-yellow.png'
                      : '/assets/world/surface/firefly-green.png'
                  }
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  style={
                    {
                      left: ff.left,
                      top: ff.top,
                      width: `${ff.size}px`,
                      ['--ff-dur' as string]: ff.dur,
                      ['--ff-delay' as string]: ff.delay,
                    } as React.CSSProperties
                  }
                  className="animate-firefly pointer-events-none absolute z-30 mix-blend-screen"
                />
              ))}
            </div>
          </div>

          {/* Controls, Action Bar & Team Credits below the CRT artwork */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 border border-[#3E5D41] bg-[#EBD98B] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#18281C]">
                <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {locale === 'pt'
                    ? 'Projeto acadêmico em equipe — UFRN (2024)'
                    : 'Academic Team Project — UFRN (2024)'}
                </span>
              </div>
              <h2
                className="mt-2 text-base font-bold text-[#18281C] sm:text-lg"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                TADSgraça Adventure
              </h2>
              <p className="mt-1.5 text-sm text-[#2A3F2E]">
                {locale === 'pt'
                  ? 'Um jogo 2D desenvolvido em equipe com JavaScript, HTML5 Canvas, mapas em tiles, colisões, NPCs, inimigos, combate, câmera e interface de vida.'
                  : 'A 2D game built as a team project with JavaScript, HTML5 Canvas, tile maps, collisions, NPCs, enemies, combat, camera tracking, and a health HUD.'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-[#18281C]">
                <span className="border border-[#567E59] bg-[#EAE8D6] px-2 py-0.5">↑ ↓ ← → {locale === 'pt' ? 'Mover' : 'Move'}</span>
                <span className="border border-[#567E59] bg-[#EAE8D6] px-2 py-0.5">{locale === 'pt' ? 'Espaço: Ataque' : 'Space: Attack'}</span>
                <span className="border border-[#567E59] bg-[#EAE8D6] px-2 py-0.5">Q: {locale === 'pt' ? 'Diálogo' : 'Dialogue'}</span>
                <span className="border border-[#567E59] bg-[#EAE8D6] px-2 py-0.5">P / R: {locale === 'pt' ? 'Pausa / Reiniciar' : 'Pause / Restart'}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={handlePowerToggle}
                className="inline-flex items-center gap-1.5 border-2 border-[#273C29] bg-[#3B6B44] px-3.5 py-2 font-mono text-xs font-bold text-[#F4F3E6] hover:bg-[#2F5737] cursor-pointer"
              >
                {poweredOn ? (
                  <>
                    <PowerOff className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{locale === 'pt' ? 'Desligar CRT' : 'Power Off'}</span>
                  </>
                ) : (
                  <>
                    <Power className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{locale === 'pt' ? 'Ativar e Jogar Agora' : 'Launch Game Now'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleFullscreen}
                disabled={!poweredOn}
                className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3 py-2 font-mono text-xs font-bold text-[#18281C] hover:bg-white disabled:opacity-45 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Tela cheia' : 'Fullscreen'}</span>
              </button>

              <a
                href={SITE_CONFIG.autoriaGamePublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3 py-2 font-mono text-xs font-bold text-[#18281C] hover:bg-white"
              >
                <span>{locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setShowCredits((v) => !v)}
                aria-expanded={showCredits}
                className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3 py-2 font-mono text-xs font-bold text-[#18281C] hover:bg-white cursor-pointer"
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Créditos da equipe' : 'Team Credits'}</span>
              </button>

              <a
                href={SITE_CONFIG.autoriaGameRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3 py-2 font-mono text-xs font-bold text-[#18281C] hover:bg-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {showCredits && (
            <div
              role="region"
              aria-label={locale === 'pt' ? 'Créditos do projeto acadêmico' : 'Academic project credits'}
              className="mt-4 border-2 border-[#3E5D41] bg-[#EAE8D6] p-4"
            >
              <div className="flex items-center justify-between border-b border-[#B9B69E] pb-2">
                <h3 className="font-mono text-xs font-bold text-[#18281C]">
                  {locale === 'pt'
                    ? 'Autores — Projeto Acadêmico UFRN (2024)'
                    : 'Authors — UFRN Academic Team Project (2024)'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowCredits(false)}
                  aria-label={locale === 'pt' ? 'Fechar créditos' : 'Close credits'}
                  className="p-1 text-[#18281C] hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {TEAM_CREDITS.map((member) => (
                  <div key={member.name} className="border border-[#9AA692] bg-[#F4F3E6] p-3">
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#2F5737] hover:underline"
                    >
                      <span>{member.name}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-xs text-[#2B3D2F]">{member.role[locale]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </RetroWindow>
      </div>
    </section>
  );
}
