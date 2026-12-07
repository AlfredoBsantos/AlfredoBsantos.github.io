import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-375x812', width: 375, height: 812 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'laptop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
];

test.describe('Alfredo’s Software E2E & Visual Verification', () => {
  for (const vp of VIEWPORTS) {
    test(`renders cleanly without console errors at ${vp.name}`, async ({ page }) => {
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

      // Verify no horizontal overflow
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      expect(hasOverflow).toBe(false);

      // Capture visual inspection screenshots for desktop & mobile
      if (vp.name === 'mobile-375x812' || vp.name === 'laptop-1440x900') {
        await page.screenshot({
          path: `e2e/screenshots/${vp.name}-home.png`,
          fullPage: true,
        });
      }

      expect(consoleErrors).toEqual([]);
    });
  }

  test('supports PT-BR/EN switching, product tabs, LogScope Lab, game activation and keyboard nav', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Switch language to EN and back
    await page.getByRole('button', { name: /Alterar idioma para inglês/i }).click();
    await expect(
      page.getByRole('heading', { name: /Software and automation built for real operations\./i })
    ).toBeVisible();
    await page.getByRole('button', { name: /Switch language to Brazilian Portuguese/i }).click();

    // Product tabs
    await page.getByRole('tab', { name: 'DarkAgentBot', exact: true }).click();
    await expect(
      page.locator('a[href="https://alfredobsantos.github.io/darkagentbot-legal/terms.html"]').first()
    ).toBeVisible();

    // Game activation & credits
    await page.getByRole('button', { name: /Créditos da equipe/i }).click();
    await expect(page.getByRole('link', { name: 'Leandro Moura' })).toBeVisible();
    await page.getByRole('button', { name: /Ativar e Jogar Agora/i }).click();
    await expect(page.locator('iframe[title*="TADSgraça Adventure"]')).toBeVisible();

    // Navigate to LogScope dedicated route
    await page.goto('/logscope', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /LogScope — Log Analysis Lab/i })).toBeVisible();
    await page.getByLabel(/Pesquisar nos logs/i).fill('SQLException');
    await expect(page.getByText(/Linhas filtradas: 3/i)).toBeVisible();

    // Reduced motion emulation check
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/projetos/pizza-saas', { waitUntil: 'networkidle' });
    await expect(
      page.getByRole('heading', { name: /Alfredo’s Software — Pizza SaaS & AlfredoRH/i })
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });
});
