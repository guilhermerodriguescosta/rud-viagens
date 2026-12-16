# Instruções de build

## Ambiente e dependências

Execute da raiz de `master` com Node.js e npm disponíveis. O site serve HTML, CSS e JavaScript diretamente. O lockfile fixa as dependências da suíte. Instale com `npm ci`. Para executar as jornadas, use o Chromium compatível com a versão instalada do Playwright. A execução integrada usou `PLAYWRIGHT_BROWSERS_PATH=/Users/guilhermerc/Documents/repositorios-pessoais/rud-viagens/node_modules/playwright-core/.local-browsers`.

## Verificação

```sh
node --check script.js
node --check catalog.js
node --check contato-whatsapp.js
node --check roteiros/cruzeiros.js
git diff --check 7976cb7 HEAD
```

Abra [as instruções de integração](integration-test-instructions.md) para testar o site servido localmente. Se a instalação falhar, confira o npm e o lockfile. Se o Chromium estiver ausente, confira o diretório de binários indicado no ambiente. Se a porta 4173 estiver ocupada pela prévia, preserve a sessão aberta e programe a repetição da suíte para quando a porta estiver livre.
