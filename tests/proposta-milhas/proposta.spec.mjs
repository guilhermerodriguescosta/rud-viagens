import { test, expect } from '@playwright/test';

const route = '/proposta/proposta.html';
const variants = ['atual', 'inspire', 'essencial', 'parada', 'decolagem', 'destino', 'saldo', 'voar'];

test('a prévia inclui a home inteira e a versão atual', async ({ page }) => {
  await page.goto('/');
  const original = await page.locator('#inicio h1').innerText();
  const sections = await page.locator('main > section').evaluateAll(items => items.map(item => item.id));
  await page.goto(route);
  await expect(page.getByRole('tab')).toHaveCount(8);
  await page.locator('#tab-inspire').click();
  await expect(page.locator('#inicio h1:visible')).toHaveText(original);
  await expect(page.locator('.site-header')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();
  expect(await page.locator('main > section').evaluateAll(items => items.map(item => item.id))).toEqual(sections);
});

test('sete mensagens distintas com consultoria e treinamento funcionais', async ({ page }) => {
  await page.goto(route);
  const titles = new Set();
  for (const variant of variants.slice(1)) {
    await page.locator('#tab-' + variant).click();
    await expect(page.locator('[role=tab][aria-selected=true]')).toHaveCount(1);
    titles.add(await page.locator('#inicio h1:visible').innerText());
    await expect(page.locator('#inicio a[href*="consultoria-milhas.html"]:visible')).toHaveCount(1);
    await expect(page.locator('#inicio a[data-contato-assunto="treinamento"]:visible')).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  }
  expect(titles.size).toBe(7);
  await expect(page.locator('#saldo h1 strong, #voar h1 strong')).toHaveText(['Milhas', 'Milhas']);
});

test('setas, Home e End alternam as abas pelo teclado', async ({ page }) => {
  await page.goto(route);
  await page.locator('#tab-atual').focus();
  for (const [key, id] of [['End', 'voar'], ['ArrowRight', 'atual'], ['ArrowRight', 'inspire'], ['Home', 'atual']]) {
    await page.keyboard.press(key);
    await expect(page.locator('#tab-' + id)).toBeFocused();
    await expect(page.locator('#tab-' + id)).toHaveAttribute('aria-selected', 'true');
  }
});

test('a barra permanece acessível e a troca preserva a rolagem', async ({ page }) => {
  await page.goto(route);
  await page.evaluate(() => window.scrollTo({ top: 350, behavior: 'instant' }));
  for (const variant of variants) {
    const tab = page.locator('#tab-' + variant);
    await expect(tab).toBeInViewport();
    await tab.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(350);
  }
});

test.describe('celular', () => {
  test.use({ viewport: { width: 360, height: 780 }, hasTouch: true });
  test('todas as abas funcionam por toque sem alargar a página', async ({ page }) => {
    await page.goto(route);
    for (const variant of variants) {
      const tab = page.locator('#tab-' + variant);
      await tab.tap();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('#inicio h1:visible')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    }
  });
});
