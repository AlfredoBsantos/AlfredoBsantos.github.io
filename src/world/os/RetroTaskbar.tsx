import {
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  FileCode2,
  FlaskConical,
  FolderKanban,
  Gamepad2,
  Globe,
  Layers,
  Mail,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../../components/BrandIcons';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import type { WorldRegionId } from '../types';
import type { OSWindowId, OSWindowState, OSWorldSettingsBridge } from './types';
import { OS_WINDOW_CONFIGS, REGION_LABELS } from './windowRegistry';

interface RetroTaskbarProps {
  worldContainerRef: RefObject<HTMLDivElement | null>;
  openList: OSWindowState[];
  activeWindowId: OSWindowId | null;
  startOpen: boolean;
  onToggleStart: () => void;
  onCloseStart: () => void;
  onOpenWindow: (id: OSWindowId, trigger?: HTMLElement | null) => void;
  onToggleTaskbarWindow: (id: OSWindowId) => void;
  onOpenCrtStation: () => void;
  settingsBridge: OSWorldSettingsBridge;
}

export function RetroTaskbar({
  worldContainerRef,
  openList,
  activeWindowId,
  startOpen,
  onToggleStart,
  onCloseStart,
  onOpenWindow,
  onToggleTaskbarWindow,
  onOpenCrtStation,
  settingsBridge,
}: RetroTaskbarProps) {
  const { locale, toggleLocale } = useLanguage();
  const regionLabelRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const [regionBadge, setRegionBadge] = useState<WorldRegionId>('sky-islands');

  useEffect(() => {
    if (regionLabelRef.current) {
      regionLabelRef.current.textContent = REGION_LABELS[regionBadge][locale];
    }
  }, [locale, regionBadge]);

  useEffect(() => {
    const root = worldContainerRef.current;
    if (!root || typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      return;
    }
    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-world-region]'));
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const targetEl = entry?.target as HTMLElement | undefined;
          const id =
            targetEl && typeof targetEl.getAttribute === 'function'
              ? targetEl.getAttribute('data-world-region')
              : null;
          if (id) ratios.set(id, entry.intersectionRatio ?? 0);
        }
        let bestId: WorldRegionId | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id as WorldRegionId;
          }
        }
        if (bestId && regionLabelRef.current) {
          // Update DOM text directly so scrolling regions causes zero extra WorldEngine renders
          regionLabelRef.current.textContent = REGION_LABELS[bestId][locale];
        }
      },
      { threshold: [0.1, 0.35, 0.65] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [locale, worldContainerRef]);

  useEffect(() => {
    if (!startOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        startButtonRef.current &&
        !startButtonRef.current.contains(target)
      ) {
        onCloseStart();
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [onCloseStart, startOpen]);

  const handleLaunch = (id: OSWindowId) => {
    onCloseStart();
    if (id === 'crt-game') {
      onOpenCrtStation();
      return;
    }
    onOpenWindow(id, startButtonRef.current);
  };

  const linkedinUrl = SITE_CONFIG.social.linkedinUrl;

  return (
    <>
      {startOpen && (
        <div
          ref={menuRef}
          id="alfredo-os-start-menu"
          role="dialog"
          aria-label={locale === 'pt' ? 'Menu principal ALFREDO.OS' : 'ALFREDO.OS main menu'}
          className="fixed bottom-[calc(48px+env(safe-area-inset-bottom))] left-2 z-[950] flex max-h-[calc(100dvh-76px-env(safe-area-inset-bottom))] w-[min(calc(100vw-16px),328px)] overflow-hidden rounded-[3px] border-2 border-[#3A659E] bg-[#0B162C] text-slate-100 shadow-2xl"
        >
          <div
            aria-hidden="true"
            className="flex w-8 shrink-0 items-end justify-center border-r border-[#1F3A60] bg-gradient-to-t from-[#0F2A4F] via-[#133A63] to-[#081326] py-3"
          >
            <span
              className="origin-center -rotate-90 whitespace-nowrap text-[9px] font-bold tracking-widest text-cyan-300"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              ALFREDO.OS
            </span>
          </div>

          <nav
            aria-label={locale === 'pt' ? 'Aplicativos do sistema' : 'System applications'}
            className="min-w-0 flex-1 overflow-y-auto p-1.5 text-xs"
          >
            <p className="px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-cyan-300/80 uppercase">
              {locale === 'pt' ? 'Identidade & Portfólio' : 'Identity & Portfolio'}
            </p>
            <StartMenuButton
              icon={<User className="h-3.5 w-3.5 text-emerald-300" />}
              label={locale === 'pt' ? 'Sobre mim' : 'About me'}
              onClick={() => handleLaunch('about')}
            />
            <StartMenuButton
              icon={<FolderKanban className="h-3.5 w-3.5 text-fuchsia-300" />}
              label={locale === 'pt' ? 'Projetos' : 'Projects'}
              onClick={() => handleLaunch('projects')}
            />
            <StartMenuButton
              icon={<Layers className="h-3.5 w-3.5 text-violet-300" />}
              label={locale === 'pt' ? 'Produtos' : 'Products'}
              onClick={() => handleLaunch('products')}
            />
            <StartMenuButton
              icon={<Briefcase className="h-3.5 w-3.5 text-amber-300" />}
              label={locale === 'pt' ? 'Trajetória' : 'Experience'}
              onClick={() => handleLaunch('experience')}
            />

            <div className="my-1.5 border-t border-slate-800" />
            <p className="px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-cyan-300/80 uppercase">
              {locale === 'pt' ? 'Labs & Estação CRT' : 'Labs & CRT Station'}
            </p>
            <StartMenuButton
              icon={<FlaskConical className="h-3.5 w-3.5 text-emerald-400" />}
              label="ML LAB"
              badge="Live"
              onClick={() => handleLaunch('ml-lab')}
            />
            <StartMenuButton
              icon={<Terminal className="h-3.5 w-3.5 text-sky-400" />}
              label="LOGSCOPE"
              badge="Tool"
              onClick={() => handleLaunch('logscope')}
            />
            <StartMenuButton
              icon={<Gamepad2 className="h-3.5 w-3.5 text-emerald-300" />}
              label="TADSgraça Adventure"
              badge="CRT"
              onClick={() => handleLaunch('crt-game')}
            />

            <div className="my-1.5 border-t border-slate-800" />
            <p className="px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-cyan-300/80 uppercase">
              {locale === 'pt' ? 'Contato & Sistema' : 'Contact & System'}
            </p>
            <StartMenuButton
              icon={<Mail className="h-3.5 w-3.5 text-sky-300" />}
              label={locale === 'pt' ? 'Contato' : 'Contact'}
              onClick={() => handleLaunch('contact')}
            />
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCloseStart}
              className="flex min-h-[36px] w-full items-center justify-between gap-2 rounded-[2px] px-2 py-1.5 text-left text-slate-200 hover:bg-cyan-500/20 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <Github className="h-3.5 w-3.5 text-slate-300" />
                <span>GitHub</span>
              </span>
              <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
            </a>

            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onCloseStart}
                className="flex min-h-[36px] w-full items-center justify-between gap-2 rounded-[2px] px-2 py-1.5 text-left text-slate-200 hover:bg-cyan-500/20 hover:text-white"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                  <span>LinkedIn</span>
                </span>
                <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </a>
            ) : (
              <div
                title={
                  locale === 'pt'
                    ? 'URL do LinkedIn não configurada em VITE_LINKEDIN_URL'
                    : 'LinkedIn URL not configured in VITE_LINKEDIN_URL'
                }
                className="flex min-h-[36px] w-full items-center justify-between gap-2 rounded-[2px] px-2 py-1.5 text-slate-500"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-3.5 w-3.5 text-slate-500" />
                  <span>LinkedIn</span>
                </span>
                <span className="rounded border border-slate-700 px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                  {locale === 'pt' ? 'Em breve' : 'Soon'}
                </span>
              </div>
            )}

            <StartMenuButton
              icon={<SlidersHorizontal className="h-3.5 w-3.5 text-cyan-300" />}
              label={locale === 'pt' ? 'Configurações' : 'Settings'}
              onClick={() => handleLaunch('settings')}
            />
          </nav>
        </div>
      )}

      <footer
        data-os-taskbar="true"
        aria-label={locale === 'pt' ? 'Barra de tarefas ALFREDO.OS' : 'ALFREDO.OS Taskbar'}
        className="fixed inset-x-0 bottom-0 z-[900] border-t-2 border-[#3A659E] bg-[#0B162C] pb-[env(safe-area-inset-bottom)] text-slate-100 shadow-[0_-4px_20px_rgba(4,8,18,0.65)]"
      >
        <div className="flex h-11 items-center gap-1.5 px-2">
          <button
            ref={startButtonRef}
            type="button"
            data-testid="os-start-button"
            aria-expanded={startOpen}
            aria-controls="alfredo-os-start-menu"
            onClick={onToggleStart}
            className={`flex h-8 shrink-0 items-center gap-1.5 rounded-[2px] border-2 px-2.5 text-[10px] font-bold tracking-wider uppercase cursor-pointer ${
              startOpen
                ? 'border-cyan-300 bg-[#1B4275] text-white'
                : 'border-[#4C78B8] bg-[#13294D] text-cyan-200 hover:bg-[#1A3866]'
            }`}
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            <Code2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>START</span>
          </button>

          <div className="hidden items-center gap-1 border-l border-slate-700/80 pl-1.5 lg:flex">
            <QuickLaunchChip
              label={locale === 'pt' ? 'Sobre' : 'About'}
              onClick={(e) => onOpenWindow('about', e.currentTarget)}
            />
            <QuickLaunchChip
              label={locale === 'pt' ? 'Projetos' : 'Projects'}
              onClick={(e) => onOpenWindow('projects', e.currentTarget)}
            />
            <QuickLaunchChip
              label="ML LAB"
              onClick={(e) => onOpenWindow('ml-lab', e.currentTarget)}
            />
            <QuickLaunchChip
              label="LOGSCOPE"
              onClick={(e) => onOpenWindow('logscope', e.currentTarget)}
            />
            <QuickLaunchChip label="CRT" onClick={onOpenCrtStation} />
          </div>

          <div
            role="list"
            aria-label={locale === 'pt' ? 'Janelas abertas' : 'Open windows'}
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto border-l border-slate-700/80 pl-1.5"
          >
            {openList.map((win) => {
              const cfg = OS_WINDOW_CONFIGS[win.id];
              const isFocused = activeWindowId === win.id && !win.isMinimized;
              return (
                <button
                  key={win.id}
                  type="button"
                  role="listitem"
                  data-os-taskbar-window={win.id}
                  data-os-minimized={win.isMinimized ? 'true' : 'false'}
                  onClick={() => onToggleTaskbarWindow(win.id)}
                  className={`flex h-8 max-w-[148px] shrink-0 items-center gap-1.5 rounded-[2px] border px-2 text-left font-mono text-[11px] cursor-pointer ${
                    isFocused
                      ? 'border-cyan-400 bg-[#1B3A66] font-semibold text-white'
                      : win.isMinimized
                        ? 'border-slate-700 bg-slate-900/70 text-slate-400'
                        : 'border-slate-600 bg-slate-800/80 text-slate-200 hover:bg-slate-700/80'
                  }`}
                >
                  <FileCode2 className="h-3 w-3 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span className="truncate">{cfg.shortLabel[locale]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1 border-l border-slate-700/80 pl-1.5">
            <span
              ref={regionLabelRef}
              data-os-active-region="true"
              onClick={() => setRegionBadge('sky-islands')}
              className="hidden rounded border border-cyan-500/30 bg-slate-950/90 px-2 py-1 font-mono text-[10px] font-semibold tracking-wide text-cyan-300 md:inline-block"
            >
              {REGION_LABELS[regionBadge][locale]}
            </span>

            <button
              type="button"
              onClick={settingsBridge.onToggleAmbient}
              aria-label={
                locale === 'pt'
                  ? `Animações ambientais: ${settingsBridge.ambientEnabled ? 'ON' : 'OFF'}`
                  : `Ambient animations: ${settingsBridge.ambientEnabled ? 'ON' : 'OFF'}`
              }
              title={
                locale === 'pt'
                  ? `Ambient: ${settingsBridge.ambientEnabled ? 'ON' : 'OFF'}`
                  : `Ambient: ${settingsBridge.ambientEnabled ? 'ON' : 'OFF'}`
              }
              className={`flex h-8 w-8 items-center justify-center rounded-[2px] border cursor-pointer ${
                settingsBridge.ambientEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-700 bg-slate-900 text-slate-400'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => onOpenWindow('settings', e.currentTarget)}
              aria-label={locale === 'pt' ? 'Abrir configurações' : 'Open settings'}
              title={locale === 'pt' ? 'Configurações' : 'Settings'}
              className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-slate-600 bg-slate-900 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-testid="os-locale-toggle"
              onClick={toggleLocale}
              aria-label={
                locale === 'pt'
                  ? 'PT-BR — Alterar idioma para inglês'
                  : 'EN — Switch language to Portuguese'
              }
              className="flex h-8 shrink-0 items-center gap-1 rounded-[2px] border border-slate-600 bg-slate-900 px-2 font-mono text-[10px] font-bold text-slate-100 hover:border-cyan-400/60 cursor-pointer"
            >
              <Globe className="h-3 w-3 text-cyan-300" aria-hidden="true" />
              <span>{locale === 'pt' ? 'PT-BR' : 'EN'}</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

function StartMenuButton({
  icon,
  label,
  badge,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  badge?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[36px] w-full items-center justify-between gap-2 rounded-[2px] px-2 py-1.5 text-left text-slate-200 hover:bg-cyan-500/20 hover:text-white cursor-pointer"
    >
      <span className="flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </span>
      {badge && (
        <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300">
          {badge}
        </span>
      )}
    </button>
  );
}

function QuickLaunchChip({
  label,
  onClick,
}: {
  label: string;
  onClick: (e: ReactMouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-7 rounded-[2px] border border-slate-700 bg-slate-900/90 px-2 font-mono text-[10px] text-slate-300 hover:border-cyan-400/60 hover:text-white cursor-pointer"
    >
      {label}
    </button>
  );
}
