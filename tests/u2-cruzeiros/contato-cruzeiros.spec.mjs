import { expect, test } from '@playwright/test';

const homePath = '/';
const cruisePath = '/roteiros/cruzeiros.html';
const generalMessage = 'Olá! Quero falar com a Rud Viagens.';

async function modifyScript(page, pattern, transform) {
  await page.route(pattern, async route => {
    const response = await route.fetch();
    await route.fulfill({ response, body: transform(await response.text()) });
  });
}

function removeHomeMessage(page) {
  return modifyScript(page, url => url.pathname === '/', body =>
    body.replace(' data-contato-mensagem="Olá! Quero ajuda para escolher meu próximo cruzeiro."', ''));
}

for (const { id, path, label, message } of [
  { id: 'home', path: homePath, label: 'Quero encontrar meu próximo cruzeiro',
    message: 'Olá! Quero ajuda para escolher meu próximo cruzeiro.' },
  { id: 'msc', path: cruisePath, label: 'Conversar sobre a MSC Cruzeiros no WhatsApp',
    message: 'Olá! Quero conhecer os cruzeiros MSC com embarque em Santos na temporada 2026/27.' },
  { id: 'costa', path: cruisePath, label: 'Conversar sobre a Costa Cruzeiros no WhatsApp',
    message: 'Olá! Quero conhecer os cruzeiros Costa com embarque em Santos na temporada 2026/27.' }
]) {
  test('abre o contato oficial com o rótulo e a mensagem de ' + id, async ({ page, context }) => {
    await context.route('https://wa.me/**', route => route.fulfill({ body: 'Contato interceptado' }));
    await page.goto(path);
    const cta = page.getByTestId('contato-cruzeiros-' + id);
    await expect(cta).toHaveRole('link');
    await expect(cta).toHaveAccessibleName(label);
    const [popup] = await Promise.all([page.waitForEvent('popup'), cta.click()]);
    await popup.waitForLoadState();
    const destination = new URL(popup.url());
    expect(destination.protocol).toBe('https:');
    expect(destination.hostname).toBe('wa.me');
    expect(destination.pathname).toBe('/5519999287766');
    expect(destination.searchParams.get('text')).toBe(message);
  });
}

test('usa a mensagem e o rótulo gerais na home e na companhia sem mensagem específica', async ({ page }) => {
  await modifyScript(page, /\/catalog\.js\?/, body =>
    body + '\nRUD_CATALOG.cruiseCompanies[0].message = "";\n');
  await removeHomeMessage(page);
  for (const [path, id] of [[homePath, 'home'], [cruisePath, 'msc']]) {
    await page.goto(path);
    const cta = page.getByTestId('contato-cruzeiros-' + id);
    await expect(cta).toHaveAccessibleName('Falar com a Rud Viagens');
    const destination = new URL(await cta.getAttribute('href'));
    expect(destination.origin).toBe('https://wa.me');
    expect(destination.pathname).toBe('/5519999287766');
    expect(destination.searchParams.get('text')).toBe(generalMessage);
  }
});

test('mantém os CTAs inertes para número inválido, compositor bloqueado ou mensagem geral ausente', async ({ page }) => {
  const script = /\/contato-whatsapp\.js\?/;
  await removeHomeMessage(page);
  await modifyScript(page, /\/catalog\.js\?/, body =>
    body + '\nRUD_CATALOG.cruiseCompanies[0].message = "";\n');
  for (const scenario of ['invalid-number', 'missing-general-message', 'blocked-composer']) {
    await page.unroute(script);
    if (scenario === 'blocked-composer') {
      await page.route(script, route => route.abort());
    } else {
      await modifyScript(page, script, body => scenario === 'invalid-number'
        ? body.replace("'5519999287766'", "'0'")
        : body.replace("'" + generalMessage + "'", "''"));
    }
    for (const [path, id] of [[homePath, 'home'], [cruisePath, 'msc']]) {
      await page.goto(path);
      const cta = page.getByTestId('contato-cruzeiros-' + id);
      await expect(cta).toHaveText('Atendimento indisponível');
      await expect(cta).not.toHaveAttribute('href');
      expect(await cta.evaluate(action => action.tabIndex)).toBe(-1);
    }
  }
});

test('resolve o CTA antes de inserir e renderizar novamente os cartões', async ({ page }) => {
  await page.addInitScript(() => {
    const original = Element.prototype.replaceWith;
    window.contatosAnexados = [];
    Element.prototype.replaceWith = function (...nodes) {
      if (this.hasAttribute('data-cruise-company-content')) {
        const contact = nodes[0].querySelector('[data-testid^="contato-cruzeiros-"]');
        window.contatosAnexados.push({ tag: contact?.tagName, href: contact?.getAttribute('href'),
          label: contact?.textContent });
      }
      return original.apply(this, nodes);
    };
  });
  await page.goto(cruisePath);
  await page.evaluate(() => {
    RUD_CATALOG.cruiseCompanies[0].message = '';
    renderCruiseCompanies();
    window.RUD_CONTATO = null;
    renderCruiseCompanies();
  });
  const outcomes = await page.evaluate(() => window.contatosAnexados);
  expect(outcomes).toHaveLength(6);
  expect(outcomes.slice(0, 2)).toEqual([
    { tag: 'A', href: expect.stringMatching(/^https:\/\/wa\.me\/5519999287766\?/), label: 'Conversar sobre a MSC Cruzeiros no WhatsApp' },
    { tag: 'A', href: expect.stringMatching(/^https:\/\/wa\.me\/5519999287766\?/), label: 'Conversar sobre a Costa Cruzeiros no WhatsApp' }
  ]);
  expect(outcomes[2]).toEqual({ tag: 'A', href: expect.stringMatching(/^https:\/\/wa\.me\/5519999287766\?/),
    label: 'Falar com a Rud Viagens' });
  expect(outcomes.slice(4)).toEqual(Array.from({ length: 2 }, () =>
    ({ tag: 'SPAN', href: null, label: 'Atendimento indisponível' })));
});
