# Instruções de teste

## Setup

Usar o Playwright configurado no repositório e seu servidor estático local.

## Run

```bash
npx --no-install playwright test tests/proposta-milhas/proposta.spec.mjs
```

## Expected coverage targets

Rota direta, cinco propostas sem a foto, troca via mouse, troca via teclado e apresentação móvel sem rolagem horizontal. Verificar as chamadas demonstrativas.

## Test data and mocks

Usar o conteúdo estático da página, sem serviços externos.
