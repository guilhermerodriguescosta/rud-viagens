# Desenho funcional — U2 Cruzeiros

A U2 inclui o destaque de cruzeiros na home e atualiza a página pública existente. O visitante pode entender o atendimento, comparar opções por companhia e iniciar uma conversa de cruzeiros. A unidade funciona sobre a U1 e os dados atuais do site.

## Histórias e limites

| História | Resultado desta unidade |
| --- | --- |
| US1.1 | Cruzeiros aparece na home logo depois de Milhas, com a identidade e o acervo aprovados. A ordem comercial completa é verificada na U4. |
| US1.2 | O item Cruzeiros abre a seção correta. A página tem títulos, descrições, rotas, âncoras e retornos verificáveis em celular, tablet e desktop. |
| US2.3 | O visitante entende a orientação sobre navios, cabines, percursos, tarifas e contratação e pode pedir atendimento específico. |
| US3.2 | Os botões de cruzeiros usam o destinatário oficial do contrato C6. Os contatos das demais ofertas ficam com as unidades responsáveis pelos seus fluxos. |

## Fluxo 1 — Descobrir cruzeiros na home

1. Inserir o item Cruzeiros no menu da U1 após Milhas aéreas e antes de Contato, respeitando a ordem compartilhada quando outros itens forem adicionados. O item leva à seção real `index.html#cruzeiros`.
2. A seção apresenta cruzeiros nacionais e internacionais e explica como a agência orienta a escolha de navio, cabine, roteiro e contratação conforme destino, período, perfil e orçamento.
3. A página existente `roteiros/cruzeiros.html` está disponível por um link navegável. O CTA “Quero encontrar meu próximo cruzeiro” abre o contato oficial com mensagem que identifica cruzeiros.
4. Quando o texto mencionar a possibilidade de pagar o mesmo preço, explicitar junto da afirmação que isso depende de tarifa, disponibilidade e condições equivalentes. Evitar promessas de preço mínimo ou de equivalência permanente.

## Fluxo 2 — Explorar a página de cruzeiros

1. Na página, a introdução explica o serviço. Os dados atuais de MSC e Costa continuam exemplos de opções da temporada, sem substituir a apresentação geral do atendimento nacional e internacional.
2. Preservar a rota da página, as âncoras públicas `#msc` e `#costa`, o acesso às galerias e créditos, e o retorno existente ao catálogo. Disponibilizar também o retorno direto para `../index.html#cruzeiros`.
3. Cada seção de companhia mostra os dados disponíveis de navios, roteiros e destinos. O visitante aciona as galerias por toque ou teclado. Fechar a galeria devolve o foco ao controle que a abriu.
4. Usar as imagens pertinentes do acervo e os créditos existentes. Fotos indisponíveis não bloqueiam texto, rota ou atendimento. Dados ausentes de uma companhia resultam em uma mensagem de indisponibilidade na sua seção, mantendo a âncora e as demais companhias utilizáveis. Se todo o catálogo de companhias estiver indisponível, a página mantém a introdução, os retornos, as seções de fallback e o contato disponível.

## Fluxo 3 — Solicitar orientação pelo WhatsApp

Os botões da home e da página usam a função compartilhada da U1. Carregar os dados e a função antes da renderização das companhias. A função recebe assunto `cruzeiros`, mensagem da oferta ou companhia e rótulo. O cartão recebe o resultado completo antes de ser inserido ou renderizado de novo.

| Estado | Resultado visível |
| --- | --- |
| Mensagem de cruzeiros ou da companhia disponível e destinatário válido | Âncora com endereço oficial e mensagem própria. CTA geral da oferta mantém o rótulo “Quero encontrar meu próximo cruzeiro”. |
| Mensagem específica ausente, contato geral válido | Âncora “Falar com a Rud Viagens” com a mensagem geral. |
| Função indisponível ou nenhum endereço válido | Texto “Atendimento indisponível”, sem acionamento. A página, os dados e os links internos continuam utilizáveis. |

O contato acontece por clique. A mensagem identifica a origem e o visitante decide se envia. A conversa pode levantar destino, datas, quantidade de passageiros, preferência de companhia e orçamento. A página não coleta esses dados nem reserva passagens ou cabines.

## Verificações de aceite

- Na prévia da U2 sobre U1, ir da home à seção e à página interna. Conferir retorno, os links públicos, acesso direto a `#msc` e `#costa`, título e descrição próprios.
- Conferir no texto as orientações sobre navio, cabine, roteiro e contratação e as condições explícitas sempre que houver afirmação sobre pagar o mesmo preço.
- Em celular, tablet e desktop, verificar que o conteúdo cabe sem rolagem horizontal, o escudo conserva a proporção original, o menu anuncia seu estado e o foco do teclado permanece visível. Conferir créditos e funcionamento das galerias.
- Interceptar os cliques dos botões de cruzeiros, MSC e Costa para conferir número oficial, mensagem decodificada e rótulo. Simular ausência de mensagem, número inválido e bloqueio do script compartilhado. Em todos os estados, confirmar que o cartão é inserido com a ação já resolvida.
- Simular catálogo ausente ou uma companhia incompleta e verificar que as seções utilizáveis, as âncoras, os retornos e o contato geral da página continuam disponíveis quando sua configuração for válida.

## Sources

- [Plano das unidades](../../../inception/units-generation/unit-of-work.md) e [mapa de histórias](../../../inception/units-generation/unit-of-work-story-map.md).
- [Histórias](../../../inception/user-stories/stories.md), [requisitos](../../../inception/requirements-analysis/requirements.md) e [componentes](../../../inception/domain-design/components.md).
- [Contratos C1, C3, C4 e C6](../../../inception/contract-design/contract-summary.md) e [mapa visual de navegação](../../../inception/refined-mockups/mockups.md).
