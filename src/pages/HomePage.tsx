import { useEffect } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { GameSection } from '../components/GameSection';
import { Hero } from '../components/Hero';
import { LogScopeLab } from '../components/LogScopeLab';
import { MLLabSection } from '../components/MLLabSection';
import { ProductsSection } from '../components/ProductsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { TechStackSection } from '../components/TechStackSection';
import { useLanguage } from '../i18n/LanguageContext';

export function HomePage() {
  const { locale } = useLanguage();

  useEffect(() => {
    document.title =
      locale === 'pt'
        ? 'Alfredo’s Software | SaaS, Backend, Automação e IA'
        : 'Alfredo’s Software | SaaS, Backend, Automation & AI';
  }, [locale]);

  return (
    <main id="conteudo-principal">
      <Hero />
      <ProductsSection />
      <ProjectsSection />
      <MLLabSection />

      {/* Embedded preview of LogScope Lab right after Projects */}
      <section aria-label="LogScope Preview" className="border-b border-slate-800/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LogScopeLab compact />
        </div>
      </section>

      <GameSection />
      <ExperienceSection />
      <TechStackSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
