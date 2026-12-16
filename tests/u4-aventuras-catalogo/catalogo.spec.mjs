import { expect, test } from '@playwright/test';

const names = ['Chapada Diamantina', 'Lençóis Maranhenses', 'Jalapão'];
const cards = (page, attribute = 'data-all-destinations') => page.locator('[' + attribute + '] article');
const headings = (page, attribute) => cards(page, attribute).getByRole('heading');

function replaceCatalog(page, destinations) {
  return page.route('**/catalog.js*', route => route.fulfill({
    contentType: 'application/javascript',
    body: 'const RUD_CATALOG = ' + JSON.stringify({ destinations }) + ';'
  }));
}

const chapada = {
  name: 'Chapada Diamantina', category: 'Aventura', short: 'Trilhas e cachoeiras',
  href: 'roteiros/chapada-diamantina.html', image: 'assets/galerias/chapada-diamantina/capa.jpg', alt: 'Gruta'
};
const jalapao = { ...chapada, name: 'Jalapão', href: 'roteiros/jalapao.html' };

test('seleciona os três destaques e preserva seus percursos de volta', async ({ page }) => {
  await page.goto('/');
  await expect(headings(page, 'data-featured-experiences')).toHaveText(names);
  for (const [index, slug] of ['chapada-diamantina', 'lencois-maranhenses', 'jalapao'].entries()) {
    await expect(cards(page, 'data-featured-experiences').nth(index).getByRole('link')).toHaveAttribute('href', 'roteiros/' + slug + '.html');
    await page.goto('/roteiros/' + slug + '.html');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('link', { name: /Todos os destinos/u }).first().click();
    await expect(page).toHaveURL(/\/destinos\.html$/u);
    await page.goto('/');
  }
});

test('publica o catálogo completo com rotas acessíveis e na ordem da fonte', async ({ page, request }) => {
  await page.goto('/destinos.html');
  await expect(headings(page)).toHaveText([
    'Roteiro sob medida — São Sebastião', 'Chapada Diamantina', 'Vale do Pati', 'Jalapão',
    'Lençóis Maranhenses', 'Cruzeiros', 'Chapada das Mesas', 'Bonito', 'Foz do Iguaçu', 'Morro de São Paulo'
  ]);
  const links = await cards(page).getByRole('link').evaluateAll(elements => elements.map(element => element.href));
  for (const link of links) expect((await request.get(link)).ok(), link).toBe(true);
});

test('reflete a retirada editorial em home e catálogo sem mudar a ordem dos destaques', async ({ page }) => {
  await replaceCatalog(page, [jalapao, chapada]);
  await page.goto('/');
  await expect(headings(page, 'data-featured-experiences')).toHaveText(['Chapada Diamantina', 'Jalapão']);
  await page.getByTestId('ver-catalogo').click();
  await expect(headings(page)).toHaveText(['Jalapão', 'Chapada Diamantina']);
});

test('lista vazia mantém navegação e mostra atendimento geral', async ({ page }) => {
  await replaceCatalog(page, []);
  await page.goto('/');
  await expect(cards(page, 'data-featured-experiences')).toHaveCount(0);
  await page.getByTestId('ver-catalogo').click();
  await expect(page.getByTestId('catalogo-indisponivel')).toBeVisible();
  await expect(page.getByTestId('catalogo-contato-geral')).toHaveText('Falar com a Rud Viagens');
});

test('fonte ausente mantém o aviso e o retorno à home', async ({ page }) => {
  await page.route('**/catalog.js*', route => route.abort());
  await page.goto('/destinos.html');
  await expect(page.getByTestId('catalogo-indisponivel')).toBeVisible();
  await page.getByRole('link', { name: /Voltar para a Home/u }).click();
  await expect(page).toHaveURL(/index\.html#experiencias$/u);
});

test('ignora rotas externas e entradas incompletas ou duplicadas e renderiza texto literal', async ({ page }) => {
  await replaceCatalog(page, [
    { ...chapada, name: '<em>Chapada</em>' },
    { ...chapada, name: 'Duplicada' },
    { ...jalapao, href: 'https://example.org/roteiros/jalapao.html' },
    { ...jalapao, short: ' ' }
  ]);
  await page.goto('/destinos.html');
  await expect(headings(page)).toHaveText(['<em>Chapada</em>']);
  await expect(cards(page).locator('em')).toHaveCount(0);
});
