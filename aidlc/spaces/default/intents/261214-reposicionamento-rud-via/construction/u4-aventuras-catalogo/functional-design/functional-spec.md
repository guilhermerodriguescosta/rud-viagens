# Desenho funcional — U4 Aventuras e Catálogo

A U4 implementa US2.5 e fecha a verificação integrada de US1.1, US1.2 e US3.2. Reutiliza a navegação, os dados editoriais do catálogo e o compositor de atendimento existentes.

## Encontrar uma aventura

1. Na home, a pessoa encontra Milhas aéreas, Cruzeiros, Passagens aéreas, Experiência Litoral Norte e Aventuras, nessa ordem. “Aventuras e destinos” aponta para a âncora pública `#experiencias`. O menu tem a ordem Início, Milhas aéreas, Cruzeiros, Passagens aéreas, Experiências, Aventuras e destinos, Contato.
2. A home consulta as entradas válidas do catálogo e seleciona, por chave da rota, Chapada Diamantina, Lençóis Maranhenses e Jalapão nessa ordem. Cada cartão mostra imagem do acervo, nome, descrição curta e link à rota existente.
3. A pessoa segue um cartão até o roteiro ou “Conhecer mais destinos” até `destinos.html`. O catálogo mostra todas as entradas válidas, incluindo “Roteiro sob medida — São Sebastião”, com destino e atendimento já definidos na U3. A oferta ativa do catálogo continua distinta do anúncio “Em breve” na home.
4. No detalhe, a pessoa pode voltar ao catálogo pelos retornos estabelecidos no mapa. As rotas públicas continuam acessíveis por endereço direto. Conferir em prévia todos os destinos dos sete itens, as âncoras legadas, os links do catálogo e as páginas de detalhe referenciadas.

## Resolver a lista de roteiros

| Estado | Home | Catálogo |
| --- | --- | --- |
| Lista válida completa | Exibe os três destaques na ordem editorial. | Exibe as entradas válidas na ordem da fonte. |
| Um ou mais destaques ausentes | Exibe somente os destaques válidos restantes na mesma ordem relativa. Mantém “Conhecer mais destinos”. | Exibe as entradas válidas restantes. A retirada editorial consiste em remover a entrada da fonte. |
| Nenhuma entrada válida | Mantém o link ao catálogo e a seção legível. | Mostra aviso de indisponibilidade e a alternativa de atendimento geral. |
| Fonte ausente ou ilegível | Mantém a navegação publicada. | Mostra o mesmo aviso de indisponibilidade, com registro da falha em prévia. |

A fonte compartilhada de C5 exige `name`, `category`, `short` e `href` preenchidos e uma rota interna de roteiro com chave única. Uma entrada malformada ou rota externa não gera cartão. Quando duas entradas válidas repetem a chave, manter a primeira na ordem da fonte e sinalizar o erro editorial na verificação da prévia. Confirmar na prévia que cada arquivo referenciado existe. Renderizar texto editorial como texto. Uma falha de imagem preserva nome, descrição e link. Imagens informativas têm texto alternativo e acesso aos créditos pertinentes.

## Solicitar atendimento

1. Um CTA de roteiro de aventura usa o assunto de aventuras do compositor C6, com texto editorial que identifica a oferta. Preservar o assunto específico de São Sebastião da U3. Nos testes integrados, conferir também consultoria, treinamento, cruzeiros e passagens com o mesmo destinatário oficial e mensagem adequada a cada oferta.
2. O catálogo indisponível usa o assunto geral. Exibir o rótulo e o endereço nos estados `oferta` e `geral`. Se o compositor estiver ausente, falhar ou retornar `indisponivel`, manter “Atendimento indisponível” em texto.
3. Só a ação explícita da pessoa abre a URL HTTPS. A pessoa decide se envia a mensagem. A verificação intercepta a navegação e confere rótulo, destinatário e mensagem decodificada.

## Verificação integrada

| Critérios | Evidência esperada |
| --- | --- |
| AC1.1.1 e AC1.1.3 | Ordem final das cinco seções, escudo proporcional, paleta, acervo, textos alternativos e créditos. |
| AC1.2.1 a AC1.2.3 | Sete itens na ordem, destinos e retornos preservados, menu compacto com estado acessível, abertura por toque e teclado, Escape e foco visível. Checar celular, tablet e desktop, sem rolagem horizontal, com título e descrição próprios nas páginas alteradas. |
| AC2.5.1 e AC2.5.2 | Três destaques nominais e seus links, catálogo completo, retirada editorial e catálogo sem entradas, com aviso e contato geral quando disponível. |
| AC2.5.3 | Checagem móvel final na prévia, conforme decisão do plano das unidades. Registrar configuração, falhas de recursos, presença de imagens redundantes antes da rolagem e carregamento sob demanda abaixo da primeira tela. |
| AC3.2.2 e AC3.2.3 | Verificar os CTAs da aventura e o conjunto de ofertas integrado, sem enviar conversas. |

AC1.1.2 é entregue pela U1. AC3.2.1 é entregue pela U3.

## Sources

- [Unidades](../../../inception/units-generation/unit-of-work.md) e [mapa de histórias](../../../inception/units-generation/unit-of-work-story-map.md)
- [Histórias](../../../inception/user-stories/stories.md) e [requisitos](../../../inception/requirements-analysis/requirements.md)
- [Componentes](../../../inception/domain-design/components.md) e [contratos C3, C4, C5 e C6](../../../inception/contract-design/contract-summary.md)
