# Validação dos destinos
Site estático com sintaxe validada por node --check roteiros/destinos.js. Playwright em Chromium local, 113 testes aprovados, 0 falhas, 0 ignorados em 41,8 s. Sem meta percentual de linhas. Os 18 casos específicos estão incluídos no total. Sem publicação nesta etapa.

## Target Verification Matrix

| Alvo | Resultado | Evidência em build-and-test |
|---|---|---|
| FR1, FR2, FR6 | Met | Referências, cinco prévias exercitadas e escolha 1 registrada em code-summary.md |
| FR3–FR5, FR7 | Met | 18 casos de destinos e testes do catálogo, nove páginas |
| NFR1 | Unverified | Teclado e larguras verificados. Contraste 4,5:1 parcial, R-02 aceito |
| NFR2 | Met | Maior mediana local 72 ms abaixo de 2500 ms |
| NFR3, NFR4 | Met | Contato interceptado e falhas simuladas em destinos.spec.mjs |
| NFR5 | Unverified | Links validados, comparação visual do catálogo limitada aos primeiros 360 px de altura, R-01 aceito |
| NFR6 | Met | Caso LCP e recursos locais, sem erros nas cargas normais |

## Histórico
Primeira execução específica com 18 aprovações. Na regressão inicial, 91 passaram e 4 falharam em tests/u3-passagens-experiencia/catalogo-roteiro.spec.mjs nas linhas 20, 30, 36 e 56. Dois links correspondiam ao seletor e as condições passaram para seções expansíveis. Os testes agora distinguem cabeçalho e rodapé e validam as condições atuais. Duas execuções gerais verdes, a última com destinos de links verificados diretamente.
