import { expect, test } from '@playwright/test';

test('captura de rede da home móvel antes e depois da rolagem', async ({ context, page }, testInfo) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });

  const imageRequests = [];
  const failed = [];
  page.on('request', request => {
    if (request.resourceType() === 'image') imageRequests.push(new URL(request.url()).pathname);
  });
  page.on('requestfailed', request => {
    if (new URL(request.url()).hostname === '127.0.0.1') failed.push(new URL(request.url()).pathname);
  });
  page.on('response', response => {
    const url = new URL(response.url());
    if (url.hostname === '127.0.0.1' && response.status() >= 400) failed.push(url.pathname);
  });

  await page.goto('/index.html', { waitUntil: 'networkidle' });
  const beforeScroll = [...imageRequests];
  const visible = await page.locator('img').evaluateAll(images => images.filter(image => {
    const bounds = image.getBoundingClientRect();
    return bounds.top < innerHeight && bounds.bottom > 0 && bounds.width > 0;
  }).map(image => new URL(image.currentSrc || image.src).pathname));

  const covers = page.locator('[data-featured-experiences] img');
  const coverSources = await covers.evaluateAll(images => images.map(image => new URL(image.src).pathname));
  expect(coverSources.length).toBeGreaterThan(0);
  for (const cover of await covers.all()) {
    await cover.scrollIntoViewIfNeeded();
    await expect.poll(() => cover.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  }
  const evidence = {
    viewport: '360 × 800 CSS px', cacheDisabled: true, beforeScroll, visible,
    coverSources, afterScroll: imageRequests.slice(beforeScroll.length), failed
  };
  await testInfo.attach('Captura de rede', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
  console.log(JSON.stringify(evidence));

  expect(failed).toEqual([]);
  expect(coverSources.every(source => imageRequests.includes(source))).toBeTruthy();
});
