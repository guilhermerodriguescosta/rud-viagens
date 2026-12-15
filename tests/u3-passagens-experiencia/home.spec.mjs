import { expect, test } from '@playwright/test';

test('publica as duas seções uma vez entre cruzeiros e aventuras', async ({ page }) => {
  await page.goto('/');
  const sections = page.locator('main > section:is(#cruzeiros, #passagens, #experiencia-litoral-norte, #experiencias)');
  await expect(sections).toHaveCount(4);
  expect(await sections.evaluateAll(elements => elements.map(section => section.id))).toEqual([
    'cruzeiros', 'passagens', 'experiencia-litoral-norte', 'experiencias'
  ]);
});

test('os itens novos entram em ordem e os links do menu apontam para âncoras únicas', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByTestId('menu-principal');
  const links = menu.getByRole('link');
  const ordered = links.filter({ hasText: /^(Cruzeiros|Passagens aéreas|Experiências|Contato)$/u });
  await expect(ordered).toHaveText(['Cruzeiros', 'Passagens aéreas', 'Experiências', 'Contato']);
  await expect(page.getByTestId('menu-passagens')).toHaveAttribute('href', '#passagens');
  await expect(page.getByTestId('menu-experiencias')).toHaveAttribute('href', '#experiencia-litoral-norte');
  for (const href of await links.evaluateAll(items => items.map(link => link.getAttribute('href')))) {
    expect(href).toMatch(/^#[\w-]+$/u);
    await expect(page.locator(href)).toHaveCount(1);
  }
});

test.describe('menu por toque', () => {
  test.use({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true });

  test('abre os destinos e fecha o menu depois de cada seleção', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Abrir menu' });
    for (const [testId, fragment] of [
      ['menu-passagens', 'passagens'],
      ['menu-experiencias', 'experiencia-litoral-norte']
    ]) {
      await button.tap();
      await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
      await page.getByTestId(testId).tap();
      await expect(page).toHaveURL(new RegExp(`#${fragment}$`));
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await expect(page.locator(`#${fragment}`)).toBeInViewport();
    }
  });
});

test('menu e CTA funcionam com teclado e o Escape devolve o foco', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Abrir menu' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveCount(0);
  const flights = page.getByTestId('menu-passagens');
  for (let i = 0; i < 4; i += 1) await page.keyboard.press('Tab');
  await expect(flights).toBeFocused();
  await expect(flights).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await page.keyboard.press('Enter');
  for (let i = 0; i < 4; i += 1) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#passagens')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('contato-passagens')).toBeFocused();
});

test('explica a cotação nacional e internacional na própria seção', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#passagens');
  await expect(section.getByRole('heading', { name: 'Passagens aéreas' })).toBeVisible();
  await expect(section).toContainText(/nacional ou internacional.*destino, período e necessidades/u);
  await expect(section.getByRole('link', { name: 'Solicitar cotação de passagem' })).toBeVisible();
  await expect(section.locator('form')).toHaveCount(0);
});

test('anuncia São Sebastião com atividades e sem ação comercial', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#experiencia-litoral-norte');
  await expect(section.getByRole('heading', { name: 'Experiência Litoral Norte — São Sebastião' })).toBeVisible();
  await expect(section.getByText('Em breve', { exact: true })).toBeVisible();
  await expect(section).toContainText('surf, trilhas, cachoeiras e gastronomia');
  await expect(section.locator('a[href], button, [data-contato-assunto], [data-whatsapp]')).toHaveCount(0);
});
