import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { resolve } from 'node:path';

const files = ['catalog.js', 'roteiros/cruzeiros-frota.js', 'roteiros/cruzeiros-fotos.js'];
const source = files.map(file => readFileSync(file, 'utf8')).join('\n');
const { cruiseAtlas, companies, photos, frota } = runInNewContext(
  source + '\n({cruiseAtlas,companies:RUD_CATALOG.cruiseCompanies,photos:RUD_CRUISE_PHOTOS,frota})');
const atlas = (list = companies) => cruiseAtlas(list, new Date('2026-12-20T12:00Z'));

test('mantém cada navio do percurso compartilhado para Búzios', () => {
  const names = atlas().ofPort('Búzios').filter(r => r.nights === 3).map(r => r.ship);
  expect(names).toEqual(expect.arrayContaining(['MSC Virtuosa','MSC Divina']));
});
test('preserva percursos diferentes do mesmo navio', () => {
  const routes = atlas().ofShip('MSC Virtuosa');
  expect(routes.some(r => r.nights === 3 && r.ports.includes('Búzios'))).toBeTruthy();
  expect(routes.some(r => r.ports.includes('Maceió'))).toBeTruthy();
});
test('vira a temporada à meia-noite de Santos sem reciclar saídas', () => {
  const before = cruiseAtlas(companies, new Date('2027-01-01T02:59Z'));
  const after = cruiseAtlas(companies, new Date('2027-01-01T03:00Z'));
  expect(before.season).toBe('2026/2027');
  expect(before.routes).toHaveLength(21);
  expect(after.season).toBe('2027/2028');
  expect(after.routes).toHaveLength(0);
});
test('não inclui Santos como mera escala nem saídas sem frota', () => {
  const co = companies[0];
  expect(atlas([{...co,routes:[{...co.routes[0],ports:['Búzios','Santos']}]}]).routes).toHaveLength(0);
  expect(atlas([{...co,ships:[]}]).routes).toHaveLength(0);
  expect(atlas([]).ships).toHaveLength(0);
});
test('duplicar os registros não altera o catálogo nem perde a última rota', () => {
  const doubled = companies.map(co => ({...co,routes:co.routes.concat(co.routes)}));
  expect(atlas(doubled).routes.map(r=>r.ports)).toEqual(atlas().routes.map(r=>r.ports));
});
test('preserva as 160 fotos locais e as fichas', () => {
  expect(atlas().ships).toHaveLength(5);
  for (const name of atlas().ships) {
    expect(frota[name].fotos.map(f=>f.i)).toEqual(Array.from({length:20},(_,i)=>i));
    expect(frota[name].destaques.length).toBeGreaterThanOrEqual(3);
  }
  expect(Object.keys(photos.destinations)).toHaveLength(10);
  for (const [group,count] of [[photos.ships,20],[photos.destinations,6]]) {
    for (const list of Object.values(group)) {
      expect(list).toHaveLength(count);
      for (const path of list) expect(existsSync(resolve('roteiros',path)),path).toBe(true);
    }
  }
});
