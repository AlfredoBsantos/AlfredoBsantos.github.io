import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { LanguageProvider } from '../i18n/LanguageContext';
import { computeParallaxOffsetPx, isRegionNearViewport } from '../world/useWorldParallax';

function renderWorldRoute(initialEntry: string) {
  window.localStorage.clear();
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes />
      </MemoryRouter>
    </LanguageProvider>
  );
}

describe('WorldEngine (?world=v2) — Checkpoint C.1 Centralized Parallax Engine', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 768, writable: true, configurable: true });
  });

  it('serves WorldEngine on default / and preserves WorldPureCanvas rollback via ?world=classic', () => {
    const defaultRender = renderWorldRoute('/');
    expect(defaultRender.container.querySelector('[data-world-engine="v2"]')).not.toBeNull();
    defaultRender.unmount();

    const classicRender = renderWorldRoute('/?world=classic');
    expect(classicRender.container.querySelector('[data-world-engine="v2"]')).toBeNull();
    expect(screen.getByLabelText('Sky Islands')).toBeInTheDocument();
  });

  it('mounts all 5 regions, 102 declarative nodes, and activates parallax engine by default on /?world=v2', () => {
    const { container } = renderWorldRoute('/?world=v2');
    const engine = container.querySelector('[data-world-engine="v2"]');
    expect(engine).not.toBeNull();
    expect(engine?.getAttribute('data-parallax-enabled')).toBe('true');
    expect(engine?.getAttribute('data-ambient-enabled')).toBe('true');
    expect(engine?.getAttribute('data-static-mode')).toBe('false');

    for (const region of ['sky-islands', 'sky-descent', 'surface', 'roots', 'underground-city']) {
      expect(container.querySelector(`[data-world-region="${region}"]`)).not.toBeNull();
    }

    const nodes = container.querySelectorAll('[data-world-node]');
    expect(nodes.length).toBe(105);

    for (const grp of [
      'crt-station-group',
      'tower-group',
      'ml-lab-group',
      'logscope-group',
      'projetos-group',
    ]) {
      expect(container.querySelector(`[data-world-group="${grp}"]`)).not.toBeNull();
    }

    for (const actionId of ['alfredo-tower', 'crt-game', 'ml-lab', 'logscope', 'projetos']) {
      expect(container.querySelector(`[data-action-id="${actionId}"]`)).not.toBeNull();
    }

    expect(screen.queryByLabelText('World Debug Overlay')).toBeNull();
  });

  it('runs CRT station power-on and mounts iframe on click', () => {
    const { container } = renderWorldRoute('/?world=v2');
    const powerBtn = screen.getByRole('button', {
      name: /Ativar e Jogar Agora — TADSgraça Adventure/i,
    });
    fireEvent.click(powerBtn);

    const crtCavity = container.querySelector('[data-testid="crt-screen-cavity"]');
    const iframe = crtCavity?.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('src')).toBe('/AutoriaGame/');
  });

  it('enables WorldDebugOverlay across all 5 regions on /?world=v2&worldDebug=1', () => {
    const { container } = renderWorldRoute('/?world=v2&worldDebug=1');
    expect(screen.getByLabelText('World Debug Overlay')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-node-type="cloud"]').length).toBe(12);

    fireEvent.click(screen.getByRole('button', { name: 'cloud' }));
    expect(container.querySelectorAll('[data-node-type="cloud"]').length).toBe(0);
  });

  it('preserves standalone /logscope route without regression', () => {
    renderWorldRoute('/logscope');
    expect(screen.getByText(/LogScope/i)).toBeInTheDocument();
  });

  it('computes accurate 100%-baseline parallax offsets and viewport-proximity gating', () => {
    expect(
      computeParallaxOffsetPx({
        parallaxPct: 100,
        scrollY: 1400,
        viewportHeight: 900,
        docHeight: 5290,
        sectionTop: 1330,
        sectionHeight: 680,
        regionId: 'surface',
        isMobile: false,
      })
    ).toBe(0);

    expect(
      computeParallaxOffsetPx({
        parallaxPct: 26,
        scrollY: 0,
        viewportHeight: 900,
        docHeight: 5290,
        sectionTop: 0,
        sectionHeight: 810,
        regionId: 'sky-islands',
        isMobile: false,
      })
    ).toBe(0);

    expect(
      computeParallaxOffsetPx({
        parallaxPct: 20,
        scrollY: 4390,
        viewportHeight: 900,
        docHeight: 5290,
        sectionTop: 4330,
        sectionHeight: 960,
        regionId: 'underground-city',
        isMobile: false,
      })
    ).toBe(0);

    const distant = computeParallaxOffsetPx({
      parallaxPct: 25,
      scrollY: 1200,
      viewportHeight: 900,
      docHeight: 5290,
      sectionTop: 810,
      sectionHeight: 520,
      regionId: 'sky-descent',
      isMobile: false,
    });
    const foreground = computeParallaxOffsetPx({
      parallaxPct: 122,
      scrollY: 1200,
      viewportHeight: 900,
      docHeight: 5290,
      sectionTop: 810,
      sectionHeight: 520,
      regionId: 'sky-descent',
      isMobile: false,
    });
    expect(distant).toBeGreaterThan(0);
    expect(foreground).toBeLessThan(0);

    const clampedBackdrop = computeParallaxOffsetPx({
      parallaxPct: 5,
      scrollY: 2500,
      viewportHeight: 900,
      docHeight: 5290,
      sectionTop: 0,
      sectionHeight: 810,
      regionId: 'sky-islands',
      isMobile: false,
      isBackdrop: true,
    });
    expect(Math.abs(clampedBackdrop)).toBeLessThanOrEqual(32);

    expect(isRegionNearViewport(0, 810, 0, 900)).toBe(true);
    expect(isRegionNearViewport(4330, 960, 0, 900)).toBe(false);
  });

  it('toggles parallax off via WorldDebugOverlay and honors prefers-reduced-motion', () => {
    const { container, unmount } = renderWorldRoute('/?world=v2&worldDebug=1');
    const engine = container.querySelector('[data-world-engine="v2"]')!;
    const checkbox = screen.getByLabelText('Static Mode (Parallax OFF)') as HTMLInputElement;

    expect(checkbox.checked).toBe(false);
    expect(engine.getAttribute('data-parallax-enabled')).toBe('true');

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
    expect(engine.getAttribute('data-parallax-enabled')).toBe('false');
    expect(engine.getAttribute('data-static-mode')).toBe('true');

    const firstTarget = container.querySelector<HTMLElement>('[data-parallax-target="true"]');
    expect(firstTarget?.style.getPropertyValue('--parallax-y')).toBe('0px');
    unmount();

    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const reducedRender = renderWorldRoute('/?world=v2&worldDebug=1');
    const reducedEngine = reducedRender.container.querySelector('[data-world-engine="v2"]')!;
    expect(reducedEngine.getAttribute('data-reduced-motion')).toBe('true');
    expect(reducedEngine.getAttribute('data-parallax-enabled')).toBe('false');
  });

  it('shares identical parallax group transform for physically connected buildings and platforms', () => {
    Object.defineProperty(window, 'innerHeight', { value: 900, writable: true, configurable: true });
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    });

    const { container } = renderWorldRoute('/?world=v2');
    const regions = Array.from(container.querySelectorAll<HTMLElement>('[data-world-region]'));
    const rects: Record<string, { top: number; height: number }> = {
      'sky-islands': { top: 0, height: 810 },
      'sky-descent': { top: 810, height: 520 },
      surface: { top: 1330, height: 680 },
      roots: { top: 2010, height: 2320 },
      'underground-city': { top: 4330, height: 960 },
    };
    regions.forEach((sec) => {
      const id = sec.getAttribute('data-world-region')!;
      vi.spyOn(sec, 'getBoundingClientRect').mockImplementation(() => {
        const y = window.scrollY || 0;
        const top = rects[id].top - y;
        return {
          x: 0,
          y: top,
          top,
          left: 0,
          bottom: top + rects[id].height,
          right: 1440,
          width: 1440,
          height: rects[id].height,
          toJSON: () => ({}),
        } as DOMRect;
    });
      });

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 4000, writable: true, configurable: true });
      window.dispatchEvent(new Event('resize'));
    });

    const tower = container.querySelector<HTMLElement>('[data-world-node="alfredo-tower"]')!;
    const platform3 = container.querySelector<HTMLElement>('[data-world-node="platform-03"]')!;
    const mlLab = container.querySelector<HTMLElement>('[data-world-node="ml-lab"]')!;
    const platform1 = container.querySelector<HTMLElement>('[data-world-node="platform-01"]')!;

    expect(tower.getAttribute('data-parallax-group')).toBe('tower-group');
    expect(platform3.getAttribute('data-parallax-group')).toBe('tower-group');
    expect(tower.style.getPropertyValue('--parallax-y')).toBe(
      platform3.style.getPropertyValue('--parallax-y')
    );
    expect(tower.style.getPropertyValue('--parallax-y')).not.toBe('0px');

    expect(mlLab.getAttribute('data-parallax-group')).toBe('ml-lab-group');
    expect(platform1.getAttribute('data-parallax-group')).toBe('ml-lab-group');
    expect(mlLab.style.getPropertyValue('--parallax-y')).toBe('0px');
    expect(platform1.style.getPropertyValue('--parallax-y')).toBe('0px');
  });

  it('toggles Ambient Animations independently from Static Mode (Parallax OFF) in WorldDebugOverlay', () => {
    const { container } = renderWorldRoute('/?world=v2&worldDebug=1');
    const engine = container.querySelector('[data-world-engine="v2"]')!;
    const parallaxCheckbox = screen.getByLabelText('Static Mode (Parallax OFF)') as HTMLInputElement;
    const ambientCheckbox = screen.getByLabelText('Ambient Animations') as HTMLInputElement;

    expect(ambientCheckbox.checked).toBe(true);
    expect(engine.getAttribute('data-ambient-enabled')).toBe('true');
    expect(engine.getAttribute('data-parallax-enabled')).toBe('true');

    fireEvent.click(ambientCheckbox);
    expect(ambientCheckbox.checked).toBe(false);
    expect(engine.getAttribute('data-ambient-enabled')).toBe('false');
    expect(engine.getAttribute('data-parallax-enabled')).toBe('true');

    fireEvent.click(parallaxCheckbox);
    fireEvent.click(ambientCheckbox);
    expect(engine.getAttribute('data-parallax-enabled')).toBe('false');
    expect(engine.getAttribute('data-ambient-enabled')).toBe('true');
  });

  it('isolates ambient layers from parallax targets and keeps fixed buildings and terrain stationary', () => {
    const { container } = renderWorldRoute('/?world=v2');
    const ambientLayers = Array.from(container.querySelectorAll<HTMLElement>('[data-ambient-layer]'));
    expect(ambientLayers.length).toBeGreaterThan(20);

    for (const layer of ambientLayers) {
      expect(layer.getAttribute('data-parallax-target')).toBeNull();
      expect(layer.closest('[data-parallax-target="true"]')).not.toBeNull();
    }

    for (const fixedId of [
      'alfredo-tower',
      'ml-lab',
      'logscope',
      'projetos',
      'platform-01',
      'platform-02',
      'platform-03',
      'platform-04',
      'crt-monitor',
      'geological-structure',
      'distant-mountains',
      'green-hills',
      'dense-forest',
    ]) {
      const node = container.querySelector(`[data-world-node="${fixedId}"]`)!;
      expect(node).not.toBeNull();
      expect(node.querySelector('[data-ambient-layer="float"]')).toBeNull();
      expect(node.querySelector('[data-ambient-layer="sway"]')).toBeNull();
      expect(node.querySelector('[data-ambient-layer="cloud-drift"]')).toBeNull();
    }
  });

  it('suspends offscreen regions via IntersectionObserver and disables ambient animations on reduced motion', () => {
    let capturedCb: IntersectionObserverCallback | null = null;
    class ControllableIO {
      constructor(cb: IntersectionObserverCallback) {
        capturedCb = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    const OriginalIO = window.IntersectionObserver;
    window.IntersectionObserver = ControllableIO as unknown as typeof IntersectionObserver;

    try {
      const { container, unmount } = renderWorldRoute('/?world=v2');
      const skySec = container.querySelector<HTMLElement>('[data-world-region="sky-islands"]')!;
      const citySec = container.querySelector<HTMLElement>('[data-world-region="underground-city"]')!;

      act(() => {
        capturedCb?.(
          [
            { target: skySec, isIntersecting: true } as unknown as IntersectionObserverEntry,
            { target: citySec, isIntersecting: false } as unknown as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver
        );
      });

      expect(skySec.getAttribute('data-region-active')).toBe('true');
      expect(citySec.getAttribute('data-region-active')).toBe('false');
      unmount();
    } finally {
      window.IntersectionObserver = OriginalIO;
    }

    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const reducedRender = renderWorldRoute('/?world=v2&worldDebug=1');
    const reducedEngine = reducedRender.container.querySelector('[data-world-engine="v2"]')!;
    expect(reducedEngine.getAttribute('data-reduced-motion')).toBe('true');
    expect(reducedEngine.getAttribute('data-ambient-enabled')).toBe('false');
    expect(reducedEngine.getAttribute('data-parallax-enabled')).toBe('false');
  });

  it('mounts CRT reflection and region particles as non-blocking (pointer-events-none) within count bounds', () => {
    const { container } = renderWorldRoute('/?world=v2');
    const bounds: Record<string, number> = {
      'sky-islands': 10,
      'sky-descent': 6,
      surface: 14,
      roots: 12,
      'underground-city': 20,
    };

    for (const [region, maxCount] of Object.entries(bounds)) {
      const wrap = container.querySelector(`[data-world-particles="${region}"]`);
      expect(wrap).not.toBeNull();
      expect(wrap?.className).toContain('pointer-events-none');
      const count = wrap?.querySelectorAll('[data-particle-id]').length ?? 0;
      expect(count).toBeGreaterThan(0);
      expect(count).toBeLessThanOrEqual(maxCount);
    }

    fireEvent.click(screen.getByRole('button', { name: /Ativar e Jogar Agora — TADSgraça Adventure/i }));
    const reflection = container.querySelector('[data-ambient-crt-reflection="true"]');
    expect(reflection).not.toBeNull();
    expect(reflection?.className).toContain('pointer-events-none');
    expect(container.querySelector('[data-testid="crt-screen-cavity"] iframe')).not.toBeNull();
  });
});

describe('WorldEngine (?world=v2) — Checkpoint C.5 Retro OS Interface', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'innerWidth', { value: 1280, writable: true, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });
  });

  it('mounts fixed RetroTaskbar, START menu with expected entries, and initial Welcome window outside WorldEngine parallax', () => {
    const { container } = renderWorldRoute('/?world=v2');

    const engine = container.querySelector('[data-world-engine="v2"]')!;
    const osLayer = container.querySelector('[data-os-layer="retro-os"]')!;
    const taskbar = container.querySelector('[data-os-taskbar="true"]')!;

    expect(osLayer).not.toBeNull();
    expect(taskbar).not.toBeNull();
    // OS layer must stay structurally separate from parallax container
    expect(engine.contains(osLayer)).toBe(false);

    const welcomeWin = container.querySelector('[data-os-window="welcome"]')!;
    expect(welcomeWin).not.toBeNull();
    expect(welcomeWin).toHaveTextContent(/ALFREDO\.OS/i);
    expect(welcomeWin).toHaveTextContent(/A World Beneath the Code/i);

    // Open START menu and verify required entries + Escape closes START first
    const startBtn = screen.getByTestId('os-start-button');
    fireEvent.click(startBtn);
    const startMenu = document.getElementById('alfredo-os-start-menu')!;
    expect(startMenu).toBeInTheDocument();

    for (const label of [
      'Sobre mim',
      'Projetos',
      'Produtos',
      'Trajetória',
      'ML LAB',
      'LOGSCOPE',
      'TADSgraça Adventure',
      'Contato',
      'GitHub',
      'LinkedIn',
      'Configurações',
    ]) {
      expect(startMenu).toHaveTextContent(label);
    }

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(document.getElementById('alfredo-os-start-menu')).toBeNull();
    // Welcome remains open until Escape is pressed again
    expect(container.querySelector('[data-os-window="welcome"]')).not.toBeNull();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(container.querySelector('[data-os-window="welcome"]')).toBeNull();
  });

  it('supports window minimize, restore from taskbar, multi-window focus zIndex, and close', () => {
    const { container } = renderWorldRoute('/?world=v2');

    // Minimize Welcome
    fireEvent.click(
      screen.getByRole('button', { name: /Minimizar ALFREDO\.OS — A World Beneath the Code/i })
    );
    expect(container.querySelector('[data-os-window="welcome"]')).toBeNull();
    const welcomeTab = container.querySelector('[data-os-taskbar-window="welcome"]')!;
    expect(welcomeTab.getAttribute('data-os-minimized')).toBe('true');

    // Open About and Projects from START menu (scoped inside START menu)
    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', { name: /Sobre mim/i }));
    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', { name: /^Projetos$/i }));

    const aboutWin = container.querySelector<HTMLElement>('[data-os-window="about"]')!;
    const projWin = container.querySelector<HTMLElement>('[data-os-window="projects"]')!;
    expect(aboutWin).not.toBeNull();
    expect(projWin).not.toBeNull();
    expect(Number(projWin.style.zIndex)).toBeGreaterThan(Number(aboutWin.style.zIndex));

    // Focus About via taskbar brings it on top
    fireEvent.click(container.querySelector('[data-os-taskbar-window="about"]')!);
    expect(Number(aboutWin.style.zIndex)).toBeGreaterThan(Number(projWin.style.zIndex));

    // Restore minimized Welcome
    fireEvent.click(container.querySelector('[data-os-taskbar-window="welcome"]')!);
    expect(container.querySelector('[data-os-window="welcome"]')).not.toBeNull();

    // Close Projects
    fireEvent.click(
      screen.getByRole('button', { name: /Fechar Projetos & Arquitetura/i })
    );
    expect(container.querySelector('[data-os-window="projects"]')).toBeNull();
  });

  it('connects world landmark actionIds (alfredo-tower, ml-lab, logscope, projetos, crt-game) to OS windows', () => {
    const { container } = renderWorldRoute('/?world=v2');

    // Dismiss initial welcome window first
    fireEvent.click(
      screen.getByRole('button', { name: /Fechar ALFREDO\.OS — A World Beneath the Code/i })
    );

    const pairs: Array<{ actionId: string; windowId: string }> = [
      { actionId: 'ml-lab', windowId: 'ml-lab' },
      { actionId: 'logscope', windowId: 'logscope' },
      { actionId: 'projetos', windowId: 'projects' },
      { actionId: 'alfredo-tower', windowId: 'welcome' },
    ];

    for (const { actionId, windowId } of pairs) {
      const btn = container.querySelector<HTMLButtonElement>(`[data-action-id="${actionId}"]`)!;
      expect(btn).not.toBeNull();
      fireEvent.click(btn);
      expect(container.querySelector(`[data-os-window="${windowId}"]`)).not.toBeNull();
    }

    // crt-game landmark boots live CRT iframe directly; START item opens crt-game info window
    const crtActionBtn = container.querySelector<HTMLButtonElement>('[data-action-id="crt-game"]')!;
    expect(crtActionBtn).not.toBeNull();
    fireEvent.click(crtActionBtn);
    expect(container.querySelector('[data-testid="crt-screen-cavity"] iframe')).not.toBeNull();

    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(
      within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', {
        name: /TADSgraça Adventure/i,
      })
    );
    expect(container.querySelector('[data-os-window="crt-game"]')).not.toBeNull();
  });

  it('switches PT-BR and EN across Taskbar, START menu, and active windows', () => {
    const { container } = renderWorldRoute('/?world=v2');
    const langBtn = screen.getByTestId('os-locale-toggle');
    expect(langBtn).toHaveTextContent('PT-BR');

    fireEvent.click(langBtn);
    expect(langBtn).toHaveTextContent('EN');
    expect(container.querySelector('[data-os-window="welcome"]')).toHaveTextContent(
      /Explore Universe/i
    );

    fireEvent.click(screen.getByTestId('os-start-button'));
    const menu = document.getElementById('alfredo-os-start-menu')!;
    expect(menu).toHaveTextContent('About me');
    expect(menu).toHaveTextContent('Settings');
  });

  it('preserves playable CRT game while Taskbar/windows are active and keeps OS windows unaffected by parallax transforms', () => {
    const { container } = renderWorldRoute('/?world=v2');

    // Verify parallax target never wraps OS layer or windows
    const welcomeWin = container.querySelector<HTMLElement>('[data-os-window="welcome"]')!;
    expect(welcomeWin.closest('[data-parallax-target]')).toBeNull();
    expect(welcomeWin.style.transform).toBe('');

    // Activate CRT power button even while welcome window + taskbar exist
    const powerBtn = screen.getByRole('button', {
      name: /Ativar e Jogar Agora — TADSgraça Adventure/i,
    });
    fireEvent.click(powerBtn);
    expect(container.querySelector('[data-testid="crt-screen-cavity"] iframe')).not.toBeNull();
  });

  it('syncs Settings window toggles with WorldEngine engine attributes and clamps layout cleanly on mobile viewports', () => {
    Object.defineProperty(window, 'innerWidth', { value: 390, writable: true, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 844, writable: true, configurable: true });

    const { container } = renderWorldRoute('/?world=v2');
    const engine = container.querySelector('[data-world-engine="v2"]')!;
    const welcomeWin = container.querySelector<HTMLElement>('[data-os-window="welcome"]')!;
    expect(Number.parseInt(welcomeWin.style.getPropertyValue('--os-w'), 10)).toBeLessThanOrEqual(366);

    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(
      within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', {
        name: /Configurações/i,
      })
    );

    const settingsWin = container.querySelector('[data-os-window="settings"]')!;
    expect(settingsWin).not.toBeNull();

    const parallaxToggle = screen.getByLabelText('Parallax') as HTMLInputElement;
    expect(parallaxToggle.checked).toBe(true);
    fireEvent.click(parallaxToggle);
    expect(engine.getAttribute('data-parallax-enabled')).toBe('false');

    const ambientToggle = screen.getByLabelText('Animações Ambientais') as HTMLInputElement;
    expect(ambientToggle.checked).toBe(true);
    fireEvent.click(ambientToggle);
    expect(engine.getAttribute('data-ambient-enabled')).toBe('false');
  });
});

