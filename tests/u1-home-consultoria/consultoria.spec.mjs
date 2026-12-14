import { expect, test } from '@playwright/test';

const rota = '/roteiros/consultoria-milhas.html';

test('explica diagnóstico, formato, duração, acompanhamento e investimento', async ({ page }) => {
  await page.goto(rota);
  await expect(page.getByRole('heading', { name: 'Diagnóstico do perfil' })).toBeVisible();
  await expect(page.getByText(/enviamos o formulário de diagnóstico pelo WhatsApp/)).toBeVisible();
  await expect(page.getByText('Online ou presencial, conforme combinado', { exact: true })).toBeVisible();
  await expect(page.getByText('Aproximadamente 2h30', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Acompanhamento até a primeira emissão' })).toBeVisible();
  await expect(page.getByText(/R\$ 800,00/).first()).toBeVisible();
  await expect(page.locator('.consultoria-process').getByText(/acesso ao grupo exclusivo/)).toBeVisible();
});

test('apresenta as condições da oferta junto de cada chamada de atendimento', async ({ page }) => {
  await page.goto(rota);
  for (const id of ['contratar-consultoria', 'contratar-consultoria-final']) {
    const link = page.getByTestId(id);
    const descricao = await link.getAttribute('aria-describedby');
    expect(descricao).toBeTruthy();
    const condicoes = page.locator(`#${descricao}`);
    await expect(condicoes).toBeVisible();
    await expect(condicoes).toContainText('Disponibilidade e custos podem variar');
    await expect(condicoes).toContainText('não garante aprovação de cartão, valor de economia ou data de emissão');
  }
});

test('a chamada de consultoria tem rótulo e mensagem específicos', async ({ page }) => {
  await page.goto(rota);
  const link = page.getByTestId('contratar-consultoria');
  await expect(link).toHaveText('Quero contratar minha consultoria');
  await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  const url = new URL(await link.getAttribute('href'));
  expect(url.pathname).toBe('/5519999287766');
  expect(url.searchParams.get('text')).toContain('contratar a consultoria individual de milhas');
});

test('preserva o retorno a Milhas na home', async ({ page }) => {
  await page.goto(rota);
  await page.getByTestId('voltar-milhas').click();
  await expect(page).toHaveURL(/\/index\.html#milhas$/);
  await expect(page.locator('#milhas')).toBeVisible();
});

test('o conteúdo cabe no celular, tablet e desktop sem rolagem horizontal', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(rota);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('o escudo mantém a proporção original em cada perfil', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(rota);
    const escudo = page.getByTestId('escudo-rud');
    await escudo.evaluate(img => img.decode());
    const dados = await escudo.evaluate(img => {
      const { width, height } = img.getBoundingClientRect();
      return { exibida: width / height, original: img.naturalWidth / img.naturalHeight };
    });
    expect(dados.exibida).toBeCloseTo(dados.original, 2);
  }
});
