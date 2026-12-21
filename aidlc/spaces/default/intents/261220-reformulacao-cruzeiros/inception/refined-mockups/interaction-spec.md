# Interação e comportamento responsivo

## Seletor da prévia — FR1
- Estados: primeira proposta por padrão ou número no endereço. Setas circulares trocam entre 01 e 05 e voltam ao topo.
- Entradas: índice, título e jornada. O endereço #proposta-3 abre a terceira diretamente.
- Responsividade: barra fixa no fluxo no topo. Até 730 px, ocultar a legenda e manter o seletor e ambas as setas.
- Acessibilidade: controle nativo com nome e botões nomeados, sem troca automática.
- Exemplo: escolha 02 e use a próxima seta para comparar com 03.

## Orientação, painéis e cards — FR2 a FR4
- Entradas: temporada local de Santos na abertura, companhia, navio, portos ordenados, noites, foto e experiência. Usar apenas registros da temporada com embarque em Santos. Sem filtro manual.
- Estados: guia inicialmente fechado, acessível pelo cabeçalho ou título. Painéis levam às companhias. Cada resumo de bordo expande na própria página e carrega a foto sob demanda. Manter o texto durante a carga ou falha. Se faltar uma frota, indicar a lacuna para ela. Na virada de ano, mostrar a nova temporada sem transportar os registros antigos.
- Responsividade: colunas passam de três a duas em 950 px e uma até 730 px. Nas listas, foto acima do texto no celular. Os dois painéis empilham no celular.
- Acessibilidade: títulos hierárquicos, resumos nativos e nomes dos navios em texto.
- Exemplo: na 02, Búzios mostra dois navios. Abrir os dois resumos para comparar a bordo. Na 01, ler as duas rotas no card do Virtuosa. Manter esses casos na versão escolhida.

## WhatsApp — FR5, NFR3 e NFR4
- Entradas: contato oficial via RUD_CONTATO.compor, mensagem geral ou apenas companhia.
- Estados: link em nova aba, sem envio automático. Se o destino for inválido, exibir contato indisponível. Retornar à aba conserva os detalhes abertos.
- Responsividade e acesso: texto visível e foco por teclado nas três larguras. Exemplo: no Diadema, pedir orçamento da Costa sem preencher roteiro. Não registrar clique como pedido.
- FR6: após a escolha, remover a barra de avaliação da versão oficial e preservar retornos, entradas e âncoras das duas companhias. Verificar fidelidade antes de decidir a publicação.
