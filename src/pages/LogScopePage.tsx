import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LogScopeLab } from '../components/LogScopeLab';
import { useLanguage } from '../i18n/LanguageContext';

export function LogScopePage() {
  const { locale } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LogScope — Log Analysis Lab | Alfredo’s Software';
  }, []);

  return (
    <main id="conteudo-principal" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/#projetos"
        className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 hover:text-sky-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{locale === 'pt' ? 'Voltar ao portfólio' : 'Back to portfolio'}</span>
      </Link>

      <h1 className="mt-4 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
        LogScope — Log Analysis Lab
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-slate-400">
        {locale === 'pt'
          ? 'Ambiente demonstrativo completo com logs 100% fictícios para pesquisa textual, filtros, agrupamento de exceções e exportação de relatório.'
          : 'Full synthetic-log analysis workbench featuring text search, filtering, exception grouping, interval charting, and report export.'}
      </p>

      <div className="mt-8">
        <LogScopeLab />
      </div>
    </main>
  );
}
