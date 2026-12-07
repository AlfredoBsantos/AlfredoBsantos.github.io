import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECTS, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale } = useLanguage();

  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${t(project.title, locale)} | Alfredo’s Software`;
    }
  }, [project, locale]);

  if (!project) {
    return (
      <main id="conteudo-principal" className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-100">
          {locale === 'pt' ? 'Estudo de caso não encontrado' : 'Case study not found'}
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{locale === 'pt' ? 'Voltar ao início' : 'Back to home'}</span>
        </Link>
      </main>
    );
  }

  return (
    <main id="conteudo-principal" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        to="/#projetos"
        className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 hover:text-sky-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{locale === 'pt' ? 'Voltar para projetos' : 'Back to projects'}</span>
      </Link>

      <header className="mt-6 border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
            {t(project.category, locale)}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300">
            {t(project.status, locale)}
          </span>
          <span className="font-mono text-xs text-slate-400">{project.year}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
          {t(project.title, locale)}
        </h1>
        <p className="mt-3 text-lg text-slate-300">{t(project.subtitle, locale)}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
                >
                  <span>{t(link.label, locale)}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : link.href.startsWith('/#') ? (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
                >
                  <span>{t(link.label, locale)}</span>
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
                >
                  <span>{t(link.label, locale)}</span>
                </Link>
              )
            )}
          </div>
        )}
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {locale === 'pt' ? 'Problema' : 'Problem'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {t(project.problem, locale)}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {locale === 'pt' ? 'Contexto' : 'Context'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {t(project.context, locale)}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {locale === 'pt' ? 'Solução' : 'Solution'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {t(project.solution, locale)}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {locale === 'pt' ? 'Minha contribuição' : 'My Contribution'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {t(project.contribution, locale)}
          </p>
        </section>
      </div>

      <div className="mt-6 space-y-6">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {locale === 'pt' ? 'Desafios técnicos' : 'Technical Challenges'}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.challenges[locale].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-400 uppercase">
            {locale === 'pt' ? 'Decisões de arquitetura' : 'Architecture Decisions'}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.architectureDecisions[locale].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            {locale === 'pt' ? 'Aprendizados' : 'Key Learnings'}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.learnings[locale].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
