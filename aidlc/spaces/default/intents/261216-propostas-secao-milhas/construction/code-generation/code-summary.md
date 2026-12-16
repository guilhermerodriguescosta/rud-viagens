# Resumo da implementação

## Files Changed

- `proposta/proposta.html` apresenta as cinco composições.
- `proposta/proposta.css` define a identidade de cada composição e o comportamento responsivo.
- `proposta/proposta.js` controla as abas e o retorno das chamadas demonstrativas.
- `tests/proposta-milhas/proposta.spec.mjs` verifica a página. O servidor de testes permite os três arquivos da rota.

## Implementation Decisions

As propostas foram reunidas em uma rota estática com recursos próprios. As chamadas são demonstrativas. A prévia local abriu em `http://127.0.0.1:4173/proposta/proposta.html`. Na entrega, registrar página, testes e intent no Git. A publicação aguarda a avaliação da prévia.

## Test Coverage

Os cinco testes específicos passaram no Chromium. A suíte anterior à alteração passou em 90 de 90 testes. A reexecução integrada pertence a Build and Test.

## Deviations

A lista de rotas do servidor de prévia passou a aceitar os três arquivos de proposta, conforme necessário para abrir e testar a rota.
