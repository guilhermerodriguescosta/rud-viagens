import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const destinos = [
  ["lencois-maranhenses","Lençóis Maranhenses",["foto-1.jpg","foto-2.jpg","foto-3.jpg","foto-4.jpg","foto-5.jpg","foto-6.jpg","foto-7.jpg","foto-8.jpg","foto-9.jpg","capa.jpg","foto-11.jpg","foto-12.jpg"]],
  ["bonito","Bonito",["capa.jpg","rio-sucuri.jpg","flutuacao.jpg","natureza.jpg","rud-1.jpg","rud-2.jpg","rud-3.jpg","rud-4.jpg","rud-5.jpg","rud-6.jpg","rud-7.jpg"]],
  ["chapada-das-mesas","Chapada das Mesas",["foto-1.jpg","foto-2.jpg","foto-3.jpg","foto-4.jpg","foto-5.jpg","foto-6.jpg","foto-7.jpg","foto-8.jpg","foto-9.jpg","foto-10.jpg","foto-11.jpg","foto-12.jpg","rud-1.jpg","rud-5.jpg","rud-6.jpg","rud-7.jpg","rud-8.jpg","rud-9.jpg"]],
  ["chapada-diamantina","Chapada Diamantina",["foto-1.jpg","foto-2.jpg","foto-3.jpg","foto-4.jpg","foto-5.jpg","foto-6.jpg","foto-7.jpg","foto-8.jpg","foto-9.jpg","capa.jpg","foto-11.jpg","foto-12.jpg"]],
  ["foz-do-iguacu","Foz do Iguaçu",["capa.jpg","cataratas.jpg","arco-iris.jpg","passarela.jpg"]],
  ["jalapao","Jalapão",["foto-1.jpg","foto-2.jpg","foto-3.jpg","foto-4.jpg","foto-5.jpg","foto-6.jpg","foto-7.jpg","foto-8.jpg","foto-9.jpg","foto-10.jpg","foto-11.jpg","foto-12.jpg"]],
  ["morro-de-sao-paulo","Morro de São Paulo",["capa.jpg","primeira-praia.jpg","barcos-ao-por-do-sol.jpg","grupo-rud.jpg"]],
  ["sao-sebastiao","São Sebastião",["foto-1.jpg","foto-2.jpg","foto-3.jpg","foto-4.jpg","foto-5.jpg","foto-6.jpg","capa.jpg","foto-8.jpg","foto-9.jpg","foto-10.jpg","foto-11.jpg","foto-12.jpg","foto-13.jpg","foto-14.jpg","foto-15.jpg","foto-16.jpg","foto-17.jpg"]],
  ["vale-do-pati","Vale do Pati",["foto-1.jpg","foto-2.jpg","foto-3.jpg","foto-4.jpg","foto-5.jpg","foto-6.jpg","foto-7.jpg","foto-8.jpg","foto-9.jpg","capa.jpg","foto-11.jpg","foto-12.jpg"]]
];
const registro = 'aidlc/spaces/default/intents/261218-refinamento-destinos';
const paginas = destinos.map(([slug]) => '/roteiros/' + slug + '.html');
const previas = [1,2,3,4,5].map(i => pathToFileURL(resolve(registro, 'inception/refined-mockups', i + '.html')).href);
const larguras = [360, 1440];
const contato = readFileSync('contato-whatsapp.js', 'utf8');
function compor(oferta, fonte = contato) {
  const window = {};
  vm.runInNewContext(fonte, { window, URLSearchParams });
  return window.RUD_CONTATO.compor(oferta);
}
const oferta = { assunto: 'aventuras', mensagem: 'Olá! São Sebastião & Foz do Iguaçu', rotulo: 'Planejar' };
test('número oficial', () => expect(compor(oferta).href).toMatch(/^https:\/\/wa\.me\/5519999287766\?/));
test('contato geral', () => expect(compor().estado).toBe('geral'));
test('acentos e separadores', () => expect(new URL(compor(oferta).href).searchParams.get('text')).toBe(oferta.mensagem));
test('número inválido', async ({page}) => {
  const fonte = contato.replace('5519999287766','x');
  expect(compor(oferta, fonte).href).toBeNull();
  await page.route('**/contato-whatsapp.js*', r => r.fulfill({body: fonte}));
  await page.goto(paginas[0]);
  await expect(page.locator('.pin')).toHaveText('Atendimento indisponível');
  await expect(page.locator('a.ct')).toHaveCount(0);
});
test('troca de destino preserva a mensagem correta', async ({ page }) => {
  for (const [i,url] of paginas.entries()) {
    await page.goto(url);
    for (const href of await page.locator('.ct').evaluateAll(links => links.map(a=>a.href)))
      expect(new URL(href).searchParams.get('text')).toContain(destinos[i][1]);
  }
});
test('clique direto e retorno sem envio', async ({ page, context }) => {
  await context.route('https://wa.me/**', r=>r.fulfill({body:'teste'}));
  await page.goto(paginas[0]);
  const popup = page.waitForEvent('popup');
  await page.locator('.pin').click();
  const tab = await popup;
  expect(tab.url()).toContain('https://wa.me/5519999287766?');
  await tab.close();
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.evaluate(()=>localStorage.length+sessionStorage.length)).toBe(0);
});