describe('WorldEngine (?world=v2) — Checkpoint D Functional Integration', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('opens Experience, Products (with DarkAgentBot legal links), and Contact (honest LinkedIn state) from Welcome & START', () => {
    const { container } = renderWorldRoute('/?world=v2');
    const welcome = container.querySelector('[data-os-window="welcome"]')!;
    expect(welcome).toHaveTextContent(/Backend, Java, Python, APIs/i);

    fireEvent.click(within(welcome as HTMLElement).getByRole('button', { name: /Trajetória/i }));
    const expWin = container.querySelector('[data-os-window="experience"]')!;
    expect(expWin).toBeInTheDocument();

    fireEvent.click(within(welcome as HTMLElement).getByRole('button', { name: /Produtos/i }));
    const prodWin = container.querySelector('[data-os-window="products"]')! as HTMLElement;
    expect(prodWin).toBeInTheDocument();
    fireEvent.click(within(prodWin).getByRole('tab', { name: /DarkAgentBot/i }));
    expect(prodWin.querySelector('a[href*="darkagentbot-legal"]')).not.toBeNull();
    fireEvent.click(screen.getByTestId('os-start-button'));
    fireEvent.click(
      within(document.getElementById('alfredo-os-start-menu')!).getByRole('button', {
        name: /Contato/i,
      })
    );
    const contactWin = container.querySelector('[data-os-window="contact"]')!;
    expect(contactWin).toBeInTheDocument();
    expect(contactWin.querySelector('a[href="https://github.com/AlfredoBsantos"]')).not.toBeNull();
    expect(
      contactWin.querySelector('a[href="https://www.linkedin.com/in/alfredo-santos-08230121a"]')
    ).not.toBeNull();
    expect(
      contactWin.querySelector('a[href="mailto:alfredohenrique199@gmail.com"]')
    ).not.toBeNull();
  });

  it('launches ML Lab demos on demand and surfaces hibernation recovery controls after 9s cold-start', () => {
    vi.useFakeTimers();
    const { container } = renderWorldRoute('/?world=v2');

    fireEvent.click(container.querySelector('[data-action-id="ml-lab"]')!);
    const mlWin = container.querySelector('[data-os-window="ml-lab"]')! as HTMLElement;
    expect(mlWin).toBeInTheDocument();
    expect(within(mlWin).getByRole('tab', { name: /Data Greenhouse/i })).toBeInTheDocument();
    expect(within(mlWin).getByRole('tab', { name: /California Dream Predictor/i })).toBeInTheDocument();
    expect(within(mlWin).getByRole('tab', { name: /Blockchain Night Terminal/i })).toBeInTheDocument();

    fireEvent.click(within(mlWin).getByRole('button', { name: /Carregar Data Greenhouse/i }));
    const iframe = mlWin.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('src')).toContain('embed=true&embed_options=dark_theme');

    act(() => {
      vi.advanceTimersByTime(9100);
    });
    expect(within(mlWin).getByRole('link', { name: /Abrir ML Lab externo/i })).toHaveAttribute(
      'href',
      expect.stringContaining('https://alfredo-ml-lab.streamlit.app')
    );
  });

  it('parses real and malformed logs inside LogScope OS window and exposes Projects case study links', () => {
    const { container } = renderWorldRoute('/?world=v2');

    fireEvent.click(container.querySelector('[data-action-id="logscope"]')!);
    const logWin = container.querySelector('[data-os-window="logscope"]')! as HTMLElement;
    const searchInput = within(logWin).getByPlaceholderText(/Buscar mensagem, exceção, serviço/i);
    expect(searchInput).toBeInTheDocument();
    fireEvent.change(searchInput, { target: { value: 'NullPointerException' } });
    expect(logWin).toHaveTextContent('NullPointerException');
    expect(logWin).not.toHaveTextContent('TimeoutException');
    expect(logWin.querySelector('a[href="/logscope"]')).not.toBeNull();

    fireEvent.click(container.querySelector('[data-action-id="projetos"]')!);
    const projWin = container.querySelector('[data-os-window="projects"]')!;
    expect(projWin.querySelector('a[href="/projetos/pizza-saas"]')).not.toBeNull();
  });

  it('falls back CRT iframe from 404 /AutoriaGame/ to GitHub Pages URL on static hosting', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ status: 404, ok: false });
    vi.stubGlobal('fetch', fetchMock);

    const { container } = renderWorldRoute('/?world=v2');
    fireEvent.click(
      screen.getByRole('button', { name: /Ativar e Jogar Agora — TADSgraça Adventure/i })
    );

    const iframe = container.querySelector('[data-testid="crt-screen-cavity"] iframe')!;
    expect(iframe.getAttribute('src')).toBe('/AutoriaGame/');

    await act(async () => {
      await Promise.resolve();
    });
    expect(iframe.getAttribute('src')).toBe('https://alfredobsantos.github.io/AutoriaGame/');
  });
});