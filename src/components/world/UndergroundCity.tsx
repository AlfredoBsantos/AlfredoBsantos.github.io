import { FlaskConical, Layers, SearchCode, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { ContactSection } from '../ContactSection';
import { LogScopeLab } from '../LogScopeLab';
import { MLLabSection } from '../MLLabSection';
import { ProductsSection } from '../ProductsSection';
import { ProjectsSection } from '../ProjectsSection';
import { RetroWindow } from '../os/RetroWindow';

type ActiveDistrict = 'ml-lab' | 'logscope' | 'projetos';

/**
 * Region 4 — Underground Cyberpunk City
 * Preserves the approved artwork with interactive HTML hotspots over the real neon signs
 * (ML LAB, LOGSCOPE, PROJETOS) plus accessible navigation controls and live real modules.
 */
export function UndergroundCity() {
  const { locale } = useLanguage();
  const [highlightedDistrict, setHighlightedDistrict] = useState<ActiveDistrict>('ml-lab');

  const jumpTo = (district: ActiveDistrict) => {
    setHighlightedDistrict(district);
    const el = document.getElementById(district);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0A1120] via-[#070D1C] to-[#050812] pb-8 pt-6">
      {/* Interactive Cyberpunk City Panorama with Real Neon Sign Hotspots */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RetroWindow
          title={
            locale === 'pt'
              ? 'UNDERGROUND CYBERPUNK CITY // EXPLORE OS LETREIROS INTERATIVOS'
              : 'UNDERGROUND CYBERPUNK CITY // CLICK THE NEON SIGNS'
          }
          variant="cyber"
          bodyClassName="p-2 sm:p-4"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-sky-400/40 bg-[#070C18]">
            <img
              src="/assets/world/underground/cyberpunk-city.webp"
              alt={
                locale === 'pt'
                  ? 'Cidade cyberpunk subterrânea com raízes no teto, prédio Alfredo e letreiros neon ML LAB, LOGSCOPE e PROJETOS'
                  : 'Subterranean cyberpunk city with ceiling roots, Alfredo tower, and interactive neon signs ML LAB, LOGSCOPE, and PROJETOS'
              }
              loading="lazy"
              width={1024}
              height={576}
              className="block h-full w-full object-cover"
            />

            {/* Accessible normalized HTML hotspots over the 3 real neon signs */}
            <button
              type="button"
              onClick={() => jumpTo('ml-lab')}
              aria-label={
                locale === 'pt'
                  ? 'Abrir distrito ML Lab (Data Greenhouse, California Dream Predictor e Blockchain Night Terminal)'
                  : 'Open ML Lab district (Data Greenhouse, California Dream Predictor, and Blockchain Night Terminal)'
              }
              style={{ left: '78.2%', top: '41.8%', width: '16.4%', height: '13.5%' }}
              className="group absolute rounded-md border-2 border-transparent transition-all hover:border-violet-300 hover:bg-violet-400/20 hover:shadow-[0_0_24px_rgba(167,139,250,0.65)] focus-visible:border-violet-200 focus-visible:bg-violet-400/25 cursor-pointer"
            >
              <span className="sr-only">ML Lab</span>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('logscope')}
              aria-label={
                locale === 'pt'
                  ? 'Abrir LogScope — Laboratório de Análise de Logs'
                  : 'Open LogScope — Log Analysis Lab'
              }
              style={{ left: '79.4%', top: '57.5%', width: '15.6%', height: '12.2%' }}
              className="group absolute rounded-md border-2 border-transparent transition-all hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_24px_rgba(56,189,248,0.65)] focus-visible:border-cyan-200 focus-visible:bg-cyan-400/25 cursor-pointer"
            >
              <span className="sr-only">LogScope</span>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('projetos')}
              aria-label={
                locale === 'pt'
                  ? 'Abrir Projetos Técnicos e Produtos da Alfredo’s Software'
                  : 'Open Technical Projects and Alfredo’s Software Products'
              }
              style={{ left: '79.8%', top: '70.6%', width: '15.4%', height: '11.4%' }}
              className="group absolute rounded-md border-2 border-transparent transition-all hover:border-pink-300 hover:bg-pink-400/20 hover:shadow-[0_0_24px_rgba(244,114,182,0.65)] focus-visible:border-pink-200 focus-visible:bg-pink-400/25 cursor-pointer"
            >
              <span className="sr-only">{locale === 'pt' ? 'Projetos' : 'Projects'}</span>
            </button>
          </div>

          {/* Accessible fallback & mobile-friendly quick controls mirroring the 3 neon signs */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-slate-300">
              {locale === 'pt'
                ? 'Clique diretamente nos letreiros neon acima ou escolha um distrito:'
                : 'Click the neon signs above or jump directly to a district:'}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => jumpTo('ml-lab')}
                aria-pressed={highlightedDistrict === 'ml-lab'}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                  highlightedDistrict === 'ml-lab'
                    ? 'border-violet-300 bg-violet-500/25 text-violet-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-violet-400'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ML LAB</span>
              </button>
              <button
                type="button"
                onClick={() => jumpTo('logscope')}
                aria-pressed={highlightedDistrict === 'logscope'}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                  highlightedDistrict === 'logscope'
                    ? 'border-cyan-300 bg-cyan-500/25 text-cyan-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400'
                }`}
              >
                <SearchCode className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LOGSCOPE</span>
              </button>
              <button
                type="button"
                onClick={() => jumpTo('projetos')}
                aria-pressed={highlightedDistrict === 'projetos'}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                  highlightedDistrict === 'projetos'
                    ? 'border-pink-300 bg-pink-500/25 text-pink-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-pink-400'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'pt' ? 'PROJETOS & PRODUTOS' : 'PROJECTS & PRODUCTS'}</span>
              </button>
            </div>
          </div>
        </RetroWindow>
      </div>

      {/* Real Functional Underground Modules (zero mocks, 100% preserved functionality) */}
      <MLLabSection />

      <section id="logscope" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RetroWindow
          title="LOGSCOPE.SH // LOG ANALYSIS LAB"
          variant="cyber"
          bodyClassName="p-2 sm:p-4"
        >
          <div className="mb-3 flex items-center gap-2 px-2 font-mono text-xs text-emerald-300">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === 'pt'
                ? 'Ferramenta interativa client-side com logs sintéticos'
                : 'Client-side interactive log analysis workbench with synthetic logs'}
            </span>
          </div>
          <LogScopeLab compact />
        </RetroWindow>
      </section>

      <ProductsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
