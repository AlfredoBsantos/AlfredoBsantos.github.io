import { useEffect } from 'react';
import { CRTGameStation } from '../components/world/CRTGameStation';
import { RootsTransition } from '../components/world/RootsTransition';
import { SkyIslands } from '../components/world/SkyIslands';
import { SkyToSurface } from '../components/world/SkyToSurface';
import { UndergroundCity } from '../components/world/UndergroundCity';
import { useLanguage } from '../i18n/LanguageContext';

export function HomePage() {
  const { locale } = useLanguage();

  useEffect(() => {
    document.title =
      locale === 'pt'
        ? 'ALFREDO.OS | Alfredo’s Software — SaaS, Backend, Automação e IA'
        : 'ALFREDO.OS | Alfredo’s Software — SaaS, Backend, Automation & AI';
  }, [locale]);

  return (
    <main id="conteudo-principal">
      <SkyIslands />
      <SkyToSurface />
      <CRTGameStation />
      <RootsTransition />
      <UndergroundCity />
    </main>
  );
}
