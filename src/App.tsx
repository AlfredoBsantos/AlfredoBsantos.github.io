import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LanguageProvider } from './i18n/LanguageContext';
import { HomePage } from './pages/HomePage';

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const LogScopePage = lazy(() =>
  import('./pages/LogScopePage').then((m) => ({ default: m.LogScopePage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export function AppRoutes() {
  const location = useLocation();
  const isWorldHome = location.pathname === '/';

  return (
    <div className="min-h-screen overflow-x-clip bg-[#070B14] text-slate-100">
      {/* Navbar antiga preservada APENAS em rotas independentes (/projetos/:slug, /logscope) */}
      {!isWorldHome && <Navbar />}
      <Suspense
        fallback={
          <div className="flex min-h-[50vh] items-center justify-center font-mono text-xs text-slate-400">
            Carregando...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
          <Route path="/logscope" element={<LogScopePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      {!isWorldHome && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
