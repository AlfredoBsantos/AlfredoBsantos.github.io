import { Globe2, UserCheck } from 'lucide-react';
import { ABOUT_CONTENT, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export function AboutSection() {
  const { locale } = useLanguage();

  return (
    <section id="sobre" className="border-b border-slate-800/80 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Sobre Alfredo' : 'About Alfredo'}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {locale === 'pt' ? 'Engenharia prática e evolução contínua' : 'Practical engineering and continuous growth'}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {t(ABOUT_CONTENT.intro, locale)}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {t(ABOUT_CONTENT.ecosystem, locale)}
            </p>

            {/* Languages */}
            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-sky-400 uppercase">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Idiomas' : 'Languages'}</span>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-3">
                {ABOUT_CONTENT.languages[locale].map((lang) => (
                  <div key={lang.name}>
                    <dt className="text-sm font-semibold text-slate-100">{lang.name}</dt>
                    <dd className="text-xs text-slate-400">{lang.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Evolution narrative */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                {locale === 'pt' ? 'Linha de evolução técnica' : 'Technical evolution path'}
              </h3>
              <div className="mt-5 space-y-5">
                {ABOUT_CONTENT.journeySteps[locale].map((step) => (
                  <div
                    key={step.label}
                    className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4"
                  >
                    <div className="font-mono text-xs font-semibold text-sky-400">{step.label}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