test('fotos e descrições originais', async ({page}) => {
  for (const [i,url] of paginas.entries()) {
    await page.goto(url);
    const [slug,,files] = destinos[i];
    const fotos = await page.locator('.album img').evaluateAll(imgs=>imgs.map(img=>img.alt && new URL(img.src).pathname));
    expect(fotos).toEqual(files.map(file=>'/assets/galerias/'+slug+'/'+file));
  }
});
test('prioridade da capa', async ({page}) => {
  for (const url of paginas) {
    await page.goto(url);
    await expect(page.locator('.cover img')).toHaveAttribute('fetchpriority','high');
    await expect(page.locator('.cover img')).not.toHaveAttribute('loading','lazy');
  }
});
test('álbum com espaço reservado e carga sob demanda', async ({page}) => {
  for (const url of paginas) {
    await page.goto(url);
    expect(await page.locator('.album img').evaluateAll(imgs=>imgs.every(i=>i.loading==='lazy' && i.height>0))).toBe(true);
  }
});
test('ampliação pelo teclado', async ({page}) => {
  await page.goto(paginas[0]);
  await page.locator('.cover button').press('Enter');
  await expect(page.locator('dialog[open] img')).toHaveAttribute('src',/foto-9/);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('dialog[open] img')).toHaveAttribute('src',/capa/);
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
});
for (const total of [false,true]) test(total?'falha total':'falha individual', async ({page}) => {
  await page.route(total?'**/galerias/**':'**/foto-1.jpg',r=>r.abort());
  await page.goto(paginas[0]);
  const first=page.locator('.album img').first();
  await first.scrollIntoViewIfNeeded();
  await expect.poll(()=>first.evaluate(i=>i.complete && !i.naturalWidth && i.height>0 && !!i.alt)).toBe(true);
  await expect(page.locator('.pin')).toHaveAttribute('href',/^https:/);
  await expect(page.locator('header a').last()).toBeVisible();
  if(!total) await expect.poll(()=>page.locator('.album img').nth(1).evaluate(i=>i.naturalWidth)).toBeGreaterThan(0);
});

