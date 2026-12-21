import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const path='/roteiros/cruzeiros.html';
test.beforeEach(async ({page}) => {
  await page.clock.setFixedTime(new Date('2026-12-20T13:00Z'));
  await page.goto(path);
});
test('mostra navios antes das escalas, inclusive nos atalhos', async ({page})=>{
  await expect(page.locator('.shortcuts a').first()).toHaveAttribute('href','#frota');
  await expect(page.locator('#ship, #atlas').first()).toHaveId('ship');
  await expect(page.locator('.atlasGrid button')).toHaveCount(10);
  await expect(page.locator('#season')).toContainText('2026/2027');
  for(const width of [360,768,1440]){
    await page.setViewportSize({width,height:860});
    expect(await page.evaluate(()=>document.body.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
test('permite ir do Virtuosa a Búzios e voltar por outro navio',async ({page})=>{
  const routes=page.locator('#ship .itinerary');
  await expect(routes.filter({hasText:'Maceió'})).toHaveCount(1);
  await expect(routes.filter({hasText:'já realizada'})).toHaveCount(1);
  await routes.first().getByText('Búzios').click();
  await expect(page.locator('#land')).toBeFocused();
  await expect(page.locator('#land')).toContainText('MSC Virtuosa');
  await page.locator('#land [data-ship]').filter({hasText:'MSC Divina'}).first().click();
  await expect(page.locator('#ship h2')).toHaveText('MSC Divina');
  await expect(page.locator('#ship')).toBeFocused();
});
test('exibe fotos sob demanda e três destaques de cada navio',async ({page})=>{
  const names=page.locator('.fleetTabs button');
  await expect(names).toHaveCount(5);
  for(const button of await names.all()){
    await button.click();
    await expect(page.locator('.perks h4')).toHaveCount(3);
    await expect(page.locator('.mosaic img')).toHaveCount(5);
    expect(await page.locator('.mosaic img').evaluateAll(list=>list.every(i=>i.loading==='lazy'))).toBe(true);
    await expect(page.getByText('Explorar os ambientes')).toHaveCount(0);
    await page.getByRole('button', { name: 'Ver todas as 20 fotos' }).click();
    await expect(page.locator('.step span')).toHaveText('1 de 20');
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('.step span')).toHaveText('20 de 20');
    await page.keyboard.press('Escape');
  }
});
test('abre as dez escalas e suas seis imagens',async ({page})=>{
  for(const button of await page.locator('.atlasGrid button').all()){
    await button.click();
    await expect(page.locator('#land .postcards button')).toHaveCount(6);
    const cards = page.locator('.postcards button');
    await expect(cards.first().locator('img')).toHaveAttribute('src', await button.locator('img').getAttribute('src'));
    for (const card of await cards.all()) {
      await card.locator('img').evaluate(img => { img.loading = 'eager'; return img.decode(); });
    }
    await cards.first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('img')).toBeVisible();
    await expect(dialog.getByRole('link')).toHaveCount(0);
    await page.keyboard.press('Escape');
  }
});
test('não executa texto vindo do catálogo',async ({page})=>{
  await page.evaluate(()=>{
    RUD_CATALOG.cruiseCompanies[0].routes[0].ports[1]='<img id="estranho">';
    renderCruiseCompanies();
  });
  await expect(page.locator('#estranho')).toHaveCount(0);
  await expect(page.locator('#ship')).toContainText('<img id="estranho">');
});
test('a prévia continua acessível apenas pelo endereço separado',async ({page})=>{
  await expect(page.locator('select, a[href*="refined-mockups"]')).toHaveCount(0);
  const preview=pathToFileURL(resolve('aidlc/spaces/default/intents/261220-reformulacao-cruzeiros/inception/refined-mockups/index.html'));
  await page.goto(preview.href+'#proposta-6');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex');
  await expect(page.locator('option')).toHaveCount(8);
  await expect(page.locator('#atlas, #frota').first()).toHaveId('atlas');
});
