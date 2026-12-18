# Resumo da implementação

## Files Changed

- proposta/proposta.html reúne a home atual e sete alternativas para a seção de milhas.
- proposta/proposta.css apresenta as composições e a barra fixa responsiva.
- proposta/proposta.js controla seleção, teclado e posição de leitura.
- tests/proposta-milhas/proposta.spec.mjs verifica a experiência de comparação.

## Implementation Decisions

A rota /proposta/proposta.html abre na referência atual. As sete alternativas incluem duas com Milhas em destaque tipográfico. A cópia estática compartilha recursos, scripts e links funcionais da home. Mudanças futuras da estrutura da home precisam ser refletidas na cópia.

## Test Coverage

Cinco testes específicos passaram em Chromium, incluindo toque a 360 px, teclado, rolagem, estrutura, títulos e chamadas. Não houve envio de mensagens.

## Deviations

A entrevista e o pedido adicional ampliaram FR1 e FR2 para sete alternativas mais a referência atual. A prévia reutiliza os scripts da home para atender ao pedido de navegação funcional, substituindo o isolamento de scripts previsto em NFR2. A publicação depende da avaliação local.
