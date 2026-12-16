import { expect, test } from '@playwright/test';

const route = '/proposta/proposta.html';
const options = ['Editorial', 'Passo a passo', 'Dois caminhos', 'Embarque', 'Conversa direta'];

test('a rota abre no Editorial e contém cinco versões sem fotos', async ({ page }) => {
  const response = await page.goto(route);
  expect(response.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Propostas para a seção de milhas');
  await expect(page.getByRole('tab')).toHaveText(options);
  await expect(page.getByRole('tab', { name: 'Editorial' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toHaveCount(1);
  await expect(page.locator('main img')).toHaveCount(0);
  await expect(page.locator('script[src]')).toHaveAttribute('src', 'proposta.js');
});

test('cada aba apresenta uma composição e um título distintos', async ({ page }) => {
  await page.goto(route);
  const titles = new Set();
  for (const name of options) {
    const tab = page.getByRole('tab', { name });
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    const panel = page.getByRole('tabpanel', { name });
    await expect(panel).toBeVisible();
    await expect(page.getByRole('tabpanel')).toHaveCount(1);
    titles.add(await panel.getByRole('heading', { level: 2 }).innerText());
  }
  expect(titles.size).toBe(options.length);
});

test('setas, Home, End e Tab percorrem as opções e seu conteúdo', async ({ page }) => {
  await page.goto(route);
  const editorial = page.getByRole('tab', { name: 'Editorial' });
  const conversa = page.getByRole('tab', { name: 'Conversa direta' });
  await editorial.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(conversa).toBeFocused();
  await expect(conversa).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(editorial).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Passo a passo' })).toBeFocused();
  await page.keyboard.press('End');
  await expect(conversa).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('tabpanel', { name: 'Conversa direta' })).toBeFocused();
});

test('as chamadas demonstram a ação sem iniciar navegação ou abrir atendimento', async ({ page, context }) => {
  await page.goto(route);
  for (const name of options) {
    await page.getByRole('tab', { name }).click();
    const panel = page.getByRole('tabpanel', { name });
    const buttons = panel.getByRole('button');
    await expect(buttons).toHaveCount(2);
    for (const button of await buttons.all()) {
      await button.click();
      await expect(panel.getByRole('status')).toHaveText(/Nenhum atendimento foi iniciado/);
      await expect(page).toHaveURL(/\/proposta\/proposta\.html$/);
    }
  }
  expect(context.pages()).toHaveLength(1);
});

test('no celular, as cinco abas funcionam por toque sem rolagem horizontal', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    isMobile: true
  });
  try {
    const page = await context.newPage();
    await page.goto(route);
    for (const name of options) {
      await page.getByRole('tab', { name }).tap();
      await expect(page.getByRole('tabpanel', { name })).toBeVisible();
      const hasHorizontalOverflow = await page.evaluate(() =>
        document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasHorizontalOverflow, name).toBe(false);
    }
  } finally {
    await context.close();
  }
});
