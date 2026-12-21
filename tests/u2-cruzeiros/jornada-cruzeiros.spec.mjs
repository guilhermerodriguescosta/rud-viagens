import { expect, test } from '@playwright/test';

test('percorre home, cruzeiros, galeria e contato sem erros de recursos locais', async ({ page, context }) => {
  const problems = [];
  const localResponses = new Set();
  const local = url => new URL(url).hostname === '127.0.0.1';

  page.on('requestfailed', request => {
    const failure = request.failure()?.errorText;
    // O navegador pode cancelar imagens sob demanda ao sair da página.
    if (request.resourceType() === 'image' && failure === 'net::ERR_ABORTED') return;
    if (local(request.url())) problems.push(request.url() + ': ' + failure);
  });
  page.on('response', response => {
    if (!local(response.url())) return;
    if (response.status() >= 400) problems.push(response.url() + ': ' + response.status());
    localResponses.add(new URL(response.url()).pathname);
  });
  await context.route('https://wa.me/**', route => route.fulfill({ body: 'Contato interceptado' }));
  await page.goto('/');
  await page.getByTestId('menu-cruzeiros').click();
  await page.locator('#cruzeiros img').evaluate(img => img.decode());
  await page.getByTestId('conhecer-cruzeiros').click();
  await expect(page).toHaveURL(/\/roteiros\/cruzeiros\.html$/);
  await expect(page.getByRole('link', { name: 'Navios ↓' })).toHaveAttribute('href', '#frota');
  await expect(page.locator('.companies')).toHaveCount(0);
  await page.getByRole('button', { name: 'MSC Virtuosa', exact: true }).first().click();
  await page.locator('#ship').getByTestId('cruise-photo-card').first().click();
  await page.getByRole('dialog').locator('img').evaluate(img => img.decode());
  const hasCredits = await page.evaluate(() => Object.values(RUD_CRUISE_PHOTO_DETAILS).flat().some(f=>f.author));
  await expect(page.locator('a[href*="creditos"]')).toHaveCount(hasCredits ? 1 : 0);
  await page.getByTestId('galeria-cruzeiros-fechar').click();
  await page.goto('/roteiros/msc-musica.html');
  await page.getByRole('link', { name: 'Ver navio e roteiros' }).click();
  await expect(page.locator('#ship h2')).toHaveText('MSC Musica');
  await page.goto('/roteiros/costa-diadema.html');
  await page.getByRole('link', { name: 'Ver navio e roteiros' }).click();
  await expect(page.locator('#ship h2')).toHaveText('Costa Diadema');
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('#ship').getByRole('link', { name: 'Conversar sobre a Costa Cruzeiros no WhatsApp' }).click()
  ]);
  await popup.waitForLoadState();
  expect(new URL(popup.url()).searchParams.get('text')).toMatch(/Costa/);
  await page.getByTestId('voltar-cruzeiros-home').click();
  await expect(page).toHaveURL(/\/index\.html#cruzeiros$/);
  expect([...localResponses]).toEqual(expect.arrayContaining([
    '/styles.css', '/roteiros/cruzeiros.css', '/roteiros/cruzeiros.js', '/roteiros/cruzeiros-fotos.js',
    '/catalog.js', '/contato-whatsapp.js',
    '/assets/msc-virtuosa-sem-marca/01-msc-virtuosa-vista-externa.jpg'
  ]));
  expect(problems).toEqual([]);
  await test.info().attach('Recursos locais verificados', {
    body: [...localResponses].sort().join('\n'), contentType: 'text/plain'
  });
});

test('faz uma única tentativa por clique quando a abertura externa falha', async ({ page, context }) => {
  const attempts = [];
  await context.route('https://wa.me/**', route => {
    attempts.push(route.request().url());
    return route.fulfill({ status: 503, body: 'WhatsApp indisponível' });
  });
  await page.goto('/');
  expect(attempts).toEqual([]);
  const cta = page.getByTestId('contato-cruzeiros-home');
  const [response] = await Promise.all([
    context.waitForEvent('response', event => event.url().startsWith('https://wa.me/')),
    cta.click()
  ]);
  expect(response.status()).toBe(503);
  expect(attempts).toEqual([await cta.getAttribute('href')]);
  await page.getByTestId('conhecer-cruzeiros').click();
  await expect(page.getByTestId('voltar-cruzeiros-home')).toBeVisible();
  expect(attempts).toHaveLength(1);
});