test('acesso direto e recarga', async ({page}) => {
  for(const url of [...paginas,...previas]){
    await page.goto(url);
    await page.reload();
    await expect(page.locator('h1')).toBeVisible();
  }
});
test('conteúdo personalizado', async ({page}) => {
  for(const [i,url] of paginas.entries()){
    await page.goto(url);
    await expect(page.locator('h1')).toContainText(destinos[i][1]);
    await expect(page.locator('.cards h3')).toHaveCount(3);
    if(i) await expect(page.locator('main')).not.toContainText('Lençóis Maranhenses');
  }
});
test('retorno ao catálogo', async ({page}) => {
  for(const url of [...paginas,...previas]){
    await page.goto(url);
    await page.locator('header a[href$="destinos.html"]').click();
    await expect(page).toHaveURL(/destinos\.html$/);
  }
});
test('foco e contato sem sobreposição', async ({page}, info) => {
  for(const width of larguras){
    await page.setViewportSize({width,height:860});
    for(const url of [...paginas,...previas]){
      await page.goto(url);
      if (paginas.includes(url)) await page.locator('.cover img').evaluate(img=>img.decode());
      if (paginas.includes(url)) await page.screenshot({path:info.outputPath(width+'-'+url.split('/').pop()+'.png')});
      await page.keyboard.press('Tab');
      expect(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle)).not.toBe('none');
      expect(await page.evaluate(()=>document.body.scrollWidth)).toBeLessThanOrEqual(width);
      if(width===360 && paginas.includes(url)){
        const box=await page.locator('.pin').boundingBox();
        expect(box.y).toBeGreaterThanOrEqual(await page.evaluate(()=>document.body.clientHeight));
        expect(box.y+box.height).toBeLessThanOrEqual(860);
      }
    }
  }
});
test('LCP e recursos locais', async ({page}) => {
  test.setTimeout(180000);
  const erros=[];
  page.on('pageerror',e=>erros.push(e.message));
  page.on('response',r=>{ if(r.status()>=400) erros.push(r.url()); });
  page.on('requestfailed',r=>{ if(!r.failure()?.errorText.includes('ABORTED')) erros.push(r.url()); });
  await page.route('**/*',r=>/^(file:|http:\/\/127\.0\.0\.1:4173\/)/.test(r.request().url())?r.continue():r.abort());
  await page.addInitScript(()=>{
    new PerformanceObserver(list=>{window.lcp=list.getEntries().at(-1).startTime;}).observe({type:'largest-contentful-paint',buffered:true});
  });
  for(const width of larguras){
    await page.setViewportSize({width,height:860});
    for(const url of [...paginas,...previas]){
      const tempos=[];
      for(let i=0;i<3;i++){
        await page.goto(url);
        await page.waitForFunction(()=>window.lcp>0);
        await page.locator('main img').first().evaluate(img=>img.decode());
        await page.waitForTimeout(160);
        tempos.push(await page.evaluate(()=>window.lcp));
      }
      await page.locator('main img').evaluateAll(imgs=>Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()})));
      const mediana=tempos.sort((a,b)=>a-b)[1];
      console.log(width,url.split('/').pop(),mediana,erros);
      expect(mediana).toBeLessThanOrEqual(2500);
      expect(erros).toEqual([]);
    }
  }
});
test('áreas preservadas', async ({page})=>{
  for(const width of larguras){
    await page.setViewportSize({width,height:860});
    for(const [path,links] of [
      ['index',['destinos.html','roteiros/cruzeiros.html']],
      ['destinos',['index.html#experiencias',...paginas.map(url=>url.slice(1))]],
      ['roteiros/cruzeiros',['../destinos.html','../index.html#cruzeiros','#msc','#costa']]
    ]){
      await page.goto(pathToFileURL(resolve(path+'.html')).href);
      for (const href of links) {
        await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
      }
      if(path==='roteiros/cruzeiros'){
        // O Atlas substituiu a página antiga. Validar a composição em qualquer clone,
        // inclusive sem as capturas locais do refinamento anterior.
        const header=page.locator('.route-header');
        await expect(header.locator('.brand img')).toBeInViewport();
        await header.locator('.brand img').evaluate(img=>img.decode());
        for(const href of links){
          await expect(page.locator('a[href="'+href+'"]').first()).toBeInViewport();
        }
        await expect(page.locator('#msc, #costa')).toHaveCount(2);
        await expect(page.locator('.fleetTabs button')).toHaveCount(5);
        await expect(page.locator('.atlasGrid button')).toHaveCount(10);
        await expect(page.locator('.mosaic button')).toHaveCount(5);
        const cover=page.locator('.mosaic img').first();
        await expect(cover).toBeInViewport();
        await cover.evaluate(img=>img.decode());
        const layout=await page.evaluate(()=>{
          const rect=selector=>document.querySelector(selector).getBoundingClientRect();
          const rows=['.route-header','.shortcuts','#frota','.fleetTabs','#ship','#atlas'].map(rect);
          const controls=Array.from(document.querySelectorAll('.route-header a,.shortcuts a,.fleetTabs button,.mosaic button,.atlasGrid button'),el=>el.getBoundingClientRect());
          return {
            ordered:rows.every((box,i)=>!i || box.top>=rows[i-1].bottom-1),
            inside:controls.every(box=>box.left>=0 && box.right<=innerWidth+1 && box.height>0),
            gutter:rect('.shortcuts').left,
            overflow:Math.max(document.body.scrollWidth,document.documentElement.scrollWidth),
            coverWidth:rect('.mosaic img').width,
            coverHeight:rect('.mosaic img').height,
            columns:getComputedStyle(document.querySelector('.atlasGrid')).gridTemplateColumns.split(' ').length
          };
        });
        expect(layout.ordered).toBe(true);
        expect(layout.inside).toBe(true);
        expect(layout.gutter).toBeGreaterThanOrEqual(14);
        expect(layout.overflow).toBeLessThanOrEqual(width);
        expect(layout.coverWidth).toBeGreaterThan(width*(width<=1000?0.8:0.38));
        expect(layout.coverHeight).toBeGreaterThan(200);
        expect(layout.columns).toBe(width<=650?2:width<=1000?3:5);
        continue;
      }
      const base=registro+'/.aidlc-engine/'+width+path.split('/').pop()+'PRE.png';
      // O catálogo carrega fotos sob demanda, então comparar o cabeçalho e a introdução.
      const height=path==='destinos'?360:860;
      const atual=await page.screenshot({animations:'disabled'});
      if(existsSync(base)){
        const imagens=[readFileSync(base),atual].map(b=>'data:image/png;base64,'+b.toString('base64'));
        const igual=await page.evaluate(async ({width,height,imagens})=>{
          const canvas=document.createElement('canvas');
          canvas.width=width;
          canvas.height=height;
          const capturas=[];
          for(const src of imagens){
            const img=new Image();
            img.src=src;
            await img.decode();
            canvas.getContext('2d').drawImage(img,0,0);
            capturas.push(canvas.toDataURL());
          }
          return capturas[0]===capturas[1];
        },{width,height,imagens});
        expect(igual,path+width).toBe(true);
      }
    }
  }
});
