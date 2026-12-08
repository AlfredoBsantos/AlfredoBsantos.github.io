import { ArrowUp, Globe, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { GithubIcon, LinkedinIcon } from '../BrandIcons';

const REGIONS = [
  { id: 'inicio', pt: 'CÉU · ILHAS FLUTUANTES', en: 'SKY · FLOATING ISLANDS' },
  { id: 'jogo', pt: 'SUPERFÍCIE · CRT GAME', en: 'SURFACE · CRT GAME' },
  { id: 'trajetoria', pt: 'RAÍZES · TRAJETÓRIA', en: 'ROOTS · EXPERIENCE' },
  { id: 'ml-lab', pt: 'CIDADE · ML LAB', en: 'CITY · ML LAB' },
  { id: 'produtos', pt: 'CIDADE · PRODUTOS & PROJETOS', en: 'CITY · PRODUCTS & PROJECTS' },
];

export function Taskbar() {
  const { locale, toggleLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRegion, setActiveRegion] = useState(REGIONS[0]);

  useEffect(() => {
    const updateRegion = () => {
      const vh = window.innerHeight;
      for (const r of REGIONS) {
        const el = document.getElementById(r.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.45 && rect.bottom >= vh * 0.2) {
          setActiveRegion(r);
          break;
        }
      }
    };
    window.addEventListener('scroll', updateRegion, { passive: true });
    updateRegion();
    return () => window.removeEventListener('scroll', updateRegion);
  }, []);

  const menuLinks = [
    { href: '/#inicio', label: locale === 'pt' ? 'Início' : 'Home' },
    { href: '/#curriculo', label: locale === 'pt' ? 'Currículo' : 'Resume' },
    { href: '/#jogo', label: locale === 'pt' ? 'Jogo CRT (TADSgraça)' : 'CRT Game (TADSgraça)' },
    { href: '/#trajetoria', label: locale === 'pt' ? 'Experiência & Formação' : 'Experience & Education' },
    { href: '/#tecnologias', label: locale === 'pt' ? 'Tecnologias' : 'Technologies' },
    { href: '/#sobre', label: locale === 'pt' ? 'Sobre mim' : 'About' },
    { href: '/#ml-lab', label: 'ML Lab' },
    { href: '/#logscope', label: 'LogScope' },
    { href: '/#produtos', label: locale === 'pt' ? 'Produtos' : 'Products' },
    { href: '/#projetos', label: locale === 'pt' ? 'Projetos' : 'Projects' },
    { href: '/#contato', label: locale === 'pt' ? 'Contato' : 'Contact' },
  ];

  return (
    <>
      {/* Start Menu Drawer */}
      {menuOpen && (
        <div
          id="alfredo-os-start-menu"
          role="dialog"
          aria-label={locale === 'pt' ? 'Menu principal ALFREDO.OS' : 'ALFREDO.OS main menu'}
          className="fixed bottom-12 left-2 z-50 w-[min(320px,calc(100vw-1rem))] border-2 border-[#3E5D41] bg-[#F4F3E6] text-[#18281C] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b-2 border-[#3E5D41] bg-[#567E59] px-3 py-2 text-[#F4F3E6]">
            <span className="text-[10px]" style={{ fontFamily: 'var(--font-pixel)' }}>
              ALFREDO.OS // MENU
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={locale === 'pt' ? 'Fechar menu' : 'Close menu'}
              className="flex h-5 w-5 items-center justify-center border border-[#273C29] bg-[#EAE8D6] text-[#18281C] cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
          <nav className="grid max-h-[60vh] gap-1 overflow-y-auto p-2">
            {menuLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded px-3 py-2 font-mono text-xs font-semibold text-[#18281C] transition-colors hover:bg-[#567E59] hover:text-[#F4F3E6]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-1 flex flex-wrap gap-2 border-t border-[#C8C5B0] pt-2">
              <Link
                to="/logscope"
                onClick={() => setMenuOpen(false)}
                className="rounded border border-[#3E5D41] bg-[#EAE8D6] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#18281C] hover:bg-[#567E59] hover:text-white"
              >
                /logscope
              </Link>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-[#3E5D41] bg-[#EAE8D6] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#18281C] hover:bg-[#567E59] hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              {SITE_CONFIG.social.linkedinUrl && (
                <a
                  href={SITE_CONFIG.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-[#3E5D41] bg-[#EAE8D6] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#18281C] hover:bg-[#567E59] hover:text-white"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Fixed Bottom Retro Taskbar (safe-area friendly, zero content overlap with pb-16 on page) */}
      <div
        role="region"
        aria-label={locale === 'pt' ? 'Barra de tarefas ALFREDO.OS' : 'ALFREDO.OS Taskbar'}
        className="fixed inset-x-0 bottom-0 z-50 flex h-12 items-center justify-between gap-2 border-t-2 border-[#3E5D41] bg-[#E8E6D5]/95 px-2.5 text-[#18281C] shadow-[0_-4px_16px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:px-4"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="alfredo-os-start-menu"
            className="inline-flex items-center gap-1.5 border-2 border-[#273C29] bg-[#567E59] px-2.5 py-1.5 text-[9px] font-bold text-[#F4F3E6] transition-colors hover:bg-[#466A49] cursor-pointer"
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>START</span>
          </button>

          <nav
            aria-label={locale === 'pt' ? 'Atalhos das regiões' : 'Region shortcuts'}
            className="hidden items-center gap-1 lg:flex"
          >
            {[
              { href: '/#inicio', label: locale === 'pt' ? 'Início' : 'Home' },
              { href: '/#curriculo', label: locale === 'pt' ? 'Currículo' : 'CV' },
              { href: '/#jogo', label: locale === 'pt' ? 'Jogo CRT' : 'CRT Game' },
              { href: '/#ml-lab', label: 'ML Lab' },
              { href: '/#produtos', label: locale === 'pt' ? 'Produtos' : 'Products' },
              { href: '/#projetos', label: locale === 'pt' ? 'Projetos' : 'Projects' },
              { href: '/#contato', label: locale === 'pt' ? 'Contato' : 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-[#8E9B87] bg-[#F4F3E6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#18281C] transition-colors hover:border-[#3E5D41] hover:bg-[#567E59] hover:text-[#F4F3E6]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden border border-[#8E9B87] bg-[#F4F3E6] px-2 py-1 font-mono text-[10px] font-semibold text-[#2C4530] md:inline-block">
            {activeRegion[locale]}
          </span>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === 'pt'
                ? 'PT-BR — Alterar idioma para inglês'
                : 'EN — Switch language to Brazilian Portuguese'
            }
            className="inline-flex items-center gap-1 border border-[#3E5D41] bg-[#F4F3E6] px-2 py-1 font-mono text-[11px] font-bold text-[#18281C] hover:bg-[#567E59] hover:text-[#F4F3E6] cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'pt' ? 'PT-BR' : 'EN'}</span>
          </button>

          <a
            href="/#inicio"
            aria-label={locale === 'pt' ? 'Voltar ao topo' : 'Back to top'}
            className="inline-flex h-7 w-7 items-center justify-center border border-[#3E5D41] bg-[#F4F3E6] text-[#18281C] hover:bg-[#567E59] hover:text-[#F4F3E6]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
