# Desenho funcional — U1 Home e Consultoria

A primeira entrega reorganiza a abertura e o destaque de milhas, mantém as rotas do site e valida a jornada da home até a página de consultoria e o WhatsApp. A U1 fornece o menu e a função de atendimento compartilhados com as outras unidades. O site permanece estático e a jornada não depende de cadastro.

## Histórias e limites

| Histórias | Resultado da U1 |
| --- | --- |
| US1.1 e US1.2 | Primeiro destaque de milhas, identidade visual, primeira versão do menu, navegação acessível, títulos e descrições próprios e preservação de rotas e âncoras. A U4 confere o conjunto final. |
| US2.1 | Página de consultoria atualizada com condições, preço e acompanhamento. |
| US2.2 | Rota das Milhas identificado como pré-lançamento, com contato de interesse. |
| US3.1 | WhatsApp identifica o interesse em consultoria e a equipe encaminha o diagnóstico na conversa. |
| US3.2 | U1 fornece o destinatário oficial e as regras de composição. U3 implementa a cotação e U4 verifica todos os assuntos na integração final. |

## Fluxo 1 — Descobrir milhas e abrir a consultoria

1. Em `index.html`, o primeiro destaque comercial explica como gastos cotidianos podem acumular pontos e apresenta Consultoria e Rota das Milhas.
2. O botão “Conhecer a consultoria” leva a `roteiros/consultoria-milhas.html`. A página explica diagnóstico, estratégia individual, encontro de aproximadamente 2h30, orientação após a reunião até a primeira emissão e acesso ao grupo exclusivo.
3. O encontro pode ser online ou presencial, conforme combinado no atendimento. Ajustar a FAQ da home para distinguir o WhatsApp como canal de contato inicial e a modalidade do encontro de consultoria.
4. Exibir R$ 800,00 e a chamada “Quero contratar minha consultoria”. Junto deles, esclarecer que disponibilidade e custos variam e que não há garantia de aprovação de cartão, economia específica ou data de emissão.
5. O botão abre o atendimento oficial com mensagem sobre consultoria. A pessoa pode revisar a mensagem e enviá-la no WhatsApp. Depois do contato, a equipe encaminha o formulário de diagnóstico na conversa.
6. O retorno da página existente aponta a `../index.html#milhas`. O visitante também pode voltar pela marca para a home. Nem o clique nem o retorno criam registros locais.

## Fluxo 2 — Manifestar interesse no Rota das Milhas

1. No destaque de milhas, a chamada descreve o objetivo prático do treinamento e exibe “Em breve”.
2. O botão disponível é de interesse, com mensagem específica para o Rota das Milhas no WhatsApp. A oferta não expõe matrícula nem checkout.
3. O aviso de pré-lançamento e a chamada devem ser identificáveis separadamente no conteúdo, para atualizar ambos quando a oferta for lançada.

## Fluxo 3 — Navegar e encontrar o contato geral

1. U1 publica Início, Milhas aéreas e Contato, com os destinos `#inicio`, `#milhas` e `#contato` na home. O contrato C3 fixa a ordem final e atribui os itens futuros às suas unidades.
2. Preservar as âncoras públicas existentes, incluindo `#experiencias`, `#servicos`, `#sobre`, `#duvidas` e `#diferenciais`. Links públicos de outras ofertas continuam acessíveis durante a integração.
3. O menu compacto começa fechado. O botão abre ou fecha por clique ou teclado, anuncia o estado, fecha ao escolher um destino e fecha com Escape, devolvendo o foco ao botão de menu. A navegação por teclado permanece visível. Testar menu, botões e rolagem em celular, tablet e desktop.
4. Contato abre a seção da home e apresenta o atendimento geral oficial. A home e a consultoria têm títulos e descrições próprios. Preservar a marca, a paleta, as fotos do acervo, o texto alternativo das imagens informativas e o acesso aos créditos. A oferta permanece legível se uma foto não carregar.

## Estados de contato e caminhos de erro

| Estado | Regra | Resposta na página |
| --- | --- | --- |
| Oferta | Número oficial válido e mensagem editorial específica utilizável. | Link HTTPS completo com rótulo da oferta. |
| Geral | Atendimento geral solicitado ou mensagem específica ausente, com contato geral válido. | “Falar com a Rud Viagens” e link com mensagem geral. |
| Indisponível | Destinatário inválido, mensagem geral necessária ausente ou função indisponível. | “Atendimento indisponível” em texto. Sem link acionável. |

A função síncrona de C6 recebe assunto, mensagem e rótulo e devolve estado, endereço e rótulo. Usa o número oficial configurado para todos os assuntos e codifica o texto uma única vez. Os controles retêm mensagens próprias para consultoria, treinamento e geral. O teste intercepta a navegação externa, confere destinatário e mensagem decodificada e não envia mensagem. Se o WhatsApp não abrir, o site continua navegável e o usuário pode tentar novamente por ação própria.

## Verificações de aceite da U1

- Percorrer a home, abrir a consultoria, conferir o conteúdo e acionar o botão de WhatsApp. Testar também o interesse no Rota das Milhas.
- Verificar o menu por toque e teclado, Escape e retorno de foco, a saída do menu por destino e a navegação por link direto ou âncora nas páginas alteradas.
- Cobrir os estados de contato específico, geral por mensagem ausente e indisponível por falta de configuração. Conferir que conteúdo, links internos e estado do menu continuam utilizáveis.
- Conferir que a FAQ e a consultoria descrevem o atendimento sem contradição e que a rota original continua acessível.

## Sources

- [Plano das unidades](../../../inception/units-generation/unit-of-work.md) e [mapa de histórias](../../../inception/units-generation/unit-of-work-story-map.md).
- [Histórias de usuário](../../../inception/user-stories/stories.md), [requisitos](../../../inception/requirements-analysis/requirements.md) e [componentes](../../../inception/domain-design/components.md).
- [Contratos C3 e C6](../../../inception/contract-design/contract-summary.md), [mapa de navegação](../../../inception/refined-mockups/mockups.md) e [modalidade confirmada](functional-design-questions.md).
