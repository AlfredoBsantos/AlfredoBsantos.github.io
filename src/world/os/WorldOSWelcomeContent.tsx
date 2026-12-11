import { Compass, Cpu, FlaskConical, Gamepad2, Layers, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../components/BrandIcons';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import type { OSWindowId } from './types';

interface WorldOSWelcomeContentProps {
  onExplore: () => void;
  onOpenApp: (id: OSWindowId) => void;
}

export function WorldOSWelcomeContent({ onExplore, onOpenApp }: WorldOSWelcomeContentProps) {
  const { locale } = useLanguage();

  return (
    <div className="space-y-4 bg-[#F5F2E4] p-4 text-slate-900">
      <div className="border-b-2 border-[#D2CAB0] pb-3">
        <p
          className="text-[10px] tracking-wider text-[#1D4B43] uppercase"
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          ALFREDO.OS v2.0
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
          A World Beneath the Code
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#23594F]">
          Alfredo Santos —{' '}
          {locale === 'pt'
            ? 'Engenheiro de Software, IA Aplicada & Sistemas Full-Stack'
            : 'Software Engineer, Applied AI & Full-Stack Systems'}
        </p>
      </div>

      <p className="text-xs leading-relaxed text-slate-700">
        {locale === 'pt'
          ? 'Backend, Java, Python, APIs, bancos de dados, automação e IA aplicada. Role para explorar as 5 regiões, clique nos edifícios ou acesse qualquer módulo diretamente abaixo:'
          : 'Backend, Java, Python, APIs, databases, automation, and applied AI. Scroll to explore all 5 regions, click landmarks, or open any module directly below:'}
      </p>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => onOpenApp('about')}
          className="flex items-center gap-2 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2.5 py-1.5 text-left text-xs font-semibold text-slate-900 hover:bg-[#E2DAC0] cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-[#1D4B43]" aria-hidden="true" />
          <span>{locale === 'pt' ? 'Sobre & Stack' : 'About & Stack'}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('experience')}
          className="flex items-center gap-2 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2.5 py-1.5 text-left text-xs font-semibold text-slate-900 hover:bg-[#E2DAC0] cursor-pointer"
        >
          <Cpu className="h-3.5 w-3.5 text-[#1D4B43]" aria-hidden="true" />
          <span>{locale === 'pt' ? 'Trajetória' : 'Experience'}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('projects')}
          className="flex items-center gap-2 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2.5 py-1.5 text-left text-xs font-semibold text-slate-900 hover:bg-[#E2DAC0] cursor-pointer"
        >
          <Cpu className="h-3.5 w-3.5 text-[#1D4B43]" aria-hidden="true" />
          <span>{locale === 'pt' ? 'Projetos' : 'Projects'}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('products')}
          className="flex items-center gap-2 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2.5 py-1.5 text-left text-xs font-semibold text-slate-900 hover:bg-[#E2DAC0] cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-[#1D4B43]" aria-hidden="true" />
          <span>{locale === 'pt' ? 'Produtos' : 'Products'}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('ml-lab')}
          className="flex items-center gap-2 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2.5 py-1.5 text-left text-xs font-semibold text-slate-900 hover:bg-[#E2DAC0] cursor-pointer"
        >
          <FlaskConical className="h-3.5 w-3.5 text-[#1D4B43]" aria-hidden="true" />
          <span>ML LAB</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('crt-game')}
          className="flex items-center gap-2 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2.5 py-1.5 text-left text-xs font-semibold text-slate-900 hover:bg-[#E2DAC0] cursor-pointer"
        >
          <Gamepad2 className="h-3.5 w-3.5 text-[#1D4B43]" aria-hidden="true" />
          <span>CRT Game</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#1D4B43]">
        <a
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2 py-1 hover:bg-[#E2DAC0]"
        >
          <GithubIcon className="h-3 w-3" aria-hidden="true" />
          <span>GitHub</span>
        </a>
        {SITE_CONFIG.social.linkedinUrl && (
          <a
            href={SITE_CONFIG.social.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2 py-1 hover:bg-[#E2DAC0]"
          >
            <LinkedinIcon className="h-3 w-3" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        )}
        {SITE_CONFIG.social.email && (
          <a
            href={`mailto:${SITE_CONFIG.social.email}`}
            className="inline-flex items-center gap-1 rounded-[2px] border border-[#9E977E] bg-[#ECE6CE] px-2 py-1 hover:bg-[#E2DAC0]"
          >
            <Mail className="h-3 w-3" aria-hidden="true" />
            <span>{SITE_CONFIG.social.email}</span>
          </a>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#D2CAB0] pt-3">
        <span className="font-mono text-[10px] text-slate-600">
          {locale === 'pt'
            ? 'Minimize (_) ou feche (X) para explorar sem bloqueios.'
            : 'Minimize (_) or close (X) for an unobstructed view.'}
        </span>
        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center gap-1.5 rounded-[2px] border-2 border-[#0F2C27] bg-[#1D4B43] px-3 py-1.5 text-xs font-bold text-[#F5F2E4] shadow-sm hover:bg-[#276359] cursor-pointer"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{locale === 'pt' ? 'Explorar Universo' : 'Explore Universe'}</span>
        </button>
      </div>
    </div>
  );
}
