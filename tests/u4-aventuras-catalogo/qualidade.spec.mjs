import { expect, test } from '@playwright/test';

for (const width of [360, 768, 1280]) {
  test('interface cabe na janela de ' + width + ' CSS px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 800 });
    for (const [name, path, content] of [
      ['home', '/index.html#experiencias', '#experiencias h2'],
      ['catalogo', '/destinos.html', 'h1'],
      ['roteiro', '/roteiros/chapada-diamantina.html', 'h1']
    ]) {
      await page.goto(path);
      const size = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
      }));
      expect(size.content, path).toBeLessThanOrEqual(size.viewport);
      if (width !== 768) {
        await page.locator(content).scrollIntoViewIfNeeded();
        await testInfo.attach(name + '-' + width, {
          body: await page.screenshot(), contentType: 'image/png'
        });
      }
    }
  });
}

test('a home preserva escudo proporcional, créditos e alternativas textuais das capas', async ({ page }) => {
  await page.goto('/index.html#experiencias');
  const brand = page.getByTestId('escudo-rud');
  const bounds = await brand.boundingBox();
  expect(Math.abs(bounds.width - bounds.height)).toBeLessThan(1);
  const pictures = page.locator('[data-featured-experiences] img');
  await expect(pictures).toHaveCount(3);
  for (const image of await pictures.all()) {
    await expect(image).toHaveAttribute('alt', /\S/u);
    await expect(image).toHaveAttribute('loading', 'lazy');
    await expect(image).toHaveAttribute('width', /^[1-9]\d*$/u);
    await expect(image).toHaveAttribute('height', /^[1-9]\d*$/u);
  }
  const credit = page.locator('#experiencias').getByRole('link', { name: /créditos/i }).first();
  await expect(credit).toBeVisible();
  await credit.click();
  await expect(page).toHaveURL(/creditos-fotos\.html/u);
});

test('falha da capa preserva título, descrição e link do destaque', async ({ page }) => {
  await page.route('**/assets/galerias/chapada-diamantina/capa.jpg', route => route.abort());
  await page.goto('/index.html#experiencias');
  const card = page.locator('[data-featured-experiences] article').filter({ hasText: 'Chapada Diamantina' });
  const image = card.locator('img');
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth === 0)).toBe(true);
  await expect(card.getByRole('heading')).toBeVisible();
  await expect(card).toContainText('Trilhas, cachoeiras');
  await card.getByRole('link').click();
  await expect(page).toHaveURL(/chapada-diamantina\.html$/u);
});

test('home, catálogo e páginas de aventura têm títulos e descrições próprios', async ({ page }) => {
  const metadata = [];
  for (const path of ['/index.html', '/destinos.html', '/roteiros/chapada-diamantina.html',
    '/roteiros/lencois-maranhenses.html', '/roteiros/jalapao.html']) {
    await page.goto(path);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(title, path).toMatch(/\S/u);
    expect(description, path).toMatch(/\S/u);
    metadata.push({ title, description });
  }
  for (const key of ['title', 'description']) expect(new Set(metadata.map(entry => entry[key])).size).toBe(metadata.length);
});
