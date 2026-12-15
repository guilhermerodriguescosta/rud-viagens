# Desenho funcional da U3 — Passagens e São Sebastião

## Escopo e referências

- [unit-of-work.md](../../../inception/units-generation/unit-of-work.md) delimita as entregas de interface da U3.
- [requirements.md](../../../inception/requirements-analysis/requirements.md) define os requisitos funcionais e de qualidade aplicáveis.
- [components.md](../../../inception/domain-design/components.md) atribui à home a apresentação das ofertas, ao catálogo os dados dos roteiros e ao contato compartilhado a composição das mensagens.

A U3 entrega as seções de passagens e da experiência futura na home e atualiza a oferta sob medida no catálogo e no roteiro já publicado. As histórias US1.1, US1.2, US2.4 e US3.2 estão em [stories.md](../../../inception/user-stories/stories.md). FR1, FR2, FR6, FR7 e FR9 orientam a apresentação e o atendimento. C2, C3, C5 e C6 fixam a ordem, os destinos, o registro do catálogo e o contrato de contato no [resumo de contratos](../../../inception/contract-design/contract-summary.md).

## Fluxos e estados

### Navegar para as ofertas

1. Na home, a pessoa encontra Passagens aéreas imediatamente antes de Experiência Litoral Norte, após a posição de Cruzeiros e antes da seção de aventuras. A ordem relativa vale também em uma prévia sem as seções das outras unidades.
2. No menu, “Passagens aéreas” e “Experiências” ocupam as posições relativas 4 e 5 da ordem compartilhada. Cada item entra junto com sua seção navegável. Os destinos são `index.html#passagens` e `index.html#experiencia-litoral-norte`. A âncora legada `#experiencias` continua apontando para a área de aventuras.
3. No menu compacto, a pessoa abre o controle com toque ou teclado, encontra os dois links em ordem e segue a âncora escolhida. O controle compartilhado informa o estado e fecha após a seleção. Os destinos também funcionam em acesso direto e com JavaScript desabilitado. Os links de atendimento têm os estados definidos abaixo.

### Solicitar cotação de passagem

1. A seção apresenta passagens nacionais e internacionais e explica que a pesquisa considera destino, período e necessidade. O conteúdo permanece legível sem a integração de contato.
2. A página solicita ao compositor C6 o assunto `passagens`, o rótulo “Solicitar cotação de passagem” e uma mensagem editorial, por exemplo “Olá! Gostaria de solicitar uma cotação de passagem aérea.” A pessoa informa os detalhes na conversa. A seção dispensa formulário, pesquisa automática de voos e emissão.
3. A ação permanece inativa até a resolução do compositor. Em `oferta`, mostra o rótulo específico e o endereço do canal oficial com a mensagem de passagem. Em `geral`, mostra “Falar com a Rud Viagens” com o endereço geral devolvido. Em `indisponivel` ou se o compositor falhar ao carregar, apresenta “Atendimento indisponível” como texto sem link. A falha de abertura no dispositivo é tratada pelo navegador, com nova tentativa somente por iniciativa da pessoa.
4. Ao ativar um endereço disponível, a pessoa abre a conversa e decide se envia a mensagem. O site não registra solicitação ou confirmação de envio.

### Conhecer a experiência futura

1. A seção apresenta “Experiência Litoral Norte — São Sebastião”, surf, trilhas, cachoeiras e gastronomia. O estado editorial “Em breve” fica em texto visível junto à apresentação.
2. Durante esse estado, a seção é informativa e fica sem botão comercial, contato específico, redirecionamento para o roteiro ativo, promessa de disponibilidade ou data de lançamento. A U3 prevê somente esse estado.

### Consultar o roteiro sob medida

1. Em `destinos.html`, a pessoa encontra o cartão “Roteiro sob medida — São Sebastião” com descrição de proposta personalizada. A oferta usa a entrada existente `sao-sebastiao` da fonte do catálogo, com os campos obrigatórios de C5 e o mesmo endereço `roteiros/sao-sebastiao.html`.
2. Pelo cartão ou pelo endereço direto, a pessoa chega ao mesmo roteiro, com nome coerente no título da página, no título visível e na descrição para busca. O detalhe explica que datas, duração e serviços dependem da proposta e da disponibilidade. A galeria e o retorno ao catálogo continuam acessíveis.
3. Os botões de proposta no detalhe usam o assunto `roteiro_sao_sebastiao` e uma mensagem que cita “roteiro sob medida em São Sebastião”. Aplicam-se os mesmos estados de contato e de acionamento da cotação. O contato geral de navegação, onde existir, mantém sua finalidade geral.

## Critérios de verificação em prévia

| Critérios | Evidência esperada |
| --- | --- |
| AC1.1.1, AC1.2.1 | Conferir posição e unicidade dos itens e seções da U3 na home com os itens disponíveis. A U4 verifica a ordem completa. |
| AC1.1.2 | A abertura de milhas pertence à U1 conforme o mapa de histórias. |
| AC1.1.3, AC1.2.2 | Conferir acervo, texto alternativo e créditos pertinentes. Em celular, tablet e desktop, testar leitura, ausência de rolagem horizontal, menu por toque e teclado, foco visível e estado do menu compacto. |
| AC1.2.3 | Abrir diretamente as duas novas âncoras, a legada e o detalhe. Seguir cartão e retorno. Verificar título e descrição próprios nas páginas alteradas. |
| AC2.4.1, AC2.4.2 | Ler atividades e “Em breve” na home, confirmar ausência de ação comercial nessa seção e comparar com nome e atendimento do roteiro ativo. |
| AC3.2.1, AC3.2.2 | Conferir conteúdo de passagens e interceptar a navegação externa dos botões de oferta da U3. Verificar rótulo, destinatário oficial e mensagem decodificada, sem envio. Exercitar contato geral, indisponível e compositor ausente, conferindo que o conteúdo permanece legível. |
| AC3.2.3 | A U3 verifica os assuntos de passagem e do roteiro sob medida com o mesmo destinatário. A U4 compara o conjunto de ofertas. |
