# Implementação da U3 — Passagens e Experiência

## Resumo

A home apresenta Passagens aéreas e Experiência Litoral Norte depois de Cruzeiros, com novos links no menu e com a âncora legada de aventuras. A cotação cobre passagens nacionais e internacionais. O anúncio de São Sebastião mostra atividades, uma foto do acervo e “Em breve”.

A oferta em operação aparece com o nome “Roteiro sob medida — São Sebastião” no catálogo e no detalhe. A URL pública, o retorno ao catálogo e a galeria foram preservados. As ações de cotação e de proposta reutilizam os assuntos já registrados no compositor compartilhado. O resultado específico ou geral vira link. Na falta de uma resposta com destino, a ação aparece como texto de indisponibilidade.

## Arquivos

| Caminho | Mudança |
| --- | --- |
| `index.html` e `styles.css` | Seções, itens de menu, apresentação responsiva e estados visuais do atendimento. |
| `catalog.js` e `destinos.html` | Dados do roteiro ativo e carregamento da versão atualizada do catálogo. |
| `roteiros/sao-sebastiao.html` | Identidade, metadados, retorno estático, texto e ações da proposta. |
| `script.js` | Resolução dos novos CTAs em âncora ou texto, com tratamento de falha do compositor. |
| `tests/u3-passagens-experiencia/` | Quatro arquivos Playwright com 24 casos. |
| Testes existentes de menu da U1 e da U2 | Ajuste das duas asserções de lista para verificar a presença e a ordem relativa dos quatro itens anteriores. Os itens novos têm verificação própria na U3. |

## Verificação

| Verificação | Resultado |
| --- | --- |
| Linha de base U1/U2 antes da implementação | 40 de 40 passaram com um worker. A tentativa paralela inicial teve uma falha intermitente na âncora Costa, que passou na repetição. |
| Suíte da U3 | 24 de 24 passaram no Chromium com o comando das instruções. Rotas e âncoras com e sem JavaScript, teclado, toque, estados de contato, galeria e contingência de imagem cobertos. |
| Regressão U1 após a implementação | 20 de 20 passaram com um worker. |
| Regressão U2 após a implementação | 20 de 20 passaram com um worker. |
| Prévia em Chromium | Composição visual conferida em 360 e 1280 CSS px. A suíte verificou ausência de rolagem horizontal também em 768 CSS px. |
| Primeira tela e recursos | Home em 360 × 800 CSS px com cache desabilitado e sem imagem nova da U3 visível antes da rolagem. Percurso nominal até o detalhe sem falhas de recursos locais. Com uma capa bloqueada, o catálogo preservou texto e link. |
| WhatsApp | Destino e mensagem decodificada conferidos via interceptação no navegador, sem envio de mensagem. |
| Sintaxe, diff e rastreabilidade | `node --check`, `git diff --check` e verificação das referências da rastreabilidade passaram. |

Todos os testes previstos foram executados. A validação integrada da ordem completa da home e a comparação conjunta de todas as ofertas permanecem com a U4.

## Desvios

Os testes de regressão da U1 e da U2 enumeravam todos os itens do menu anterior. As duas asserções foram ajustadas para acompanhar o novo menu sem perder a verificação de presença e ordem relativa. A configuração e as dependências do Playwright foram reaproveitadas. Os dois assuntos já constavam em `contato-whatsapp.js` e foram exercitados com o compositor existente.

## Sources

- [Plano aprovado](code-generation-plan.md), [instruções de teste](unit-test-instructions.md), [rastreabilidade](traceability.json) e [manifesto de arquivos](source-manifest.json).
