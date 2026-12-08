import { LazyMotion, domAnimation } from 'framer-motion';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import { parseLogs } from '../components/LogScopeLab';
import { SITE_CONFIG } from '../config/site';
import { LanguageProvider } from '../i18n/LanguageContext';

function renderAt(route = '/') {
  window.localStorage.clear();
  return render(
    <LazyMotion features={domAnimation}>
      <LanguageProvider>
        <MemoryRouter initialEntries={[route]}>
          <AppRoutes />
        </MemoryRouter>
      </LanguageProvider>
    </LazyMotion>
  );
}

describe('Alfredo’s Software Portfolio', () => {
  it('renders the hero headline, professional context and primary CTAs', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { name: /Software e automação para operações reais\./i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Conhecer os produtos/i)).toBeInTheDocument();
    expect(screen.getByText(/Ver projetos técnicos/i)).toBeInTheDocument();
    expect(screen.getByText(/Jogar TADSgraça Adventure/i)).toBeInTheDocument();
  });

  it('switches language between PT-BR and EN', () => {
    renderAt('/');
    const langBtns = screen.getAllByRole('button', { name: /Alterar idioma para inglês/i });
    fireEvent.click(langBtns[0]);
    expect(
      screen.getByRole('heading', { name: /Software and automation built for real operations\./i })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('preserves official DarkAgentBot legal links in products and footer', () => {
    renderAt('/');
    const termsLinks = screen.getAllByRole('link', { name: /Termos de Serviço/i });
    const privacyLinks = screen.getAllByRole('link', { name: /Política de Privacidade/i });
    expect(termsLinks.some((a) => a.getAttribute('href') === SITE_CONFIG.legal.darkAgentBotTerms)).toBe(true);
    expect(privacyLinks.some((a) => a.getAttribute('href') === SITE_CONFIG.legal.darkAgentBotPrivacy)).toBe(true);
  });

  it('switches product tabs including AlfredoRH as an integrated module and DarkAgentBot', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('tab', { name: 'AlfredoRH' }));
    expect(screen.getByText(/Módulo integrado ao ecossistema Pizza SaaS/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'DarkAgentBot' }));
    expect(screen.getByText(/Produto do ecossistema Dark Bots/i)).toBeInTheDocument();
  });

  it('activates TADSgraça Adventure iframe on demand inside CRT and shows full team credits', () => {
    renderAt('/');
    // Iframe should NOT be loaded before clicking play
    expect(screen.queryByTitle(/TADSgraça Adventure/i)).not.toBeInTheDocument();

    const playBtns = screen.getAllByRole('button', { name: /Ativar e Jogar Agora/i });
    fireEvent.click(playBtns[0]);
    const iframe = screen.getByTitle(/TADSgraça Adventure/i);
    expect(iframe).toBeInTheDocument();
    expect(iframe.getAttribute('src')).toBe(SITE_CONFIG.autoriaGameEmbedUrl);

    fireEvent.click(screen.getByRole('button', { name: /Créditos da equipe/i }));
    expect(screen.getByRole('link', { name: 'Leandro Moura' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Allefe Felipe' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Alfredo Santos' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Lucas Emanoel' })).toBeInTheDocument();
  });

  it('renders Underground Cyberpunk City interactive neon sign hotspots and Retro Taskbar Start menu', () => {
    renderAt('/');
    expect(screen.getByRole('button', { name: /Abrir distrito ML Lab/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Abrir LogScope/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Abrir Projetos Técnicos/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /START/i }));
    expect(screen.getByRole('dialog', { name: /Menu principal ALFREDO\.OS/i })).toBeInTheDocument();
  });

  it('renders dedicated project case study routes', async () => {
    renderAt('/projetos/pizza-saas');
    expect(
      await screen.findByRole('heading', { name: /Alfredo’s Software — Pizza SaaS & AlfredoRH/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Decisões de arquitetura/i)).toBeInTheDocument();
  });

  it('parses and normalizes synthetic logs accurately in LogScope Lab', () => {
    const parsed = parseLogs(
      '2026-04-10T18:03:02Z ERROR db-pool SQLException: Connection pool exhausted after 5000ms wait tenant=demo_alpha'
    );
    expect(parsed).toHaveLength(1);
    expect(parsed[0].level).toBe('ERROR');
    expect(parsed[0].service).toBe('db-pool');
    expect(parsed[0].signature).toContain('tenant=<TENANT>');
  });

  it('renders ML Lab Tech Dreamcore previews and only mounts Streamlit iframe with dark_theme after click', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Data Greenhouse' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /California Dream Predictor/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Blockchain Night Terminal/i })).toBeInTheDocument();

    // Iframe must NOT be mounted before clicking launch
    expect(screen.queryByTitle(/Data Greenhouse — Alfredo ML Lab/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Carregar Data Greenhouse/i }));
    const iframe = screen.getByTitle(/Data Greenhouse — Alfredo ML Lab/i);
    expect(iframe).toBeInTheDocument();
    expect(iframe.getAttribute('src')).toContain('?embed=true&embed_options=dark_theme');
  });
});
