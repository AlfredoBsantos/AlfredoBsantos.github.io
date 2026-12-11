import {
  AlertCircle,
  ExternalLink,
  Gamepad2,
  Loader2,
  Maximize2,
  Power,
  PowerOff,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import type { WorldAssetNode } from './types';

const VIRTUAL_W = 780;
const VIRTUAL_H = 560;

export function CRTStationEmbed({
  node,
  ambientEnabled = true,
}: {
  node: WorldAssetNode;
  ambientEnabled?: boolean;
}) {
  const slotRef = useRef<HTMLDivElement>(null);
  const { locale } = useLanguage();
  const [poweredOn, setPoweredOn] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [booting, setBooting] = useState(false);
  const [embedSrc, setEmbedSrc] = useState<string>(SITE_CONFIG.autoriaGameEmbedUrl);
  const [scale, setScale] = useState({ x: 0.4, y: 0.4 });

  useEffect(() => {
    if (!poweredOn || !embedSrc.startsWith('/') || typeof window === 'undefined' || typeof window.fetch !== 'function') {
      return;
    }
    let cancelled = false;
    window
      .fetch(embedSrc, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled && res.status === 404 && SITE_CONFIG.autoriaGamePublicUrl) {
          setEmbedSrc(SITE_CONFIG.autoriaGamePublicUrl);
        }
      })
      .catch(() => {
        // Preserve current embedSrc; iframe onError handles offline fallback
      });
    return () => {
      cancelled = true;
    };
  }, [embedSrc, poweredOn]);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setScale({
          x: rect.width / VIRTUAL_W,
          y: rect.height / VIRTUAL_H,
        });
      }
    };

    updateScale();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateScale);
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
    const target = slotRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  return (
    <>
      {/* Layer 1 (z-10): Interactive real game cavity aligned behind the transparent CRT bezel */}
      <div
        ref={slotRef}
        data-testid="crt-screen-cavity"
        className="pointer-events-auto absolute z-10 overflow-hidden bg-[#061318]/45"
        style={{
          left: '19.7%',
          top: '17.8%',
          width: '63.9%',
          height: '46.3%',
          borderRadius: '6% / 8%',
        }}
      >
        {!poweredOn ? (
          <button
            type="button"
            onClick={handlePowerToggle}
            title={node.label}
            aria-label={
              locale === 'pt'
                ? 'Ativar e Jogar Agora — TADSgraça Adventure'
                : 'Power on and play TADSgraça Adventure'
            }
            data-action-id={node.actionId ?? 'crt-game'}
            className="group flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 bg-[#07161E]/45 p-3 text-center transition-colors hover:bg-[#07161E]/65 focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            <span className="inline-flex items-center gap-1.5 border border-[#EBD98B] bg-[#18281C]/92 px-3 py-1.5 font-mono text-[11px] font-bold text-[#EBD98B] shadow-lg transition-transform group-hover:scale-105 sm:text-xs">
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Ligar & Jogar' : 'Power On'}</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-cyan-200 drop-shadow">
              <Gamepad2 className="h-3 w-3" aria-hidden="true" />
              <span>TADSgraça Adventure</span>
            </span>
          </button>
        ) : iframeError ? (
          <div
            role="alert"
            className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#09131C] p-3 text-center text-[#F4F3E6]"
          >
            <AlertCircle className="h-5 w-5 text-amber-300" aria-hidden="true" />
            <span className="font-mono text-[11px]">
              {locale === 'pt' ? 'Falha ao carregar o jogo' : 'Failed to load game'}
            </span>
            <a
              href={SITE_CONFIG.autoriaGamePublicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-sky-300 underline"
            >
              {locale === 'pt' ? 'Abrir em nova guia' : 'Open in new tab'}
            </a>
          </div>
        ) : (
          <div className="relative h-full w-full overflow-hidden bg-[#081018]">
            {!iframeLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#09131C]/90 text-[#EBD98B]">
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span className="mt-1 font-mono text-[10px]">
                  {locale === 'pt' ? 'Inicializando...' : 'Booting...'}
                </span>
              </div>
            )}
            <div
              style={{
                width: `${VIRTUAL_W}px`,
                height: `${VIRTUAL_H}px`,
                transform: `scale(${scale.x}, ${scale.y})`,
                transformOrigin: 'top left',
              }}
              className="relative overflow-hidden bg-[#081018]"
            >
              <iframe
                src={embedSrc}
                title="TADSgraça Adventure — Jogo 2D interativo em HTML5 Canvas"
                loading="eager"
                sandbox="allow-scripts allow-same-origin"
                allow="fullscreen"
                onLoad={() => setIframeLoaded(true)}
                onError={() => setIframeError(true)}
                className="block h-full w-full border-0 bg-[#081018]"
              />
            </div>
            <div
              aria-hidden="true"
              className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-55"
            />
            {ambientEnabled && (
              <div
                aria-hidden="true"
                data-ambient-crt-reflection="true"
                className="world-ambient-crt-sheen world-ambient-anim world-ambient-fx pointer-events-none absolute inset-y-0 left-0 z-[22] w-2/5 bg-gradient-to-r from-transparent via-cyan-100/20 to-transparent"
              />
            )}
            {booting && (
              <div
                aria-hidden="true"
                className="animate-crt-boot pointer-events-none absolute inset-0 z-30"
              />
            )}
          </div>
        )}
      </div>

      {/* Layer 2 (z-20): Physical CRT bezel & vines with real alpha=0 screen cavity */}
      <img
        src={node.src}
        alt=""
        aria-hidden="true"
        width={node.naturalWidth}
        height={node.naturalHeight}
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        draggable={false}
        className="pointer-events-none relative z-20 block h-auto w-full select-none [image-rendering:pixelated]"
      />

      {/* Layer 3 (z-30): Compact power-on control bar on CRT lower housing */}
      {poweredOn && (
        <div className="pointer-events-auto absolute inset-x-[6%] bottom-[1%] z-30 flex items-center justify-center gap-1.5 whitespace-nowrap border border-[#3E5D41] bg-[#18281C]/95 px-2 py-0.5 font-mono text-[9px] text-[#EBD98B] shadow-lg sm:inset-x-auto sm:right-[8%] sm:bottom-[7.5%] sm:text-[10px]">
          <button
            type="button"
            onClick={handleFullscreen}
            className="inline-flex cursor-pointer items-center gap-1 hover:text-white"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Tela cheia' : 'Fullscreen'}</span>
          </button>
          <span aria-hidden="true" className="text-[#567E59]">|</span>
          <a
            href={SITE_CONFIG.autoriaGamePublicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <span>{locale === 'pt' ? 'Nova guia' : 'New tab'}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <span aria-hidden="true" className="text-[#567E59]">|</span>
          <button
            type="button"
            onClick={handlePowerToggle}
            className="inline-flex cursor-pointer items-center gap-1 text-amber-300 hover:text-white"
          >
            <PowerOff className="h-3 w-3" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Desligar' : 'Power Off'}</span>
          </button>
        </div>
      )}
    </>
  );
}