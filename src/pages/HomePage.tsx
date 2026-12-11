import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { WorldPureCanvas } from '../components/world/WorldPureCanvas';
import { WorldEngine } from '../world/WorldEngine';
import { useLanguage } from '../i18n/LanguageContext';

export function HomePage() {
  const { locale } = useLanguage();
  const [searchParams] = useSearchParams();
  const worldParam = searchParams.get('world');
  const isClassicFallback = worldParam === 'classic' || worldParam === 'v1';

  useEffect(() => {
    document.title =
      locale === 'pt'
        ? 'ALFREDO.OS | A World Beneath the Code'
        : 'ALFREDO.OS | A World Beneath the Code';
  }, [locale]);

  return (
    <main id="conteudo-principal">
      {isClassicFallback ? (
        <WorldPureCanvas />
      ) : (
        <WorldEngine
          enabledRegions={['sky-islands', 'sky-descent', 'surface', 'roots', 'underground-city']}
        />
      )}
    </main>
  );
}
