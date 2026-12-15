import { expect, test } from '@playwright/test';

const composerScript = '**/contato-whatsapp.js*';
const route = '/roteiros/sao-sebastiao.html';

async function captureContact(context, activate) {
  const requests = [];
  await context.route('https://wa.me/**', async entry => {
    requests.push(new URL(entry.request().url()));
    await entry.fulfill({ status: 200, body: 'Interceptado pelo teste.' });
  });
  await activate();
  await expect.poll(() => requests.length).toBe(1);
  await context.unroute('https://wa.me/**');
  return requests[0];
}

async function assertInactive(page) {
  const action = page.getByTestId('contato-passagens');
  await expect(action).toHaveText('Atendimento indisponível');
  await expect(action).toHaveJSProperty('localName', 'span');
  expect(await action.getAttribute('href')).toBeNull();
  await expect(page.locator('#passagens')).toContainText('Pesquisamos voos');
}

test.describe('cotação em celular', () => {
  test.use({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true });

  test('abre por toque uma cotação com destinatário oficial e texto específico', async ({ context, page }) => {
    await page.goto('/index.html#passagens');
    const action = page.getByRole('link', { name: 'Solicitar cotação de passagem' });
    const url = await captureContact(context, () => action.tap());
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/5519999287766');
    expect(url.searchParams.get('text')).toBe('Olá! Gostaria de solicitar uma cotação de passagem aérea.');
  });
});

test('os dois CTAs do detalhe abrem a mensagem de roteiro personalizado por teclado', async ({ context, page }) => {
  await page.goto(route);
  for (const id of ['proposta-sao-sebastiao-topo', 'proposta-sao-sebastiao-detalhe']) {
    const action = page.getByTestId(id);
    await expect(action).toHaveText('Solicitar proposta');
    await action.focus();
    await expect(action).toBeFocused();
    const url = await captureContact(context, () => page.keyboard.press('Enter'));
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/5519999287766');
    expect(url.searchParams.get('text')).toBe('Olá! Quero receber uma proposta para um roteiro sob medida em São Sebastião.');
  }
});

test('usa o contato geral quando falta texto específico', async ({ page }) => {
  await page.route('**/index.html*', async request => {
    const response = await request.fetch();
    await request.fulfill({
      response,
      body: (await response.text()).replace('data-contato-mensagem="Olá! Gostaria de solicitar uma cotação de passagem aérea."', '')
    });
  });
  await page.goto('/index.html#passagens');
  const action = page.getByTestId('contato-passagens');
  await expect(action).toHaveText('Falar com a Rud Viagens');
  const url = new URL(await action.getAttribute('href'));
  expect(url.origin).toBe('https://wa.me');
  expect(url.pathname).toBe('/5519999287766');
  expect(url.searchParams.get('text')).toBe('Olá! Quero falar com a Rud Viagens.');
});

test('mostra o texto indisponível quando o compositor resolve sem link', async ({ page }) => {
  await page.route(composerScript, request => request.fulfill({
    contentType: 'application/javascript',
    body: "window.RUD_CONTATO = { compor: () => ({ estado: 'indisponivel', href: null, rotulo: 'Atendimento indisponível' }) };"
  }));
  await page.goto('/index.html#passagens');
  await assertInactive(page);
});

test('bloquear o compositor deixa os CTAs das ofertas inertes', async ({ page }) => {
  await page.route(composerScript, request => request.abort());
  await page.goto('/index.html#passagens');
  await assertInactive(page);
  await page.goto(route);
  for (const id of ['proposta-sao-sebastiao-topo', 'proposta-sao-sebastiao-detalhe']) {
    const action = page.getByTestId(id);
    await expect(action).toHaveText('Atendimento indisponível');
    await expect(action).toHaveJSProperty('localName', 'span');
    expect(await action.getAttribute('href')).toBeNull();
  }
});

test('falha na composição não interrompe o conteúdo nem o menu', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.route(composerScript, request => request.fulfill({
    contentType: 'application/javascript',
    body: "window.RUD_CONTATO = { compor: () => { throw new Error('falha simulada'); } };"
  }));
  await page.goto('/index.html#passagens');
  await assertInactive(page);
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await page.getByTestId('menu-experiencias').click();
  await expect(page).toHaveURL(/#experiencia-litoral-norte$/u);
});
