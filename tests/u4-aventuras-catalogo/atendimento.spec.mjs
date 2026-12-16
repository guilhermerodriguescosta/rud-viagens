import { expect, test } from '@playwright/test';

async function checkContact(context, link, message, label) {
  const requests = [];
  const match = 'https://wa.me/**';
  const intercept = async route => {
    requests.push(new URL(route.request().url()));
    await route.fulfill({ status: 200, body: 'Interceptado pelo teste.' });
  };
  if (label) await expect(link).toHaveText(label);
  await expect(link).toHaveAccessibleName(/\S/u);
  await context.route(match, intercept);
  const page = link.page();
  const target = await link.getAttribute('target');
  try {
    await link.click();
    await expect.poll(() => requests.length).toBe(1);
    expect(requests[0].origin).toBe('https://wa.me');
    expect(requests[0].pathname).toBe('/5519999287766');
    expect(requests[0].searchParams.get('text')).toMatch(message);
  } finally {
    await context.unroute(match, intercept);
    if (target === '_blank') {
      for (const popup of context.pages().filter(tab => tab !== page)) await popup.close();
    }
  }
}

test('a home e o detalhe de aventura abrem mensagens sobre a oferta correspondente', async ({ page, context }) => {
  await page.goto('/index.html#experiencias');
  await checkContact(context, page.getByTestId('contato-aventuras'), /aventura/iu);
  await page.goto('/roteiros/chapada-diamantina.html');
  await checkContact(context, page.locator('a[data-contato-assunto="aventuras"]').first(), /Chapada Diamantina/u);
});

test('consultoria e treinamento preservam suas mensagens específicas', async ({ page, context }) => {
  await page.goto('/roteiros/consultoria-milhas.html');
  await checkContact(context, page.getByTestId('contratar-consultoria'), /contratar a consultoria individual de milhas/u);
  await page.goto('/');
  await checkContact(context, page.getByTestId('interesse-rota-milhas'), /interesse no Rota das Milhas/u);
});

test('cruzeiros preservam destinatário e mensagem de cada companhia', async ({ page, context }) => {
  for (const [id, company] of [['msc', 'MSC'], ['costa', 'Costa']]) {
    await page.goto('/roteiros/cruzeiros.html');
    const link = page.getByTestId('contato-cruzeiros-' + id);
    await checkContact(context, link, 'Olá! Quero conhecer os cruzeiros ' + company + ' com embarque em Santos na temporada 2026/27.');
  }
});

test('passagens e São Sebastião preservam assuntos distintos', async ({ page, context }) => {
  await page.goto('/index.html#passagens');
  await checkContact(context, page.getByTestId('contato-passagens'), /cotação de passagem aérea/u, 'Solicitar cotação de passagem');
  await page.goto('/roteiros/sao-sebastiao.html');
  await checkContact(context, page.getByTestId('proposta-sao-sebastiao-detalhe'), /roteiro sob medida em São Sebastião/u, 'Solicitar proposta');
});

async function emptyCatalog(page) {
  await page.route('**/catalog.js*', route => route.fulfill({
    contentType: 'application/javascript',
    body: 'const RUD_CATALOG = { destinations: [] };'
  }));
}

test('o catálogo vazio abre o atendimento geral', async ({ page, context }) => {
  await emptyCatalog(page);
  await page.goto('/destinos.html');
  await checkContact(context, page.getByTestId('catalogo-contato-geral'), /Quero falar com a Rud Viagens\./u, 'Falar com a Rud Viagens');
});

const unavailable = "window.RUD_CONTATO = { compor: () => ({ estado: 'indisponivel', href: null, rotulo: 'Atendimento indisponível' }) };";
const thrown = "window.RUD_CONTATO = { compor: () => { throw new Error('falha simulada'); } };";

for (const [state, body] of [['ausente', undefined], ['com erro', thrown], ['indisponível', unavailable]]) {
  test('mostra estado em texto quando o compositor está ' + state, async ({ page }) => {
    await emptyCatalog(page);
    await page.route('**/contato-whatsapp.js*', route => body
      ? route.fulfill({ contentType: 'application/javascript', body })
      : route.abort());
    await page.goto('/destinos.html');
    const action = page.getByTestId('catalogo-contato-geral');
    await expect(action).toHaveText('Atendimento indisponível');
    await expect(action).toHaveJSProperty('localName', 'span');
    await expect(page.getByTestId('catalogo-indisponivel').getByRole('link')).toHaveCount(0);
  });
}
