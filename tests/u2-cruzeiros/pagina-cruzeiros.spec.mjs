import { expect, test } from '@playwright/test';

const pagePath = '/roteiros/cruzeiros.html';
const company = id => '#' + id;

test('apresenta metadados e orientação de cruzeiros na página interna', async ({ page }) => {
  await page.goto(pagePath);
  await expect(page).toHaveTitle('Cruzeiros nacionais e internacionais | Rud Viagens');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /navios, cabines, roteiros e contratação/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Encontre um cruzeiro para o seu jeito de viajar.');
  await expect(page.locator('.cruise-hero')).toContainText(/compara.+|comparar navios, cabines, roteiros e tarifas/);
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('abre as duas âncoras públicas e oferece os retornos', async ({ page }) => {
  for (const id of ['msc', 'costa']) {
    await page.goto(pagePath + '#' + id);
    await expect(page.locator(company(id))).toHaveCount(1);
    await expect(page.locator(company(id))).toBeInViewport();
  }
  await expect(page.getByTestId('voltar-cruzeiros-catalogo')).toHaveAttribute('href', '../destinos.html');
  await page.getByTestId('voltar-cruzeiros-home').click();
  await expect(page).toHaveURL(/\/index\.html#cruzeiros$/);
});

test('mostra navios, roteiros e destinos da MSC e da Costa', async ({ page }) => {
  await page.goto(pagePath);
  for (const id of ['msc', 'costa']) {
    const section = page.locator(company(id));
    for (const heading of ['Navios', 'Roteiros', 'Destinos']) {
      await expect(section.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    }
    await expect(section.locator('.cruise-route').first()).toContainText('Santos');
    await expect(section.getByTestId('cruise-photo-card').first()).toBeVisible();
  }
});

test('usa a galeria por teclado e devolve o foco ao controle de origem', async ({ page }) => {
  await page.goto(pagePath);
  const opener = page.locator('#msc').getByTestId('cruise-photo-card').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(page.getByTestId('galeria-cruzeiros-fechar')).toBeFocused();
  await expect(dialog.locator('.cruise-carousel__count')).toHaveText(/^1 de /);
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('.cruise-carousel__count')).toHaveText(/^2 de /);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test.describe('toque na galeria', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('preserva créditos e controles quando uma foto falha no celular', async ({ page }) => {
    await page.route('**/01-msc-virtuosa-vista-externa.jpg', route => route.abort());
    await page.goto(pagePath);
    await page.locator('#msc').getByRole('button', { name: 'Ver fotos do navio MSC Virtuosa' }).tap();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('status')).toHaveText('Foto indisponível.');
    await expect(page.getByTestId('galeria-cruzeiros-creditos')).toHaveAttribute('href', 'cruzeiros-creditos.html');
    await page.getByTestId('galeria-cruzeiros-proxima').tap();
    await expect(dialog.locator('.cruise-carousel__count')).toHaveText(/^2 de /);
    await expect(dialog.locator('img')).toBeVisible();
    await page.getByTestId('galeria-cruzeiros-fechar').tap();
    await expect(dialog).toBeHidden();
    await page.getByTestId('creditos-cruzeiros').tap();
    await expect(page.getByRole('heading', { name: 'Créditos das fotos', exact: true })).toBeVisible();
  });
});

test('preserva âncoras, retornos e contato quando o catálogo falha', async ({ page }) => {
  const unavailable = 'Opções desta companhia indisponíveis no momento.';
  await page.route('**/catalog.js?*', route => route.abort());
  await page.goto(pagePath);
  await expect(page.locator('#msc')).toContainText(unavailable);
  await expect(page.locator('#costa')).toContainText(unavailable);
  await expect(page.getByTestId('voltar-cruzeiros-home')).toBeVisible();
  await expect(page.getByTestId('voltar-cruzeiros-catalogo')).toBeVisible();
  await expect(page.getByTestId('contato-cruzeiros-pagina')).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  await page.unroute('**/catalog.js?*');
  await page.route('**/catalog.js?*', async route => {
    const response = await route.fetch();
    await route.fulfill({ response, body: await response.text() + '\nRUD_CATALOG.cruiseCompanies[0].ships = []; RUD_CATALOG.cruiseCompanies[0].routes = [];\n' });
  });
  await page.reload();
  await expect(page.locator('#msc')).toContainText(unavailable);
  await expect(page.locator('#costa').getByRole('heading', { name: 'Navios', exact: true })).toBeVisible();
});
