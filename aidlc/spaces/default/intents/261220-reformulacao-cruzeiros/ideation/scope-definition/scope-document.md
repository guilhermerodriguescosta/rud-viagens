# Escopo da reformulação de Cruzeiros

## Objetivo

Facilitar a escolha do cruzeiro e aumentar os pedidos de orçamento. Dar o mesmo peso a quem precisa de orientação para a primeira viagem e a quem já viajou e quer comparar alternativas. A renovação visual deve tornar mais fácil navegar entre navios, roteiros e experiências a bordo. [Declaração de intenção](../intent-capture/intent-statement.md)

## Dentro do escopo

1. Reunir o acervo atual e buscar novas imagens e informações nos canais oficiais da MSC Cruzeiros e da Costa Cruzeiros. Sinalizar lacunas sem inventar ofertas. [Q3]
2. Criar uma única página de avaliação separada, com cinco propostas visualmente distintas. Em cada uma, permitir navegar da orientação inicial à comparação por cards e ao pedido de orçamento pelo WhatsApp atual. A apresentação pode variar, mas os cards devem oferecer informações equivalentes sobre navios, roteiros e vida a bordo. [Q1] [Q2]
3. Manter a página oficial intacta enquanto o solicitante avalia as cinco alternativas. Somente após sua escolha, aplicar uma proposta à página oficial e verificar o percurso até o WhatsApp. Não há prazo fixo. [Validação visual] [Q4]

## Fora do escopo

Reservas e pagamentos online, alterações em outras páginas oficiais, filtros, comparador interativo e implementação das quatro propostas descartadas. Os controles de visitas ficam para uma intent futura. Esta reformulação não instala rastreamento. [Q2] [Q4] [Q5] [Declaração de intenção](../intent-capture/intent-statement.md)

## R-01 — Critério de contagem

Contar uma vez cada solicitação explícita de orçamento de cruzeiro recebida pela Rud. Abrir o WhatsApp, pedir orientação genérica e continuar uma negociação existente não geram novos pedidos. Usar apenas registros existentes. Atribuir um pedido à página somente se a origem estiver documentada. Sem essa evidência, o total serve apenas de contexto comercial. [Q5]

Com a baixa atividade atual, os períodos de comparação ficam em aberto. Não há meta numérica ou exigência de comprovar crescimento para aceitar a entrega. [Q5]

## R-02 — Temporada de Cruzeiros

Em todas as cinco propostas e na versão escolhida, usar a temporada formada pelo ano corrente e pelo ano seguinte. Em 2026, exibir 2026/2027. Em 2027, exibir 2027/2028. A referência muda a cada virada de ano. Aplicar a mesma temporada à MSC e à Costa. Se faltar confirmação para o período, sinalizar a lacuna sem apresentar dados de outra temporada como atuais.

## Fluxo de valor

**Avaliação** — Acervo e fontes oficiais → cinco alternativas navegáveis numa página separada → avaliação das cinco pelo solicitante → escolha de uma → aplicação e verificação na página oficial.

**Visitante** — Receber orientação ou ir direto às opções → comparar informações equivalentes → escolher o que consultar → abrir o WhatsApp → enviar a solicitação → Rud receber o pedido.

As referências Q1 a Q5 e Validação visual correspondem às [decisões de escopo](scope-definition-questions.md).
