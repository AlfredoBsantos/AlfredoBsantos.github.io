import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, CheckCircle2, Cpu, Globe2, UserCheck } from 'lucide-react';
import { useRef } from 'react';
import { ABOUT_CONTENT, EXPERIENCE_TIMELINE, TECH_CATEGORIES, t } from '../../data/content';
import { useLanguage } from '../../i18n/LanguageContext';
import { RetroWindow } from '../os/RetroWindow';

/**
 * Progressive subterranean transition:
 * Top (Surface grass -> earthy soil & natural roots) -> Bottom (intertwined luminous techno-roots & cables).
 * Hosts Experience, Education, Tech Stack, and About Alfredo in readable retro windows.
 */
export function RootsTransition() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const farRootsY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-6%', '10%']);
  const midRootsY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-12%', '16%']);
  const techRootsY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['8%', '-12%']);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#466436] via-[#2B221B] via-35% via-[#15202B] via-70% to-[#0A1120] py-16 sm:py-24"
    >
      {/* Top layer: Natural roots & hanging vines emerging from the meadow above */}
      <m.div
        aria-hidden="true"
        style={{ y: farRootsY }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] flex justify-between px-2 opacity-90 sm:px-8"
      >
        <img
          src="/assets/world/roots/natural-root-01.png"
          alt=""
          loading="lazy"
          width={213}
          height={235}
          className="h-40 w-auto sm:h-60"
        />
        <img
          src="/assets/world/roots/hanging-vine-01.png"
          alt=""
          loading="lazy"
          width={64}
          height={206}
          className="hidden h-44 w-auto md:block"
        />
        <img
          src="/assets/world/roots/natural-root-03.png"
          alt=""
          loading="lazy"
          width={78}
          height={207}
          className="h-36 w-auto sm:h-52"
        />
      </m.div>

      {/* Mid side natural root entering from edge */}
      <m.img
        src="/assets/world/roots/natural-root-02.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={88}
        height={221}
        style={{ y: midRootsY }}
        className="pointer-events-none absolute top-[38%] -right-4 z-[1] hidden h-56 w-auto opacity-75 lg:block"
      />

      {/* Content Windows */}
      <div className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Experience & Education */}
        <section id="trajetoria">
          <RetroWindow
            title={
              locale === 'pt'
                ? 'THE ROOTS // TRAJETÓRIA PROFISSIONAL & FORMAÇÃO'
                : 'THE ROOTS // EXPERIENCE & EDUCATION'
            }
            variant="roots"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300 uppercase">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === 'pt'
                  ? 'Base acadêmica sólida e prática em sistemas reais'
                  : 'Solid academic foundation paired with production engineering'}
              </span>
            </div>

            <ol className="space-y-5">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <li
                  key={`${item.org}-${idx}`}
                  className="border border-[#3D6558] bg-[#0F1B24]/90 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-emerald-300">
                      {t(item.period, locale)}
                    </span>
                    <span className="border border-[#3D6558] bg-[#162732] px-2 py-0.5 font-mono text-[11px] text-slate-300">
                      {t(item.type, locale)}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-slate-50">
                    {t(item.role, locale)} — <span className="text-sky-300">{item.org}</span>
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">{t(item.summary, locale)}</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {item.bullets[locale].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </RetroWindow>
        </section>

        {/* Tech Stack + About */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section id="tecnologias" className="lg:col-span-6">
            <RetroWindow
              title={locale === 'pt' ? 'SYSTEM_SPECS // TECNOLOGIAS' : 'SYSTEM_SPECS // TECH STACK'}
              variant="roots"
              className="h-full"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold text-sky-300 uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Stack de engenharia' : 'Engineering Stack'}</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {TECH_CATEGORIES.map((cat) => (
                  <div key={cat.title.en} className="border border-[#335249] bg-[#0D1821] p-3.5">
                    <h3 className="font-mono text-[11px] font-semibold text-emerald-300 uppercase">
                      {t(cat.title, locale)}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {cat.items.map((tech) => (
                        <span
                          key={tech}
                          className="border border-slate-700 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </RetroWindow>
          </section>

          <section id="sobre" className="lg:col-span-6">
            <RetroWindow
              title={locale === 'pt' ? 'PROFILE.DOC // SOBRE ALFREDO' : 'PROFILE.DOC // ABOUT ALFREDO'}
              variant="roots"
              className="h-full"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300 uppercase">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Evolução & Idiomas' : 'Evolution & Languages'}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {t(ABOUT_CONTENT.intro, locale)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {t(ABOUT_CONTENT.ecosystem, locale)}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 border border-[#335249] bg-[#0D1821] p-3">
                <div className="col-span-3 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-sky-300">
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === 'pt' ? 'Idiomas' : 'Languages'}</span>
                </div>
                {ABOUT_CONTENT.languages[locale].map((lang) => (
                  <div key={lang.name}>
                    <div className="text-xs font-semibold text-slate-100">{lang.name}</div>
                    <div className="text-[11px] text-slate-400">{lang.level}</div>
                  </div>
                ))}
              </div>
            </RetroWindow>
          </section>
        </div>
      </div>

      {/* Bottom layer: Luminous techno-roots & fiber-optic cables bridging into Underground Cyberpunk City */}
      <m.div
        aria-hidden="true"
        style={{ y: techRootsY }}
        className="animate-neon-pulse pointer-events-none relative z-[2] mt-10 flex justify-around px-2"
      >
        <img
          src="/assets/world/underground/techno-root-01.png"
          alt=""
          loading="lazy"
          width={219}
          height={239}
          className="h-40 w-auto sm:h-56"
        />
        <img
          src="/assets/world/underground/techno-root-02.png"
          alt=""
          loading="lazy"
          width={110}
          height={227}
          className="hidden h-44 w-auto sm:block"
        />
        <img
          src="/assets/world/underground/techno-root-03.png"
          alt=""
          loading="lazy"
          width={198}
          height={227}
          className="h-40 w-auto sm:h-56"
        />
      </m.div>
    </div>
  );
}
