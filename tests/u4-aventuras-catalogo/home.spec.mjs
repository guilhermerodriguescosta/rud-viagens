import { expect, test } from '@playwright/test';

const menuLabels = ['Início', 'Milhas aéreas', 'Cruzeiros', 'Passagens aéreas', 'Experiências', 'Aventuras e destinos', 'Contato'];
const anchors = ['inicio', 'milhas', 'cruzeiros', 'passagens', 'experiencia-litoral-norte', 'experiencias', 'contato'];

test('organiza as cinco ofertas na sequência comercial', async ({ page }) => {
  await page.goto('/');
  const sections = page.locator('main > section:is(#inicio, #cruzeiros, #passagens, #experiencia-litoral-norte, #experiencias)');
  await expect(sections).toHaveCount(5);
  expect(await sections.evaluateAll(items => items.map(item => item.id))).toEqual(anchors.slice(0, 1).concat(anchors.slice(2, 6)));
  await expect(page.locator('#milhas')).toBeVisible();
});

test('mantém os sete destinos e suas âncoras na navegação principal', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Navegação principal' });
  const items = menu.getByRole('link');
  await expect(items).toHaveText(menuLabels);
  for (const [index, anchor] of anchors.entries()) {
    const href = await items.nth(index).getAttribute('href');
    expect(new URL(href, page.url()).hash).toBe('#' + anchor);
    await expect(page.locator('#' + anchor)).toHaveCount(1);
  }
});

test.describe('menu compacto', () => {
  test.use({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true });

  test('segue o destino por toque e recolhe o menu', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByTestId('menu-principal-botao');
    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.getByTestId('menu-aventuras').tap();
    await expect(page).toHaveURL(/#experiencias$/u);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('fecha com Escape e devolve o foco ao botão', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByTestId('menu-principal-botao');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('menu-principal').getByRole('link').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(await toggle.evaluate(button => button.matches(':focus-visible'))).toBe(true);
  });
});

test('o anúncio da experiência e a oferta ativa de São Sebastião têm percursos próprios', async ({ page }) => {
  await page.goto('/index.html#experiencia-litoral-norte');
  const future = page.locator('#experiencia-litoral-norte');
  await expect(future).toContainText('Em breve');
  await expect(future.locator('a[href*="wa.me"]')).toHaveCount(0);
  await page.getByTestId('ver-catalogo').click();
  await page.getByRole('article').filter({ hasText: 'Roteiro sob medida — São Sebastião' }).getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Roteiro sob medida — São Sebastião');
  await expect(page.getByTestId('proposta-sao-sebastiao-detalhe')).toHaveAttribute('href', /^https:\/\/wa\.me\//u);
});
