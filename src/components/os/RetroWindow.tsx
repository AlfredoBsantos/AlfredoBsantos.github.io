import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';

export type WindowVariant = 'nature' | 'roots' | 'cyber';

interface RetroWindowProps {
  title: string;
  children: ReactNode;
  variant?: WindowVariant;
  className?: string;
  bodyClassName?: string;
  collapsible?: boolean;
  expandable?: boolean;
  onClose?: () => void;
  id?: string;
}

const VARIANT_STYLES: Record<
  WindowVariant,
  {
    shell: string;
    bar: string;
    ctrl: string;
    body: string;
  }
> = {
  nature: {
    shell: 'border-2 border-[#3E5D41] bg-[#F4F3E6]/95 text-[#18281C] retro-bevel-nature',
    bar: 'bg-[#567E59] text-[#F4F3E6] border-b-2 border-[#3E5D41]',
    ctrl: 'border border-[#273C29] bg-[#EAE8D6] text-[#18281C] hover:bg-white',
    body: 'text-[#18281C]',
  },
  roots: {
    shell: 'border-2 border-[#4F806E] bg-[#131F28]/92 text-[#EAF4F6] retro-bevel-roots',
    bar: 'bg-[#294D45] text-[#EAF4F6] border-b-2 border-[#4F806E]',
    ctrl: 'border border-[#10201C] bg-[#1C303D] text-[#EAF4F6] hover:bg-[#294D60]',
    body: 'text-[#EAF4F6]',
  },
  cyber: {
    shell: 'border-2 border-sky-400/75 bg-[#0A1324]/92 text-slate-100 retro-bevel-cyber',
    bar: 'bg-[#173056] text-sky-100 border-b-2 border-sky-400/60',
    ctrl: 'border border-sky-400/50 bg-[#0E1E38] text-sky-100 hover:bg-sky-400 hover:text-slate-950',
    body: 'text-slate-100',
  },
};

export function RetroWindow({
  title,
  children,
  variant = 'nature',
  className = '',
  bodyClassName = '',
  collapsible = true,
  expandable = false,
  onClose,
  id,
}: RetroWindowProps) {
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      id={id}
      className={`overflow-hidden transition-all ${styles.shell} ${
        expanded ? 'ring-2 ring-sky-400/70' : ''
      } ${className}`}
    >
      <div className={`flex items-center justify-between gap-2 px-3 py-2 ${styles.bar}`}>
        <span
          className="truncate text-[10px] tracking-wide uppercase sm:text-[11px]"
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          {title}
        </span>

        <div className="flex shrink-0 items-center gap-1.5">
          {collapsible && (
            <button
              type="button"
              onClick={() => setMinimized((v) => !v)}
              aria-expanded={!minimized}
              aria-label={minimized ? `Restaurar ${title}` : `Minimizar ${title}`}
              className={`flex h-5 w-5 items-center justify-center cursor-pointer transition-colors ${styles.ctrl}`}
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {expandable && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-pressed={expanded}
              aria-label={expanded ? `Tamanho padrão ${title}` : `Expandir ${title}`}
              className={`flex h-5 w-5 items-center justify-center cursor-pointer transition-colors ${styles.ctrl}`}
            >
              {expanded ? (
                <Minimize2 className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Fechar ${title}`}
              className={`flex h-5 w-5 items-center justify-center cursor-pointer transition-colors ${styles.ctrl}`}
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {!minimized && (
        <div className={`p-4 sm:p-6 ${styles.body} ${bodyClassName}`}>{children}</div>
      )}
    </div>
  );
}
