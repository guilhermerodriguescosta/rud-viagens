import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { expect, test } from '@playwright/test';

const source = readFileSync(new URL('../../contato-whatsapp.js', import.meta.url), 'utf8');
const consulta = {
  assunto: 'consultoria',
  mensagem: 'Quero saber mais sobre a consultoria de milhas.',
  rotulo: 'Quero contratar minha consultoria'
};

function carregarCompositor(script = source) {
  const window = {};
  runInNewContext(script, { window, URLSearchParams });
  return window.RUD_CONTATO.compor;
}

test('usa o endereço HTTPS e o destinatário oficial para a oferta', () => {
  const contato = carregarCompositor()(consulta);
  const url = new URL(contato.href);
  expect(contato.estado).toBe('oferta');
  expect(contato.rotulo).toBe(consulta.rotulo);
  expect(url.origin).toBe('https://wa.me');
  expect(url.pathname).toBe('/5519999287766');
  expect(url.searchParams.get('text')).toBe(consulta.mensagem);
});

test('codifica acentos e separadores exatamente uma vez', () => {
  const mensagem = 'Olá! Milhas & pontos + 5%?';
  const { href } = carregarCompositor()({ ...consulta, mensagem });
  expect(new URL(href).searchParams.get('text')).toBe(mensagem);
});

test('usa a mensagem e o rótulo editoriais ao solicitar contato geral', () => {
  const contato = carregarCompositor()({ ...consulta, assunto: 'geral' });
  expect(contato.estado).toBe('geral');
  expect(contato.rotulo).toBe('Falar com a Rud Viagens');
  expect(new URL(contato.href).searchParams.get('text')).toBe('Olá! Quero falar com a Rud Viagens.');
});

test('apresenta atendimento geral quando a oferta não tem mensagem', () => {
  const contato = carregarCompositor()({ ...consulta, mensagem: '  ' });
  expect(contato.estado).toBe('geral');
  expect(contato.rotulo).toBe('Falar com a Rud Viagens');
  expect(new URL(contato.href).searchParams.get('text')).toBe('Olá! Quero falar com a Rud Viagens.');
});

test('deixa o atendimento indisponível com um número inválido', () => {
  const script = source.replace(/const numeroOficial = '[^']+';/, "const numeroOficial = 'inválido';");
  expect(carregarCompositor(script)(consulta)).toEqual({
    estado: 'indisponivel', href: null, rotulo: 'Atendimento indisponível'
  });
});

test('deixa o atendimento indisponível quando falta mensagem geral', () => {
  const script = source.replace(/const mensagemGeral = '[^']+';/, "const mensagemGeral = '';");
  expect(carregarCompositor(script)({ assunto: 'geral' })).toEqual({
    estado: 'indisponivel', href: null, rotulo: 'Atendimento indisponível'
  });
});
