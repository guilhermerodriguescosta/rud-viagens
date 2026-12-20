import { expect, test } from '@playwright/test';

test('apresenta milhas como primeiro destaque e mantém os avisos do curso', async ({ page }) => {
  await page.goto('/');
  const destaque = page.locator('main > section').first();
  await expect(destaque).toHaveAttribute('id', 'inicio');
  await expect(destaque.getByRole('heading', { level: 1 })).toHaveText('Use suas milhas para viajar mais.');
  await expect(destaque.getByText(/pontos do cartão/)).toBeVisible();
  await expect(destaque.getByTestId('conhecer-consultoria')).toHaveAttribute(
    'href', 'roteiros/consultoria-milhas.html'
  );
  await expect(destaque.getByTestId('conhecer-consultoria')).toHaveText('Conhecer a consultoria de milhas');
  await expect(destaque.getByTestId('treinamento-status')).toHaveText('Rota das Milhas · Treinamento em breve');
});

test('planejar a viagem abre o catálogo sem passar pela consultoria', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Planejar minha viagem', exact: true }).click();
  await expect(page).toHaveURL(/\/destinos\.html$/);
  await expect(page.getByRole('heading', { name: 'Todos os destinos' })).toBeVisible();
});

test('preserva a ordem dos itens publicados e as âncoras legadas', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByTestId('menu-principal');
  const published = menu.getByRole('link', { name: /^(Início|Milhas aéreas|Cruzeiros|Contato)$/u });
  await expect(published).toHaveText(['Início', 'Milhas aéreas', 'Cruzeiros', 'Contato']);
  for (const fragment of ['inicio', 'milhas', 'contato', 'experiencias', 'servicos', 'sobre', 'duvidas', 'diferenciais']) {
    await expect(page.locator(`#${fragment}`)).toHaveCount(1);
  }
  await expect(page.getByRole('link', { name: 'Créditos das fotos' })).toHaveAttribute(
    'href', 'roteiros/creditos-fotos.html'
  );
});

test('abre o menu por teclado e restaura o foco com Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const botao = page.getByTestId('menu-principal-botao');
  const menu = page.getByTestId('menu-principal');
  await expect(menu).toBeHidden();
  await botao.focus();
  await page.keyboard.press('Enter');
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(menu.getByRole('link', { name: 'Início' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
  await expect(botao).toBeFocused();
});

test('leva ao destino por meio do menu compacto e fecha a navegação', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByTestId('menu-principal-botao').click();
  await page.getByTestId('menu-principal').getByRole('link', { name: 'Contato' }).click();
  await expect(page).toHaveURL(/#contato$/);
  await expect(page.getByTestId('menu-principal')).toBeHidden();
  await expect(page.getByTestId('contato-geral')).toHaveText('Falar com a Rud Viagens');
});

test('o interesse no Rota das Milhas usa a mensagem prevista', async ({ page }) => {
  await page.goto('/');
  const contato = page.getByTestId('interesse-rota-milhas');
  await expect(contato).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  const destino = new URL(await contato.getAttribute('href'));
  expect(destino.pathname).toBe('/5519999287766');
  expect(destino.searchParams.get('text')).toBe('Olá! Tenho interesse no Rota das Milhas.');
});

test('a home cabe nos três perfis e preserva a proporção do escudo', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const destaque = page.locator('#inicio .concept-art img');
    expect(await destaque.evaluate(img => img.loading)).toBe('eager');
    await destaque.evaluate(img => img.decode());
    await expect(page.locator('.about-photo img')).toHaveAttribute('loading', 'lazy');
    const escudo = page.getByTestId('escudo-rud');
    await escudo.evaluate(img => img.decode());
    const dados = await escudo.evaluate(img => {
      const { width, height } = img.getBoundingClientRect();
      return { exibida: width / height, original: img.naturalWidth / img.naturalHeight };
    });
    expect(dados.exibida).toBeCloseTo(dados.original, 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
