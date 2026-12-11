import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { OSWindowConfig, OSWindowState, OSWindowVariant } from './types';

interface RetroOSWindowProps {
  config: OSWindowConfig;
  state: OSWindowState;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
  children: ReactNode;
}

const VARIANT_THEME: Record<
  OSWindowVariant,
  {
    shell: string;
    header: string;
    headerText: string;
    btn: string;
    body: string;
  }
> = {
  nature: {
    shell: 'bg-[#F5F2E4] text-slate-900 border-2 border-[#787158] retro-bevel-nature',
    header: 'bg-[#1D4B43] text-[#F5F2E4] border-b-2 border-[#0F2C27]',
    headerText: 'text-[#F5F2E4]',
    btn: 'border border-[#D6CFB4] bg-[#2D695E] text-[#F5F2E4] hover:bg-[#3A8476]',
    body: 'bg-[#091221] text-slate-100',
  },
  roots: {
    shell: 'bg-[#0B161B] text-[#E6F1F2] border-2 border-[#25444D] retro-bevel-roots',
    header: 'bg-[#10252C] text-[#7FE0CC] border-b-2 border-[#25444D]',
    headerText: 'text-[#A5F3FC]',
    btn: 'border border-[#2D5560] bg-[#16343D] text-[#CCFBF1] hover:bg-[#1E4753]',
    body: 'bg-[#091318] text-slate-100',
  },
  cyber: {
    shell: 'bg-[#081020] text-[#E2EEF9] border-2 border-[#1F3A5E] retro-bevel-cyber',
    header: 'bg-[#0F1E3A] text-[#7DD3FC] border-b-2 border-[#1E3A63]',
    headerText: 'text-[#BAE6FD]',
    btn: 'border border-[#2B5082] bg-[#15284A] text-[#E0F2FE] hover:bg-[#1E3A6A]',
    body: 'bg-[#070B14] text-slate-100',
  },
};

export function RetroOSWindow({
  config,
  state,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: RetroOSWindowProps) {
  const { locale } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const dragOriginRef = useRef<{
    startX: number;
    startY: number;
    winX: number;
    winY: number;
  } | null>(null);

  useEffect(() => {
    if (state.isOpen && !state.isMinimized && isActive) {
      dialogRef.current?.focus({ preventScroll: true });
    }
  }, [state.isOpen, state.isMinimized, isActive]);

  if (!state.isOpen || state.isMinimized) {
    return null;
  }

  const theme = VARIANT_THEME[config.variant];
  const title = config.title[locale];
  const titleId = `os-window-title-${config.id}`;

  const handleTitlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    if (typeof window === 'undefined' || window.innerWidth < 768 || state.isMaximized) return;

    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      winX: state.x,
      winY: state.y,
    };

    const handleMove = (ev: PointerEvent) => {
      const origin = dragOriginRef.current;
      if (!origin) return;
      onMove(origin.winX + (ev.clientX - origin.startX), origin.winY + (ev.clientY - origin.startY));
    };

    const handleUp = () => {
      dragOriginRef.current = null;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      data-os-window={config.id}
      data-os-active={isActive ? 'true' : 'false'}
      onPointerDown={onFocus}
      style={
        {
          zIndex: state.zIndex,
          contain: 'layout paint',
          '--os-x': `${state.x}px`,
          '--os-y': `${state.y}px`,
          '--os-w': `${state.width}px`,
          '--os-h': `${state.height}px`,
        } as React.CSSProperties
      }
      className={`fixed flex flex-col overflow-hidden rounded-[4px] outline-none ${
        state.isMaximized
          ? 'inset-x-2 top-2 bottom-[54px] md:inset-x-4 md:top-3 md:bottom-[56px]'
          : 'inset-x-2 top-2 max-h-[calc(100dvh-64px-env(safe-area-inset-bottom))] md:inset-x-auto md:top-[var(--os-y)] md:left-[var(--os-x)] md:w-[var(--os-w)] md:max-h-[calc(100dvh-68px)]'
      } ${theme.shell} ${isActive ? 'ring-2 ring-cyan-400/70' : 'opacity-95'}`}
    >
      <div
        onPointerDown={handleTitlePointerDown}
        className={`flex shrink-0 items-center justify-between gap-2 px-2.5 py-1.5 select-none md:cursor-move ${theme.header}`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 shrink-0 border border-white/60 bg-cyan-400"
          />
          <h2
            id={titleId}
            className={`truncate text-[10px] tracking-wider uppercase sm:text-[11px] ${theme.headerText}`}
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            {title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onMinimize}
            aria-label={locale === 'pt' ? `Minimizar ${title}` : `Minimize ${title}`}
            className={`flex h-7 w-7 items-center justify-center rounded-[2px] cursor-pointer ${theme.btn}`}
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={
              state.isMaximized
                ? locale === 'pt'
                  ? `Restaurar tamanho ${title}`
                  : `Restore size ${title}`
                : locale === 'pt'
                  ? `Maximizar ${title}`
                  : `Maximize ${title}`
            }
            className={`hidden h-7 w-7 items-center justify-center rounded-[2px] cursor-pointer md:flex ${theme.btn}`}
          >
            {state.isMaximized ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'pt' ? `Fechar ${title}` : `Close ${title}`}
            className={`flex h-7 w-7 items-center justify-center rounded-[2px] cursor-pointer ${theme.btn}`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className={`os-section-embed min-h-0 flex-1 overflow-x-hidden overflow-y-auto ${theme.body}`}
        style={state.isMaximized ? undefined : { maxHeight: `${state.height}px` }}
      >
        {children}
      </div>
    </div>
  );
}
