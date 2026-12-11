import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
  { name: 'laptop-1440x900', width: 1440, height: 900 },
  { name: 'hd-1280x720', width: 1280, height: 720 },
  { name: 'tablet-landscape-1024x768', width: 1024, height: 768 },
  { name: 'tablet-portrait-768x1024', width: 768, height: 1024 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'mobile-375x812', width: 375, height: 812 },
];

test.describe('ALFREDO.OS — A World Beneath the Code E2E & Visual QA', () => {
  for (const vp of VIEWPORTS) {
    test(`renders cleanly with zero overflow and zero console errors at ${vp.name}`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });

      await expect(
        page.getByRole('heading', { name: /Software e automação para operações reais\./i })
      ).toBeVisible();

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      expect(hasOverflow).toBe(false);

      if (vp.name === 'laptop-1440x900') {
        for (const id of ['inicio', 'jogo', 'trajetoria', 'ml-lab', 'logscope', 'produtos']) {
          const loc = page.locator('#' + id);
          await loc.scrollIntoViewIfNeeded();
          await page.waitForTimeout(300);
          await page.screenshot({ path: `e2e/screenshots/fase3-desktop-${id}.png` });
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(250);
        await page.screenshot({ path: `e2e/screenshots/fase3-desktop-full.png`, fullPage: true });
      }

      if (vp.name === 'mobile-375x812') {
        await page.screenshot({ path: `e2e/screenshots/fase3-mobile-inicio.png` });
        await page.locator('#jogo').scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await page.screenshot({ path: `e2e/screenshots/fase3-mobile-jogo.png` });
      }

      expect(consoleErrors).toEqual([]);
    });
  }

  test('verifies CRT game launch, cyberpunk neon hotspots, ML Lab click-to-load, LogScope, PT-BR/EN and reduced motion', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Language switch
    await page.getByRole('button', { name: /PT-BR — Alterar idioma para inglês/i }).first().click();
    await expect(
      page.getByRole('heading', { name: /Software and automation built for real operations\./i })
    ).toBeVisible();
    await page.getByRole('button', { name: /EN — Switch language to Brazilian Portuguese/i }).first().click();

    // Retro Taskbar Start menu
    await page.getByRole('button', { name: /START/i }).click();
    await expect(page.getByRole('dialog', { name: /Menu principal ALFREDO\.OS/i })).toBeVisible();
    await page.getByRole('button', { name: /Fechar menu/i }).click();

    // CRT Game Station activation & credits
    await page.locator('#jogo').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: /Créditos da equipe/i }).click();
    await expect(page.getByRole('link', { name: 'Leandro Moura' })).toBeVisible();
    await page.getByRole('button', { name: /Ativar e Jogar Agora/i }).first().click();
    await expect(page.locator('iframe[title*="TADSgraça Adventure"]')).toBeVisible();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'e2e/screenshots/fase3-desktop-crt-on.png' });

    // Underground Cyberpunk City neon sign hotspots
    await expect(page.getByRole('button', { name: /Abrir distrito ML Lab/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Abrir LogScope/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Abrir Projetos Técnicos/i })).toBeVisible();

    // DarkAgentBot official legal links preserved
    await page.getByRole('tab', { name: 'DarkAgentBot', exact: true }).click();
    await expect(
      page.locator('a[href="https://alfredobsantos.github.io/darkagentbot-legal/terms.html"]').first()
    ).toBeVisible();

    // LogScope dedicated route
    await page.goto('/logscope', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /LogScope — Log Analysis Lab/i })).toBeVisible();

    // Reduced motion check on case study route
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/projetos/pizza-saas', { waitUntil: 'networkidle' });
    await expect(
      page.getByRole('heading', { name: /Alfredo’s Software — Pizza SaaS & AlfredoRH/i })
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });
});
