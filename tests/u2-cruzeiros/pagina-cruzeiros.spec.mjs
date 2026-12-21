import { expect, test } from '@playwright/test';

const pagePath = '/roteiros/cruzeiros.html';

test('apresenta metadados e orientação de cruzeiros na página interna', async ({ page }) => {
  await page.goto(pagePath);
  await expect(page).toHaveTitle('Cruzeiros nacionais e internacionais | Rud Viagens');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /navios, cabines, roteiros e contratação/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Por dentro dos navios');
  await expect(page.locator('.cruise-hero')).toContainText(/compara.+|comparar navios, cabines, roteiros e tarifas/);
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('oferece retorno ao catálogo e à home', async ({ page }) => {
  await page.goto(pagePath);
  await expect(page.getByTestId('voltar-cruzeiros-catalogo')).toHaveAttribute('href', '../destinos.html');
  await page.getByTestId('voltar-cruzeiros-home').click();
  await expect(page).toHaveURL(/\/index\.html#cruzeiros$/);
});

test('mostra navios, roteiros e destinos da MSC e da Costa', async ({ page }) => {
  await page.goto(pagePath);
  for (const name of ['MSC Virtuosa', 'Costa Diadema']) {
    await page.locator('.fleetTabs').getByRole('button', { name, exact: true }).click();
    await expect(page.locator('#ship h2')).toHaveText(name);
    await expect(page.locator('#ship .cruise-route').first()).toContainText('Santos');
    await expect(page.locator('#ship [data-port]').first()).toBeVisible();
    await expect(page.locator('#ship').getByTestId('cruise-photo-card').first()).toBeVisible();
  }
});

test('usa a galeria por teclado e devolve o foco ao controle de origem', async ({ page }) => {
  await page.goto(pagePath);
  const opener = page.locator('#ship').getByTestId('cruise-photo-card').first();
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

  test('preserva controles quando uma foto falha no celular', async ({ page }) => {
    await page.route('**/01-msc-virtuosa-vista-externa.jpg', route => route.abort());
    await page.goto(pagePath);
    await page.locator('#ship .mosaic button').first().tap();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('status')).toHaveText('Foto indisponível.');
    await expect(dialog.getByRole('button', {name:'Próxima foto'})).toBeVisible();
    await page.getByTestId('galeria-cruzeiros-proxima').tap();
    await expect(dialog.locator('.cruise-carousel__count')).toHaveText(/^2 de /);
    await expect(dialog.locator('img')).toBeVisible();
    await page.getByTestId('galeria-cruzeiros-fechar').tap();
    await expect(dialog).toBeHidden();
    const hasCredits = await page.evaluate(() => Object.values(RUD_CRUISE_PHOTO_DETAILS).flat().some(f=>f.author));
  await expect(page.locator('a[href*="creditos"]')).toHaveCount(hasCredits ? 1 : 0);
  });
});

test('preserva retornos e contato quando o catálogo falha', async ({ page }) => {
  await page.route('**/catalog.js?*', route => route.abort());
  await page.goto(pagePath);
  await expect(page.locator('.fleetTabs button')).toHaveCount(0);
  await expect(page.getByTestId('voltar-cruzeiros-home')).toBeVisible();
  await expect(page.getByTestId('voltar-cruzeiros-catalogo')).toBeVisible();
  await expect(page.getByTestId('contato-cruzeiros-pagina')).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  await page.unroute('**/catalog.js?*');
  await page.route('**/catalog.js?*', async route => {
    const response = await route.fetch();
    await route.fulfill({ response, body: await response.text() + '\nRUD_CATALOG.cruiseCompanies[0].ships = []; RUD_CATALOG.cruiseCompanies[0].routes = [];\n' });
  });
  await page.reload();
  await expect(page.locator('.fleetTabs button')).toHaveCount(1);
  await expect(page.locator('#ship h2')).toHaveText('Costa Diadema');
});
