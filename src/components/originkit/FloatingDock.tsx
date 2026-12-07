import { motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  Gamepad2,
  Home,
  Layers,
  Mail,
  Terminal,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Adapted from OriginKit "dock" navigation for quick section jumping on desktop.
 */
export function FloatingDock() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const items = [
    { href: '/#inicio', icon: Home, label: locale === 'pt' ? 'Início' : 'Home' },
    { href: '/#produtos', icon: Layers, label: locale === 'pt' ? 'Produtos' : 'Products' },
    { href: '/#projetos', icon: Terminal, label: locale === 'pt' ? 'Projetos' : 'Projects' },
    { href: '/#jogo', icon: Gamepad2, label: locale === 'pt' ? 'Jogue' : 'Play' },
    { href: '/#trajetoria', icon: Briefcase, label: locale === 'pt' ? 'Trajetória' : 'Experience' },
    { href: '/#tecnologias', icon: Cpu, label: locale === 'pt' ? 'Tecnologias' : 'Tech Stack' },
    { href: '/#contato', icon: Mail, label: locale === 'pt' ? 'Contato' : 'Contact' },
  ];

  return (
    <nav
      aria-label={locale === 'pt' ? 'Navegação rápida flutuante' : 'Quick floating navigation'}
      className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-2xl border border-slate-700/70 bg-slate-950/85 px-2.5 py-2 shadow-2xl backdrop-blur-md lg:flex"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <motion.a
            key={item.href}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.08 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-800/90 hover:text-sky-300"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span className="pointer-events-none absolute -top-9 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-medium whitespace-nowrap text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              {item.label}
            </span>
          </motion.a>
        );
      })}
    </nav>
  );
}
