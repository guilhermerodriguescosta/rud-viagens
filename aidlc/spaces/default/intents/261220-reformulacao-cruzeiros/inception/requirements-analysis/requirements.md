# Cruzeiros da Rud Viagens — requisitos

## Intent Analysis — objetivo
Facilitar a escolha e estimular pedidos de orçamento. O visitante iniciante deve conseguir entender o que comparar. O experiente deve conseguir ir direto aos roteiros. Ambos têm a mesma prioridade. Fontes usadas para delimitar o trabalho incluem a [intenção](../../ideation/intent-capture/intent-statement.md), o [escopo](../../ideation/scope-definition/scope-document.md) e as [respostas confirmadas](requirements-analysis-questions.md).

## Functional Requirements — critérios de aceite

### FR1 — Avaliação das propostas
Em uma única página separada, permitir abrir, navegar e alternar entre cinco propostas distintas em composição, hierarquia e navegação. Variar apenas cores não atende. Em cada opção, testar os dois percursos até o WhatsApp com a mesma base de conteúdo. A página oficial deve permanecer como estava no início da avaliação.

### FR2 — Temporada e embarque
Para MSC e Costa, mostrar somente ofertas confirmadas com embarque em Santos. Uma escala em Santos não basta. Outros portos podem constar no percurso. Usar a temporada ano corrente/ano seguinte em todas as propostas e na versão escolhida. Ao abrir em 31/12/2026, esperar 2026/2027 e em 01/01/2027, 2027/2028. Conferir títulos e cards. Nunca reaproveitar uma saída anterior apenas alterando o ano.

### FR3 — Orientação e comparação
Oferecer orientação sobre duração, escalas e vida a bordo, além de acesso direto às companhias. Cada card deve permitir consultar companhia, navio, temporada, embarque, noites, sequência de portos e experiências a bordo em campos equivalentes. Quando dois navios fizerem o mesmo percurso, preservar ambos os vínculos nos dados originais de catalog.js. Testar também dois percursos do mesmo navio.

Nas cinco propostas e na versão escolhida, verificar pela interface, sem consultar o catálogo, que o visitante consegue identificar os dois navios de um percurso compartilhado e consultar ambos os percursos quando um navio atende a dois roteiros. Se a temporada não tiver esses casos, usar dados de teste isolados, sem publicá-los como ofertas.

### FR4 — Fontes e lacunas
Conferir informações nos canais oficiais da MSC e da Costa. Usar o acervo e pesquisar fotos na internet. Registrar origem e associação de cada imagem nova para análise posterior do solicitante. Não inferir serviços a partir de fotos. Sinalizar campos sem confirmação. Se faltar roteiro confirmado para uma ou ambas as companhias, indicar a ausência de dados da temporada, manter a orientação e permitir consulta geral sem inventar disponibilidade.

### FR5 — Contato
Preservar o destino atual do WhatsApp. Em cada acesso por roteiro ou companhia, preencher apenas o nome da companhia como dado personalizado. Testar MSC e Costa sem incluir navio, roteiro ou temporada. Oferecer também contato geral sem companhia. Verificar o destino e a mensagem sem enviar nada.

### FR6 — Escolha e aplicação
Registrar a escolha de uma única proposta pelo solicitante após avaliar as cinco. Só então aplicar a escolhida à página oficial. Comparar a página resultante com a escolhida, repetir os dois percursos e verificar entradas pela página inicial e por Destinos, âncoras #msc e #costa e retornos. Preservar as demais páginas. Publicação depende de decisão separada.

## Non-functional Requirements — qualidade

### NFR1 — Uso em telas e teclado
Verificar em larguras de 360 e 1440 pixels que textos, cards e ações não se sobrepõem nem exigem rolagem horizontal da página. Percorrer as propostas por teclado, com foco visível, nomes acessíveis, textos alternativos e retorno do foco ao fechar diálogos.

### NFR2 — Desempenho e crescimento
Evitar carregar de uma vez as galerias das cinco propostas. Conferir pela rede que imagens exclusivas de galerias ocultas não são todas solicitadas na abertura. Duplicar o volume de exemplos em teste e verificar que a última opção permanece acessível e os vínculos entre navios e roteiros permanecem íntegros.

### NFR3 — Confiabilidade e segurança
Simular foto indisponível e verificar que o texto e o contato continuam acessíveis. Tratar conteúdo externo como dados, sem executar marcação inserida em nomes ou descrições. Conferir que os links de orçamento usam o destino HTTPS autorizado pelo site.

### NFR4 — Verificação comercial
Usar somente registros existentes. Contar uma vez cada pedido explícito recebido, excluindo cliques, dúvidas genéricas e continuidade da negociação. Atribuir à página somente com origem documentada. Sem origem, manter apenas no total comercial. Não instalar rastreamento nem exigir meta ou janela comparativa para aceite.

## Constraints — limites
Manter a integração atual com WhatsApp e a navegação do site estático. Consultar a [visão de negócio](../../../../codekb/rud-viagens/business-overview.md), a [arquitetura](../../../../codekb/rud-viagens/architecture.md) e a [estrutura](../../../../codekb/rud-viagens/code-structure.md). Sem prazo ou teto de orçamento definido. Compras dependem de autorização.

## Assumptions — premissas de teste
Usar a data de Santos (America/Sao_Paulo) por ser o único porto de embarque. As duas larguras são referências de teste para celular e computador. A troca anual do período não comprova disponibilidade de ofertas.

## Out of Scope — exclusões
Reservas, pagamentos, filtros, comparador interativo, controle de visitas, alterações em outras páginas e implantação das quatro alternativas descartadas.

## Open Questions — pendências posteriores
Na avaliação, o solicitante escolherá a versão e analisará os direitos das imagens pesquisadas. Registrar as imagens ainda pendentes antes de decidir sobre publicação.
