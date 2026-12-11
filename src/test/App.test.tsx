import { LazyMotion, domAnimation } from 'framer-motion';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import { parseLogs } from '../components/LogScopeLab';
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
    const welcomeDialog = screen.getByRole('dialog', { name: /ALFREDO\.OS/i });
    expect(screen.getAllByRole('heading', { name: /A World Beneath the Code/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Alfredo Santos/i)).toBeInTheDocument();
    expect(screen.getByText(/Backend, Java, Python, APIs/i)).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /Sobre & Stack/i })).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /Projetos/i })).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /ML LAB/i })).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /CRT Game/i })).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /Explorar Universo/i })).toBeInTheDocument();
  });

  it('switches language between PT-BR and EN', () => {
    renderAt('/');
    fireEvent.click(screen.getByTestId('os-locale-toggle'));
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('EN')).toBeInTheDocument();
    expect(screen.getByText(/Explore Universe/i)).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('os-start-button'));
    const menu = screen.getByRole('dialog', { name: /ALFREDO\.OS main menu/i });
    expect(within(menu).getByRole('button', { name: /About me/i })).toBeInTheDocument();
    expect(within(menu).getByRole('button', { name: /Settings/i })).toBeInTheDocument();
  });

  it('preserves official DarkAgentBot legal links in products and footer', () => {
    const { container } = renderAt('/');
    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(
      within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', { name: /Produtos/i })
    );
    fireEvent.click(screen.getByRole('tab', { name: 'DarkAgentBot' }));
    expect(container.querySelector('a[href="https://alfredobsantos.github.io/darkagentbot-legal/"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="https://alfredobsantos.github.io/darkagentbot-legal/terms.html"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="https://alfredobsantos.github.io/darkagentbot-legal/privacy.html"]')).toBeInTheDocument();
  });

  it('switches product tabs including AlfredoRH as an integrated module and DarkAgentBot', () => {
    renderAt('/');
    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(
      within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', { name: /Produtos/i })
    );
    expect(screen.getAllByText(/AlfredoRH/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('tab', { name: 'DarkAgentBot' }));
    expect(screen.getByText(/Produto do ecossistema Dark Bots/i)).toBeInTheDocument();
  });

  it('activates TADSgraça Adventure iframe on demand inside CRT and shows full team credits', () => {
    const { container } = renderAt('/');
    // Iframe should NOT be loaded before clicking play
    expect(container.querySelector('iframe[title*="TADSgraça Adventure"]')).toBeNull();

    const playBtns = screen.getAllByRole('button', { name: /Ativar e Jogar Agora — TADSgraça Adventure/i });
    fireEvent.click(playBtns[0]);
    const iframe = container.querySelector('iframe[title*="TADSgraça Adventure"]');
    expect(iframe).toBeInTheDocument();
    expect(iframe?.getAttribute('src')).toBe('/AutoriaGame/');

    fireEvent.click(screen.getByRole('button', { name: /CRT Game/i }));
    expect(screen.getByText(/• Alfredo Santos/i)).toBeInTheDocument();
    expect(screen.getByText(/• Augusto Seemann/i)).toBeInTheDocument();
    expect(screen.getByText(/• Danilo Henrique/i)).toBeInTheDocument();
    expect(screen.getByText(/• Victor Henrique/i)).toBeInTheDocument();
  });

  it('renders Underground Cyberpunk City interactive neon sign hotspots and Retro Taskbar Start menu', () => {
    const { container } = renderAt('/');
    expect(container.querySelector('[data-action-id="ml-lab"]')).toBeInTheDocument();
    expect(container.querySelector('[data-action-id="logscope"]')).toBeInTheDocument();
    expect(container.querySelector('[data-action-id="projetos"]')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-action-id="alfredo-tower"]').length).toBeGreaterThanOrEqual(1);
    expect(container.querySelector('[data-action-id="crt-game"]')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('os-start-button'));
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
    const { container } = renderAt('/');
    const mlLabLandmark = container.querySelector('[data-action-id="ml-lab"]');
    expect(mlLabLandmark).toBeInTheDocument();
    fireEvent.click(mlLabLandmark!);

    expect(screen.getByRole('heading', { name: 'Data Greenhouse' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /California Dream Predictor/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Blockchain Night Terminal/i })).toBeInTheDocument();

    // Iframe must NOT be mounted before clicking launch
    expect(container.querySelector('iframe[title*="Alfredo ML Lab"]')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Carregar Data Greenhouse/i }));
    const iframe = screen.getByTitle(/Data Greenhouse — Alfredo ML Lab/i);
    expect(iframe).toBeInTheDocument();
    expect(iframe.getAttribute('src')).toContain('?embed=true&embed_options=dark_theme');
  });

  it('exposes authorized LinkedIn, GitHub, mailto, copy email, and pending resume handling across PT-BR and EN', async () => {
    const { container } = renderAt('/');
    // Welcome window exposes GitHub, LinkedIn, and mailto
    expect(
      container.querySelector('a[href="https://www.linkedin.com/in/alfredo-santos-08230121a"]')
    ).toBeInTheDocument();
    expect(container.querySelector('a[href="https://github.com/AlfredoBsantos"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="mailto:alfredohenrique199@gmail.com"]')).toBeInTheDocument();

    // Start menu renders live LinkedIn link (no "Em breve")
    fireEvent.click(screen.getByTestId('os-start-button'));
    const startMenu = document.getElementById('alfredo-os-start-menu')!;
    const linkedinStart = within(startMenu).getByRole('link', { name: /LinkedIn/i });
    expect(linkedinStart).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/alfredo-santos-08230121a'
    );
    expect(linkedinStart).toHaveAttribute('target', '_blank');
    expect(within(startMenu).queryByText(/Em breve|Soon/i)).not.toBeInTheDocument();

    // Contact window shows mailto, copy email feedback, and pending resume without broken link
    fireEvent.click(within(startMenu).getByRole('button', { name: /Contato/i }));
    expect(screen.getByText(/Currículo PDF \(sob solicitação\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Copiar e-mail/i }));
    expect(await screen.findByText(/E-mail copiado!/i)).toBeInTheDocument();

    // Switch to EN preserves URLs and translates labels
    fireEvent.click(screen.getByTestId('os-locale-toggle'));
    expect(screen.getByText(/Resume PDF \(on request\)/i)).toBeInTheDocument();
    expect(
      container.querySelector('a[href="https://www.linkedin.com/in/alfredo-santos-08230121a"]')
    ).toBeInTheDocument();
    expect(container.querySelector('a[href="mailto:alfredohenrique199@gmail.com"]')).toBeInTheDocument();
  });
});
