# Implementação da U2 — Cruzeiros

## Resumo

A home apresenta Cruzeiros depois de Milhas e oferece acesso à página existente. A página explica o atendimento nacional e internacional e conserva as âncoras MSC e Costa, os retornos ao catálogo e à home e os créditos. A galeria permite avançar por toque ou teclado e devolve o foco ao fechar. Na falta de dados ou mídia, a navegação continua disponível.

O contato reutiliza o compositor da U1. O CTA do cartão é resolvido antes da inserção. A mensagem identifica a oferta ou companhia e os estados geral e indisponível são exibidos na home e na página. A navegação sai do site após clique explícito.

## Arquivos

| Caminho | Mudança |
| --- | --- |
| `index.html`, `styles.css` | Item de menu, destaque, metadados e ajustes responsivos. |
| `script.js` | Preserva o cabeçalho de cruzeiros e inicializa o contato compartilhado. |
| `roteiros/cruzeiros.html`, `roteiros/cruzeiros.css`, `roteiros/cruzeiros.js` | Página, retornos e âncoras, contingência por companhia, galerias e CTAs. |
| `tests/u2-cruzeiros/` | Quatro arquivos, com 18 casos de componentes e dois percursos integrados. |
| `tests/u1-home-consultoria/home-menu.spec.mjs` | A expectativa da ordem do menu passou a incluir Cruzeiros. |

## Verificação

| Verificação | Resultado |
| --- | --- |
| Suíte da U1 antes das mudanças | 20 de 20 passaram. |
| Suíte da U2 | 20 de 20 passaram. |
| Regressão da U1 depois das mudanças | 20 de 20 passaram. |
| Prévia Chromium | Seis capturas analisadas a 1440 e 390 pixels, incluindo home, página e galeria. |
| Recursos locais e contingência de atendimento | Zero falhas no percurso nominal, incluindo foto de galeria e créditos. Uma única tentativa por clique após erro externo simulado de HTTP 503. |
| Sintaxe de JavaScript e integridade do diff | Verificadas sem ocorrências. |

A suíte prevista foi executada integralmente. A verificação móvel integrada da home é parte da U4. A U2 foi validada em prévia local.

## Desvios

Nenhum desvio do plano aprovado.

## Sources

- [Plano aprovado](code-generation-plan.md), [comando de teste da unidade](unit-test-instructions.md), [rastreabilidade](traceability.json) e [manifesto de arquivos](source-manifest.json).
