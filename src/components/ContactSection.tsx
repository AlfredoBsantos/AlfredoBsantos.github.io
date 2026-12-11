import { useState } from 'react';
import { Check, Copy, FileDown, Mail, MessageSquare } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './originkit/MagneticButton';

export function ContactSection() {
  const { locale } = useLanguage();
  const { linkedinUrl, email, resumeUrl } = SITE_CONFIG.social;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard?.writeText(email);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="contato" className="py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0B1325] to-slate-950 p-8 text-center sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'pt' ? 'Contato & Oportunidades' : 'Contact & Opportunities'}</span>
            </div>

            <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {locale === 'pt'
                ? 'Tem um projeto, uma oportunidade ou um problema interessante para resolver?'
                : 'Have a project, an engineering role, or an interesting problem to solve?'}
            </h2>

            <p className="mt-3 text-lg font-medium text-sky-300">
              {locale === 'pt' ? 'Vamos conversar.' : 'Let’s talk.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </MagneticButton>

              {linkedinUrl ? (
                <MagneticButton
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                </MagneticButton>
              ) : (
                <span
                  title={
                    locale === 'pt'
                      ? 'URL do LinkedIn aguardando confirmação de Alfredo'
                      : 'LinkedIn URL pending confirmation by Alfredo'
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-sm text-slate-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'pt' ? 'LinkedIn (em breve)' : 'LinkedIn (coming soon)'}
                  </span>
                </span>
              )}

              {resumeUrl ? (
                <MagneticButton
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <FileDown className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{locale === 'pt' ? 'Baixar currículo' : 'Download resume'}</span>
                </MagneticButton>
              ) : (
                <span
                  title={
                    locale === 'pt'
                      ? 'Link do currículo em PDF aguardando publicação'
                      : 'PDF resume link pending publication'
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-sm text-slate-400"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'pt' ? 'Currículo PDF (sob solicitação)' : 'Resume PDF (on request)'}
                  </span>
                </span>
              )}

              {email ? (
                <>
                  <MagneticButton href={`mailto:${email}`} variant="ghost">
                    <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>{email}</span>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    )}
                    <span>
                      {copiedEmail
                        ? locale === 'pt'
                          ? 'E-mail copiado!'
                          : 'Email copied!'
                        : locale === 'pt'
                          ? 'Copiar e-mail'
                          : 'Copy email'}
                    </span>
                  </button>
                </>
              ) : (
                <MagneticButton
                  href={`${SITE_CONFIG.githubUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                >
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>
                    {locale === 'pt' ? 'Entrar em contato via GitHub' : 'Reach out via GitHub'}
                  </span>
                </MagneticButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
