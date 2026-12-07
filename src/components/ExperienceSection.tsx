import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_TIMELINE, t } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export function ExperienceSection() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="trajetoria" className="border-b border-slate-800/80 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Trajetória Profissional & Formação' : 'Experience & Education'}</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {locale === 'pt'
              ? 'Base acadêmica sólida e prática em sistemas reais'
              : 'Solid academic foundation paired with production engineering'}
          </h2>
        </div>

        <ol className="relative mt-12 space-y-8 border-l border-slate-800 pl-6 sm:pl-8">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <motion.li
              key={`${item.org}-${idx}`}
              initial={prefersReducedMotion ? false : { opacity: 0.92, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-400 bg-[#080D1A] sm:-left-[39px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              </span>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-sky-400">
                    {t(item.period, locale)}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {t(item.type, locale)}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-slate-50">
                  {t(item.role, locale)}
                </h3>
                <p className="text-sm font-medium text-sky-200/90">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {t(item.summary, locale)}
                </p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.bullets[locale].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/80"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
