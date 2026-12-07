import { Cpu } from 'lucide-react';
import { TECH_CATEGORIES, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

const MARQUEE_TECHS = [
  'Java',
  'SQL',
  'Git',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'Angular',
  'TypeScript',
  'React',
  'Docker',
  'REST APIs',
  'OAuth 2.0',
  'Software Testing',
  'n8n',
  'GitHub Actions',
];

export function TechStackSection() {
  const { locale } = useLanguage();

  return (
    <section id="tecnologias" className="border-b border-slate-800/80 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Stack Tecnológica' : 'Technology Stack'}</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {locale === 'pt'
              ? 'Ferramentas usadas no dia a dia de engenharia'
              : 'Core tools used in daily software engineering'}
          </h2>
        </div>

        {/* Subtle accessible marquee */}
        <div
          aria-hidden="true"
          className="relative mt-8 overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/60 py-3"
        >
          <div className="animate-marquee flex w-max gap-3">
            {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="rounded-lg border border-slate-800 bg-slate-900/90 px-3.5 py-1.5 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Categorized grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_CATEGORIES.map((category) => (
            <div
              key={category.title.en}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <h3 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
                {t(category.title, locale)}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
