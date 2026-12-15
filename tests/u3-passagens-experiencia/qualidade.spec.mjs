import { expect, test } from '@playwright/test';

const imagePath = '/assets/galerias/sao-sebastiao/foto-13.jpg';

async function attachPreview(page, testInfo, landmark, name) {
  await landmark.scrollIntoViewIfNeeded();
  await expect(landmark).toBeInViewport();
  const image = testInfo.outputPath(`${name}.png`);
  await page.screenshot({ path: image });
  await testInfo.attach(name, { path: image, contentType: 'image/png' });
}

for (const width of [360, 768, 1280]) {
  test(`home, catálogo e detalhe cabem na janela de ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/index.html#passagens', '/destinos.html', '/roteiros/sao-sebastiao.html']) {
      await page.goto(path);
      const dimensions = await page.evaluate(() => ({
        window: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth
      }));
      expect(Math.max(dimensions.document, dimensions.body), path).toBeLessThanOrEqual(dimensions.window);
      if (width !== 768) {
        if (path.includes('#')) {
          await attachPreview(page, testInfo, page.locator('#passagens'), `passagens-${width}`);
          await attachPreview(page, testInfo, page.locator('#experiencia-litoral-norte h2'), `experiencia-${width}`);
        } else {
          const content = page.getByRole('heading', { name: 'Roteiro sob medida — São Sebastião', exact: true });
          const name = path.includes('destinos') ? 'catalogo' : 'roteiro';
          await attachPreview(page, testInfo, content, `${name}-${width}`);
        }
      }
    }
  });
}

test('primeira tela móvel não repete imagens da U3', async ({ context, page }, testInfo) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await page.goto('/index.html');
  const visibleU3 = await page.locator('#passagens img, #experiencia-litoral-norte img').evaluateAll(images =>
    images.filter(image => {
      const rect = image.getBoundingClientRect();
      return rect.top < innerHeight && rect.bottom > 0;
    }).map(image => image.getAttribute('src'))
  );
  expect(visibleU3).toEqual([]);
  const photo = page.locator('#experiencia-litoral-norte img');
  await expect(photo).toHaveCount(1);
  await expect(photo).toHaveAttribute('loading', 'lazy');
  await expect(photo).toHaveAttribute('width', '960');
  await expect(photo).toHaveAttribute('height', '1280');
  await expect(photo).toHaveAttribute('alt', /Cachoeira/u);
  await expect(page.locator('#experiencia-litoral-norte figcaption')).toHaveText('Foto enviada pela Rud Viagens');
  const image = testInfo.outputPath('primeira-tela-360x800.png');
  await page.screenshot({ path: image });
  await testInfo.attach('Primeira tela', { path: image, contentType: 'image/png' });
});

test('recursos locais da jornada carregam depois de percorrer as seções', async ({ page }) => {
  const failures = [];
  page.on('response', response => {
    const url = new URL(response.url());
    if (url.hostname === '127.0.0.1' && response.status() >= 400) failures.push(url.pathname);
  });
  page.on('requestfailed', request => {
    const url = new URL(request.url());
    if (url.hostname === '127.0.0.1' && request.failure()?.errorText !== 'net::ERR_ABORTED') {
      failures.push(url.pathname);
    }
  });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/index.html');
  await page.locator('#passagens').scrollIntoViewIfNeeded();
  const photo = page.locator('#experiencia-litoral-norte img');
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBe(960);
  await expect(photo).toHaveAttribute('src', imagePath.slice(1));
  await page.locator('#experiencias').getByRole('link', { name: /Conhecer todos os destinos/u }).click();
  const card = page.getByRole('article').filter({ hasText: 'Roteiro sob medida — São Sebastião' });
  await card.getByRole('link').click();
  const lastPhoto = page.locator('[data-gallery] img').last();
  await lastPhoto.scrollIntoViewIfNeeded();
  await expect.poll(() => lastPhoto.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  expect(failures).toEqual([]);
});

test('uma imagem bloqueada preserva a leitura e o link do cartão', async ({ page }) => {
  await page.route('**/assets/galerias/sao-sebastiao/capa.jpg', request => request.abort());
  await page.goto('/destinos.html');
  const card = page.getByRole('article').filter({ hasText: 'Roteiro sob medida — São Sebastião' });
  const image = card.getByRole('img');
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth === 0)).toBe(true);
  await expect(card.getByRole('heading')).toBeVisible();
  await expect(card).toContainText('proposta personalizada');
  await card.getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1, name: 'Roteiro sob medida — São Sebastião' })).toBeVisible();
});
