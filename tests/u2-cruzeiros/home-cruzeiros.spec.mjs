import { expect, test } from '@playwright/test';

test('publica Cruzeiros entre Milhas aéreas e Contato', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByTestId('menu-principal');
  const published = menu.getByRole('link', { name: /^(Início|Milhas aéreas|Cruzeiros|Contato)$/u });
  await expect(published).toHaveText(['Início', 'Milhas aéreas', 'Cruzeiros', 'Contato']);
  await expect(page.getByTestId('menu-cruzeiros')).toHaveAttribute('href', '#cruzeiros');
  await page.getByTestId('menu-cruzeiros').click();
  await expect(page).toHaveURL(/#cruzeiros$/);
  await expect(page.locator('#cruzeiros')).toBeInViewport();
});

test('apresenta o atendimento e a página interna logo depois de Milhas', async ({ page }) => {
  await page.goto('/');
  const destaque = page.locator('main > section').nth(1);
  await expect(destaque).toHaveAttribute('id', 'cruzeiros');
  await expect(destaque).toContainText(/cruzeiros nacionais e internacionais/i);
  await expect(destaque).toContainText(/navios, cabines e roteiros/i);
  await expect(destaque).toContainText(/tarifas.*contratação/i);
  await expect(destaque.getByTestId('conhecer-cruzeiros')).toHaveAttribute('href', 'roteiros/cruzeiros.html');
});

test.describe('toque na home', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('abre a seção pelo menu e segue à página interna por toque', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByTestId('menu-principal-botao');
    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.getByTestId('menu-cruzeiros').tap();
    await expect(page).toHaveURL(/#cruzeiros$/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await page.getByTestId('conhecer-cruzeiros').tap();
    await expect(page).toHaveURL(/\/roteiros\/cruzeiros\.html$/);
  });
});

test('fecha o menu com Escape e devolve o foco ao botão', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByTestId('menu-principal-botao');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.getByTestId('menu-cruzeiros').focus();
  await expect(page.getByTestId('menu-cruzeiros')).toBeFocused();
  expect(await page.getByTestId('menu-cruzeiros').evaluate(link => getComputedStyle(link).outlineStyle)).toBe('solid');
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('usa uma foto do acervo sob demanda com proporção e crédito', async ({ page }) => {
  await page.goto('/');
  const foto = page.locator('#cruzeiros img');
  await expect(foto).toHaveCount(1);
  await expect(foto).toHaveAttribute('loading', 'lazy');
  await expect(foto).toHaveAttribute('alt', /Costa Diadema/);
  await foto.scrollIntoViewIfNeeded();
  const dimensions = await foto.evaluate(async img => {
    await img.decode();
    return [img.width / img.height, img.naturalWidth / img.naturalHeight];
  });
  expect(dimensions[0]).toBeCloseTo(dimensions[1], 2);
  await expect(page.locator('#cruzeiros figcaption')).toContainText('Costa Cruises');
  await expect(page.getByTestId('credito-foto-cruzeiros-home')).toHaveAttribute('href', /^https:\/\/www\.taoticket\.co\.uk\//);
});

test('preserva metadados e largura da home em celular, tablet e desktop', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page).toHaveTitle(/Milhas aéreas, cruzeiros e planejamento/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /milhas.*cruzeiros/);
    const layout = await page.getByTestId('escudo-rud').evaluate(async img => {
      await img.decode();
      const box = img.getBoundingClientRect();
      return { rendered: box.width / box.height, original: img.naturalWidth / img.naturalHeight,
        width: document.documentElement.scrollWidth };
    });
    expect(layout.rendered).toBeCloseTo(layout.original, 2);
    expect(layout.width).toBeLessThanOrEqual(width);
  }
});
