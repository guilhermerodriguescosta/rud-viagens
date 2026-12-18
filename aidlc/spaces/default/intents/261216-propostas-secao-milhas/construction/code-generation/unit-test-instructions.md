# Instruções de teste

## Setup

Usar o Playwright configurado no repositório e seu servidor estático local.

## Run

```bash
npx --no-install playwright test tests/proposta-milhas/proposta.spec.mjs
```

## Expected coverage targets

Comparar a estrutura completa com a home, conferir a versão atual e as sete novas mensagens, validar links da consultoria e do treinamento e testar abas fixas por mouse, teclado e toque. Conferir posição de rolagem e largura em celular.

## Test data and mocks

Usar o conteúdo estático da página, sem serviços externos.
