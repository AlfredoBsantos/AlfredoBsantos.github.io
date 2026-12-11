import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Briefcase, FileText, Gamepad2, Layers, Sparkles, Terminal } from 'lucide-react';
import { useRef } from 'react';
import { SITE_CONFIG } from '../../config/site';
import { HERO_CONTENT, t } from '../../data/content';
import { useLanguage } from '../../i18n/LanguageContext';
import { GithubIcon, LinkedinIcon } from '../BrandIcons';
import { RetroWindow } from '../os/RetroWindow';

export function SkyIslands() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Parallax planes (disabled automatically when reduced-motion is preferred)
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '14%']);
  const cloudFarY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '10%']);
  const cloudMidY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '-14%']);
  const cloudNearY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '-24%']);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-[96vh] overflow-hidden bg-[#5AAAD6] pb-16 pt-6 sm:pt-10"
    >
      {/* Main approved Sky Islands artwork (includes Alfredo + 3 mascots without duplication) */}
      <m.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/assets/world/sky/sky-background.webp"
          alt=""
          width={1024}
          height={576}
          fetchPriority="high"
          className="h-full w-full object-cover object-[22%_center] sm:object-[25%_bottom] lg:object-center"
        />
      </m.div>

      {/* Independent cloud layers in 3 parallax depth planes (positioned clear of avatar on left-bottom) */}
      <m.img
        src="/assets/world/sky/cloud-02.png"
        alt=""
        aria-hidden="true"
        width={436}
        height={170}
        style={{ y: cloudFarY }}
        className="animate-cloud-slow pointer-events-none absolute top-4 left-[36%] z-[1] hidden w-48 opacity-85 lg:block"
      />
      <m.img
        src="/assets/world/sky/cloud-05.png"
        alt=""
        aria-hidden="true"
        width={195}
        height={86}
        style={{ y: cloudMidY }}
        className="animate-cloud-reverse pointer-events-none absolute top-24 right-[4%] z-[2] w-32 opacity-90 sm:w-44"
      />
      <m.img
        src="/assets/world/sky/cloud-04.png"
        alt=""
        aria-hidden="true"
        width={656}
        height={208}
        style={{ y: cloudNearY }}
        className="animate-cloud-slow pointer-events-none absolute -bottom-8 right-[-4%] z-[3] hidden w-[420px] opacity-85 md:block"
      />

      {/* Content layout: positioned to the right on desktop so Alfredo + 3 mascots on left stay clearly visible */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left breathing space on desktop to frame Alfredo & Claude/Codex/Antigravity mascots */}
          <div className="hidden lg:col-span-5 lg:flex lg:min-h-[520px] lg:flex-col lg:justify-end">
            <div className="inline-flex w-fit items-center gap-2 border-2 border-[#3E5D41] bg-[#F4F3E6]/92 px-3 py-1.5 font-mono text-xs font-semibold text-[#18281C] shadow-md">
              <span className="h-2.5 w-2.5 bg-[#567E59]" aria-hidden="true" />
              <span>Alfredo’s Software · ALFREDO.OS</span>
            </div>
          </div>

          {/* Right: Immediate professional identity + CV window */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <RetroWindow
              title="ALFREDO.OS // ALFREDO’S SOFTWARE"
              variant="nature"
              expandable
            >
              <div className="mb-3 inline-flex flex-wrap items-center gap-1.5 border border-[#3E5D41] bg-[#EBD98B] px-2.5 py-1 font-mono text-[11px] font-bold text-[#18281C]">
                <span>Alfredo Santos</span>
                <span>·</span>
                <span>{locale === 'pt' ? 'Desenvolvedor de Software' : 'Software Developer'}</span>
              </div>

              <h1
                className="break-words text-sm leading-relaxed font-bold text-[#18281C] sm:text-xl lg:text-2xl"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                {t(HERO_CONTENT.title, locale)}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#243828] sm:text-base">
                {t(HERO_CONTENT.subtitle, locale)}
              </p>

              <p className="mt-2 border-l-3 border-[#567E59] pl-3 text-xs leading-relaxed text-[#354E3A] sm:text-sm">
                {t(HERO_CONTENT.professionalNote, locale)}
              </p>

              {/* Direct access CTAs for recruiters */}
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="#produtos"
                  className="inline-flex items-center gap-1.5 border-2 border-[#273C29] bg-[#3B6B44] px-3.5 py-2 font-mono text-xs font-bold text-[#F4F3E6] transition-colors hover:bg-[#2F5737]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(HERO_CONTENT.ctas.products, locale)}</span>
                </a>

                <a
                  href="#projetos"
                  className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3.5 py-2 font-mono text-xs font-bold text-[#18281C] transition-colors hover:bg-white"
                >
                  <Terminal className="h-3.5 w-3.5 text-[#3B6B44]" aria-hidden="true" />
                  <span>{t(HERO_CONTENT.ctas.projects, locale)}</span>
                </a>

                <a
                  href="#jogo"
                  className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3.5 py-2 font-mono text-xs font-bold text-[#18281C] transition-colors hover:bg-white"
                >
                  <Gamepad2 className="h-3.5 w-3.5 text-[#3B6B44]" aria-hidden="true" />
                  <span>{t(HERO_CONTENT.ctas.play, locale)}</span>
                </a>

                <a
                  href="#ml-lab"
                  className="inline-flex items-center gap-1.5 border-2 border-[#3E5D41] bg-[#EAE8D6] px-3.5 py-2 font-mono text-xs font-bold text-[#18281C] transition-colors hover:bg-white"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#3B6B44]" aria-hidden="true" />
                  <span>ML Lab</span>
                </a>
              </div>
            </RetroWindow>

            {/* Immediate Resume / Recruiter Quick Card */}
            <RetroWindow
              id="curriculo"
              title={locale === 'pt' ? 'ALFREDO_CV.SYS — CURRÍCULO RÁPIDO' : 'ALFREDO_CV.SYS — QUICK RESUME'}
              variant="nature"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#3B6B44] uppercase">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{locale === 'pt' ? 'Experiência & Formação' : 'Experience & Education'}</span>
                  </div>
                  <ul className="mt-2 space-y-2 text-xs text-[#243828]">
                    <li>
                      <strong>ESIG Software</strong> (2026–{locale === 'pt' ? 'atual' : 'present'}) —{' '}
                      {locale === 'pt'
                        ? 'Estagiário de Desenvolvimento de Software (Java, SQL, manutenção, testes, Git).'
                        : 'Software Development Intern (Java, SQL, maintenance, testing, Git).'}
                    </li>
                    <li>
                      <strong>UFRN</strong> (2024–2027) —{' '}
                      {locale === 'pt'
                        ? 'Análise e Desenvolvimento de Sistemas (TADS).'
                        : 'B.Tech. in Systems Analysis and Development.'}
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#3B6B44] uppercase">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{locale === 'pt' ? 'Stack & Links Diretos' : 'Core Stack & Links'}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['Java', 'SQL', 'Python', 'FastAPI', 'PostgreSQL', 'Angular', 'TypeScript', 'Docker', 'Git'].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="border border-[#567E59]/60 bg-[#EAE8D6] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#18281C]"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#273C29] bg-[#18281C] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F4F3E6] hover:bg-[#2A4230]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    {SITE_CONFIG.social.linkedinUrl && (
                      <a
                        href={SITE_CONFIG.social.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#3E5D41] bg-[#EAE8D6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#18281C] hover:bg-white"
                      >
                        <LinkedinIcon className="h-3.5 w-3.5" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                    <a
                      href="#trajetoria"
                      className="inline-flex items-center gap-1 border border-[#3E5D41] bg-[#EAE8D6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#18281C] hover:bg-white"
                    >
                      <span>{locale === 'pt' ? 'Ver trajetória completa' : 'Full timeline'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </RetroWindow>
          </div>
        </div>

        {/* Discreet vertical exploration cue */}
        <div className="mt-8 flex justify-center">
          <a
            href="#jogo"
            className="inline-flex items-center gap-2 border-2 border-[#3E5D41] bg-[#F4F3E6]/92 px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#18281C] shadow-md transition-transform hover:translate-y-0.5"
          >
            <span>{locale === 'pt' ? 'EXPLORE MEU MUNDO' : 'EXPLORE MY WORLD'}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#3B6B44]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Smooth sky seam into Sky-to-Surface descent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-24 bg-gradient-to-b from-transparent to-[#60B2DC]"
      />
    </section>
  );
}
