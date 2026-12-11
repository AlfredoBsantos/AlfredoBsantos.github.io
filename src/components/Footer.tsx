import { ExternalLink, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="border-t border-slate-800/80 bg-[#060A14] pb-24 pt-12 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-display text-base font-bold text-slate-100">
              {SITE_CONFIG.brandName}
            </div>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-400">
              {locale === 'pt'
                ? 'Software, APIs, automação e inteligência artificial para operações reais — por Alfredo Santos.'
                : 'Software, APIs, automation, and AI for real-world operations — by Alfredo Santos.'}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              {locale === 'pt' ? 'Navegação' : 'Navigation'}
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li>
                <a href="/#produtos" className="hover:text-sky-300">
                  {locale === 'pt' ? 'Produtos' : 'Products'}
                </a>
              </li>
              <li>
                <a href="/#projetos" className="hover:text-sky-300">
                  {locale === 'pt' ? 'Projetos Técnicos' : 'Technical Projects'}
                </a>
              </li>
              <li>
                <Link to="/logscope" className="hover:text-sky-300">
                  LogScope — Log Analysis Lab
                </Link>
              </li>
              <li>
                <a href="/#jogo" className="hover:text-sky-300">
                  TADSgraça Adventure
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              {locale === 'pt' ? 'Documentação Legal (DarkAgentBot)' : 'Legal Docs (DarkAgentBot)'}
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href={SITE_CONFIG.legal.darkAgentBotHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300"
                >
                  <span>DarkAgentBot Portal</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.legal.darkAgentBotTerms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300"
                >
                  <span>{locale === 'pt' ? 'Termos de Serviço' : 'Terms of Service'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.legal.darkAgentBotPrivacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300"
                >
                  <span>{locale === 'pt' ? 'Política de Privacidade' : 'Privacy Policy'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} · {SITE_CONFIG.ownerName}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-300"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>github.com/AlfredoBsantos</span>
            </a>
            {SITE_CONFIG.social.linkedinUrl && (
              <a
                href={SITE_CONFIG.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-300"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
            {SITE_CONFIG.social.email && (
              <a
                href={`mailto:${SITE_CONFIG.social.email}`}
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-300"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.social.email}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
