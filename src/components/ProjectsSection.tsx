import { ArrowRight, ExternalLink, FlaskConical, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './originkit/TiltCard';

export function ProjectsSection() {
  const { locale } = useLanguage();

  return (
    <section id="projetos" className="border-b border-slate-800/80 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Projetos Técnicos & Estudos de Caso' : 'Technical Projects & Case Studies'}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {locale === 'pt'
                ? 'Arquitetura, decisões técnicas e aprendizados reais'
                : 'Architecture, engineering decisions, and real lessons'}
            </h2>
            <p className="mt-3 text-base text-slate-400">
              {locale === 'pt'
                ? 'Explore o problema, o contexto, a solução e as decisões de engenharia de cada projeto — sem métricas inventadas.'
                : 'Explore the problem, context, solution, and engineering trade-offs behind each project — without fabricated metrics.'}
            </p>
          </div>

          <Link
            to="/logscope"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
          >
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Testar LogScope Lab' : 'Try LogScope Lab'}</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.slug}
              className={`flex flex-col p-6 ${idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-sky-400">{t(project.category, locale)}</span>
                <span className="rounded-full border border-slate-700 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-slate-50">
                {t(project.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t(project.summary, locale)}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.highlights[locale].map((h) => (
                  <span
                    key={h}
                    className="rounded-md border border-sky-500/20 bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-200"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-400 ring-1 ring-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                <Link
                  to={`/projetos/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                >
                  <span>{locale === 'pt' ? 'Ler estudo de caso' : 'Read case study'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {project.slug === 'logscope' && (
                  <Link
                    to="/logscope"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    <span>{locale === 'pt' ? 'Abrir Demo' : 'Open Demo'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
