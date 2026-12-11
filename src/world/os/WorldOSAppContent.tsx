import { Compass, ExternalLink, Gamepad2, Globe, SlidersHorizontal, Sparkles } from 'lucide-react';
import { AboutSection } from '../../components/AboutSection';
import { ContactSection } from '../../components/ContactSection';
import { ExperienceSection } from '../../components/ExperienceSection';
import { LogScopeLab } from '../../components/LogScopeLab';
import { MLLabSection } from '../../components/MLLabSection';
import { ProductsSection } from '../../components/ProductsSection';
import { ProjectsSection } from '../../components/ProjectsSection';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import type { WorldRegionId } from '../types';
import type { OSWindowId, OSWorldSettingsBridge } from './types';
import { REGION_LABELS } from './windowRegistry';
import { WorldOSWelcomeContent } from './WorldOSWelcomeContent';

interface WorldOSAppContentProps {
  windowId: OSWindowId;
  onExploreWelcome: () => void;
  onOpenApp: (id: OSWindowId) => void;
  onScrollToRegion: (regionId: WorldRegionId) => void;
  settingsBridge: OSWorldSettingsBridge;
}

export function WorldOSAppContent({
  windowId,
  onExploreWelcome,
  onOpenApp,
  onScrollToRegion,
  settingsBridge,
}: WorldOSAppContentProps) {
  const { locale, toggleLocale } = useLanguage();

  switch (windowId) {
    case 'welcome':
      return <WorldOSWelcomeContent onExplore={onExploreWelcome} onOpenApp={onOpenApp} />;
    case 'about':
      return <AboutSection />;
    case 'projects':
      return <ProjectsSection />;
    case 'products':
      return <ProductsSection />;
    case 'ml-lab':
      return <MLLabSection />;
    case 'logscope':
      return (
        <div className="p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-200">
            <span>
              {locale === 'pt'
                ? 'Ferramenta interativa real rodando no navegador.'
                : 'Real browser-based interactive log analyzer.'}
            </span>
            <a
              href="/logscope"
              className="inline-flex items-center gap-1 font-mono font-semibold text-cyan-300 underline hover:text-cyan-200"
            >
              <span>/logscope</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <LogScopeLab />
        </div>
      );
    case 'experience':
      return <ExperienceSection />;
    case 'contact':
      return <ContactSection />;
    case 'crt-game':
      return (
        <div className="space-y-4 p-4 text-xs text-slate-200">
          <div className="rounded border border-emerald-500/30 bg-emerald-950/30 p-3">
            <div className="flex items-center gap-2 font-mono font-bold text-emerald-300">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>TADSgraça Adventure — Arcade Real</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {locale === 'pt'
                ? 'O jogo completo executa diretamente no monitor CRT da região Surface CRT. Clique abaixo para focar o monitor sem cobri-lo.'
                : 'The full playable game runs live inside the Surface CRT monitor. Click below to scroll to and focus the arcade station.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onScrollToRegion('surface')}
                className="inline-flex items-center gap-1.5 rounded border border-emerald-400/60 bg-emerald-500/20 px-3 py-1.5 font-semibold text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Ir ao Monitor CRT' : 'Focus CRT Station'}</span>
              </button>
              <a
                href={SITE_CONFIG.autoriaGamePublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-slate-200 hover:border-cyan-400/50"
              >
                <span>GitHub Release</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[11px] font-semibold text-cyan-300">
              {locale === 'pt' ? 'Equipe Original (TADS — UFPR)' : 'Original Team (TADS — UFPR)'}
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] text-slate-300">
              <li>• Alfredo Santos</li>
              <li>• Augusto Seemann</li>
              <li>• Danilo Henrique</li>
              <li>• Victor Henrique</li>
            </ul>
          </div>
        </div>
      );
    case 'settings':
      return (
        <div className="space-y-4 p-4 text-xs text-slate-200">
          <div className="flex items-center justify-between rounded border border-slate-800 bg-slate-900/70 p-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Idioma da Interface' : 'Interface Language'}</span>
            </div>
            <button
              type="button"
              onClick={toggleLocale}
              className="rounded border border-cyan-500/50 bg-cyan-500/15 px-3 py-1 font-mono font-bold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
            >
              {locale === 'pt' ? 'PT-BR → EN' : 'EN → PT-BR'}
            </button>
          </div>

          <div className="space-y-2 rounded border border-slate-800 bg-slate-900/70 p-3">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Motor Visual & Desempenho' : 'Visual Engine & Performance'}</span>
            </div>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span>Parallax</span>
              <input
                type="checkbox"
                checked={settingsBridge.parallaxEnabled}
                disabled={settingsBridge.prefersReducedMotion}
                onChange={settingsBridge.onToggleParallax}
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span>{locale === 'pt' ? 'Animações Ambientais' : 'Ambient Animations'}</span>
              <input
                type="checkbox"
                checked={settingsBridge.ambientEnabled}
                disabled={settingsBridge.prefersReducedMotion}
                onChange={settingsBridge.onToggleAmbient}
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="h-3 w-3 text-slate-400" aria-hidden="true" />
                <span>World Debug Overlay</span>
              </span>
              <input
                type="checkbox"
                checked={settingsBridge.debugEnabled}
                onChange={settingsBridge.onToggleDebug}
              />
            </label>
          </div>

          <div className="rounded border border-slate-800 bg-slate-900/70 p-3">
            <p className="mb-2 font-mono text-[11px] font-semibold text-cyan-300">
              {locale === 'pt' ? 'Navegar pelas 5 Regiões' : 'Jump to 5 Regions'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(REGION_LABELS) as WorldRegionId[]).map((rId) => (
                <button
                  key={rId}
                  type="button"
                  onClick={() => onScrollToRegion(rId)}
                  className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[10px] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
                >
                  {REGION_LABELS[rId][locale]}
                </button>
              ))}
            </div>
          </div>

          <p className="rounded border border-amber-500/30 bg-amber-950/20 px-3 py-2 text-[11px] text-amber-200/90">
            {locale === 'pt'
              ? 'Checkpoint C.5: infraestrutura de janelas e Taskbar ativa; integração completa da rota padrão / ocorre no Checkpoint D/E.'
              : 'Checkpoint C.5: OS windows and Taskbar active; full default / integration happens in Checkpoint D/E.'}
          </p>
        </div>
      );
  }
}
