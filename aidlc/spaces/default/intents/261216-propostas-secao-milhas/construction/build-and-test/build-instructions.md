# Instruções de build

## Dependencies

Em um checkout novo, rodar `npm ci` e provisionar o Chromium do Playwright em `PLAYWRIGHT_BROWSERS_PATH=0`.

## Environment Setup

Node.js e npm. O servidor de prévia usa a porta local 4173. Rodar `node tests/support/serve-static.mjs` para servir a prévia.

## Build Commands

O site publica arquivos estáticos da raiz de `master`, sem compilação ou empacotamento.

## Verification

Rodar `npx --no-install playwright test` na raiz. O Playwright inicia seu próprio servidor na porta 4173. Abrir `/proposta/proposta.html` para conferir a página.

## Troubleshooting

Encerrar o servidor de prévia antes da suíte caso ela informe que a porta 4173 está ocupada.
