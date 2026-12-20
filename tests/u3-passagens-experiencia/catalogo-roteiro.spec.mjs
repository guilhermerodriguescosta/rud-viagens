import { expect, test } from '@playwright/test';

const name = 'Roteiro sob medida — São Sebastião';
const path = '/roteiros/sao-sebastiao.html';

test('catálogo mostra uma oferta atual personalizada com JavaScript', async ({ page }) => {
  await page.goto('/destinos.html');
  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) });
  await expect(card).toHaveCount(1);
  await expect(card).toContainText('proposta personalizada');
  await expect(card.getByRole('link')).toHaveAttribute('href', path.slice(1));
  await expect(page.getByRole('heading', { name: /Experiência Litoral Norte/u })).toHaveCount(0);
});

test('abre o detalhe pelo cartão do catálogo', async ({ page }) => {
  await page.goto('/destinos.html');
  await page.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) }).getByRole('link').click();
  await expect(page).toHaveURL(/\/roteiros\/sao-sebastiao\.html$/u);
  await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
  await page.locator('footer').getByRole('link', { name: /Todos os destinos/u }).click();
  await expect(page).toHaveURL(/\/destinos\.html$/u);
});

test.describe('rotas e âncoras sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a rota direta mostra o roteiro estático', async ({ page }) => {
    expect((await page.goto(path)).ok()).toBe(true);
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
    await expect(page.locator('main')).toContainText('Datas, duração, orçamento e disponibilidade');
    await expect(page.locator('main')).toContainText('serviços incluídos na proposta antes da reserva');
  });

  test('o retorno estático leva ao catálogo', async ({ page }) => {
    await page.goto(path);
    const back = page.locator('header').getByRole('link', { name: /Todos os destinos/u });
    await expect(page.locator('footer').getByRole('link', { name: /Todos os destinos/u })).toHaveAttribute('href', '../destinos.html');
    await expect(back).toHaveAttribute('href', '../destinos.html');
    await back.click();
    await expect(page).toHaveURL(/\/destinos\.html$/u);
    await expect(page.getByRole('heading', { name: 'Todos os destinos', level: 1 })).toBeVisible();
  });

  test('acessa as âncoras novas e a legada diretamente', async ({ page }) => {
    for (const fragment of ['passagens', 'experiencia-litoral-norte', 'experiencias']) {
      await page.goto(`/index.html#${fragment}`);
      const section = page.locator(`#${fragment}`);
      await expect(section).toHaveCount(1);
      await expect(section).toBeInViewport();
    }
  });
});

test('detalhe e catálogo têm metadados próprios e a galeria continua disponível', async ({ page }) => {
  await page.goto(path);
  await expect(page).toHaveTitle(`${name} | Rud Viagens`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Roteiro sob medida — São Sebastião/u);
  await expect(page.locator('.cover')).toContainText('de acordo com o seu perfil');
  await expect(page.locator('details[open]')).toContainText('serviços incluídos na proposta antes da reserva');
  await page.getByText('O que fica a combinar?', { exact: true }).click();
  const conditions = page.locator('details p').filter({ hasText: 'Datas, duração, orçamento e disponibilidade dependem da sua viagem' });
  await expect(conditions).toBeVisible();
  await expect(conditions).toContainText('serviços fora da proposta não estão incluídos');
  await expect(page.locator('[data-gallery] img')).toHaveCount(17);
  await expect(page.locator('[data-gallery] img').first()).toHaveAttribute('alt', /São Sebastião/u);
  await page.goto('/destinos.html');
  await expect(page).toHaveTitle('Todos os destinos | Rud Viagens');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /todos os destinos/u);
});
