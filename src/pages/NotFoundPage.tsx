import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export function NotFoundPage() {
  const { locale } = useLanguage();

  return (
    <main id="conteudo-principal" className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="font-mono text-xs font-semibold tracking-widest text-sky-400">HTTP 404</span>
      <h1 className="mt-3 font-display text-3xl font-bold text-slate-50">
        {locale === 'pt' ? 'Página não encontrada' : 'Page not found'}
      </h1>
      <p className="mt-3 text-sm text-slate-400">
        {locale === 'pt'
          ? 'O endereço que você acessou não existe ou foi movido.'
          : 'The page you are looking for does not exist or has been moved.'}
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{locale === 'pt' ? 'Voltar ao início' : 'Back to home'}</span>
      </Link>
    </main>
  );
}
