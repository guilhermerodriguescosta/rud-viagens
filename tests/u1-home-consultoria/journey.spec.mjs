import { expect, test } from '@playwright/test';

test('percorre home, consultoria e destino de atendimento sem abrir uma conversa real', async ({ context, page }) => {
  const whatsapp = /^https:\/\/wa\.me\//;
  await context.route(whatsapp, route => route.fulfill({
    status: 200,
    contentType: 'text/plain; charset=utf-8',
    body: 'Destino interceptado pelo teste'
  }));

  await page.goto('/');
  await page.getByTestId('conhecer-consultoria').click();
  await expect(page).toHaveURL(/\/roteiros\/consultoria-milhas\.html$/);
  const abertura = context.waitForEvent('request', request => whatsapp.test(request.url()));
  await page.getByTestId('contratar-consultoria').click();
  const url = new URL((await abertura).url());
  expect(url.pathname).toBe('/5519999287766');
  expect(url.searchParams.get('text')).toContain('contratar a consultoria individual de milhas');
});

test('bloquear o compositor não deixa links acionáveis nem interrompe a navegação interna', async ({ page }) => {
  await page.route('**/contato-whatsapp.js*', route => route.abort());
  await page.goto('/');
  await expect(page.getByTestId('interesse-rota-milhas')).toHaveText('Atendimento indisponível');
  await expect(page.getByTestId('contato-geral')).toHaveText('Atendimento indisponível');
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);

  await page.getByTestId('conhecer-consultoria').click();
  await expect(page.getByTestId('contratar-consultoria')).toHaveText('Atendimento indisponível');
  await expect(page.getByTestId('contratar-consultoria-final')).toHaveText('Atendimento indisponível');
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);

  await page.getByTestId('voltar-milhas').click();
  await expect(page).toHaveURL(/\/index\.html#milhas$/);
});
