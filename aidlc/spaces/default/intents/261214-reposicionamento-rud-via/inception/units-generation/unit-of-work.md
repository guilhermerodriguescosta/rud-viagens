# Unidades de entrega da Rud Viagens

As quatro unidades são de interface (`ui`) e integram o mesmo site estático. Cada uma entrega um fluxo verificável em prévia local. Aplicam-se testes manuais e automatizados após a implementação de cada unidade, antes da revisão. A integração local em `master` ocorre após essa revisão. A publicação será decidida separadamente.

| Unit ID | Directory | Unidade | Tipo | Implantação | Complexidade |
| --- | --- | --- | --- | --- | --- |
| U1 | u1-home-consultoria | Home e consultoria de milhas | ui | Compartilhada | L |
| U2 | u2-cruzeiros | Cruzeiros | ui | Compartilhada | M |
| U3 | u3-passagens-experiencia | Passagens e São Sebastião | ui | Compartilhada | M |
| U4 | u4-aventuras-catalogo | Aventuras e catálogo | ui | Compartilhada | M |

## U1 — Home e consultoria de milhas

- Implementa a abertura da home, a navegação compartilhada, o destaque de milhas, o contato geral e a página existente de consultoria. O Rota das Milhas fica “Em breve”, com contato de interesse.
- Define as regras compartilhadas para resolver rotas, links de WhatsApp e uso de imagens, reaproveitando a base existente. Publica no menu os itens Início, Milhas aéreas e Contato. A ordem compartilhada é Início, Milhas aéreas, Cruzeiros, Passagens aéreas, Experiências, Aventuras e destinos e Contato. Cada unidade insere seus itens nessa ordem quando seus destinos estiverem utilizáveis. U1 valida o menu compacto, o acesso por teclado e as âncoras legadas.
- Na consultoria, coloca perto do valor de R$ 800,00 e do botão de contratação as condições sobre cartão, economia e data de emissão. O diagnóstico é enviado após o contato pela equipe.
- Critério da primeira unidade integrada. Em uma navegação contínua na prévia local, abrir a home, acionar “Conhecer a consultoria”, verificar a página existente e acionar “Quero contratar minha consultoria”. O teste automatizado confere o link oficial e a mensagem com interceptação da navegação externa, sem enviar mensagem.
- Mantém uma prévia funcional usando os ativos e páginas já existentes.

## U2 — Cruzeiros

- Implementa o destaque da home e atualiza a página existente de cruzeiros, preservando as âncoras das companhias, galerias e caminho de retorno. A proposta de tarifas equivalentes mantém suas condições explícitas.
- Insere o item Cruzeiros no menu, depois de Milhas aéreas e antes de Contato ou dos itens de ofertas que já estiverem disponíveis nessa posição.
- Define no contrato como a integração com o código compartilhado garante que um botão gerado só fique acionável com o WhatsApp oficial e a mensagem específica. Se a montagem for posterior à renderização, explicitar e testar a sequência dados → cartões → links completos.
- Testa em isolamento sobre U1 e o site existente a abertura da seção, as âncoras, os botões da página de cruzeiros e os créditos das imagens alteradas.

## U3 — Passagens e São Sebastião

- Implementa o destaque e o link de cotação de passagens na home. Apresenta a nova Experiência Litoral Norte como “Em breve”, sem ação comercial.
- Insere Passagens aéreas e Experiências no menu, nessa ordem, entre a posição de Cruzeiros e a de Aventuras e destinos, respeitando a ordem compartilhada mesmo quando esses outros itens ainda não estiverem disponíveis.
- Mantém o roteiro sob medida de São Sebastião disponível no endereço já publicado. Atualiza o nome no cartão do catálogo e a identificação na página e na mensagem de atendimento, de modo que seja possível distinguir as duas ofertas.
- Verifica os destinos de menu, os rótulos e a mensagem da cotação em prévia local. Funciona com U1 e o catálogo atual, incluindo a alteração própria no cartão de São Sebastião.

## U4 — Aventuras e catálogo

- Implementa a seleção dos três destaques na home na ordem Chapada Diamantina, Lençóis Maranhenses e Jalapão. A home possui essa seleção e ordem. O catálogo fornece dados por chave, preserva o acesso aos demais roteiros e mantém os dados da oferta atualizados por U3.
- Insere Aventuras e destinos no menu na posição anterior a Contato. Verifica a ordem e o funcionamento de todos os itens do menu, a ordem dos destaques da home e a navegação até o catálogo e os roteiros. Fecha os testes integrados de âncoras, rotas, mensagens dos botões, teclado, responsividade, textos alternativos, créditos e carregamento sob demanda nas páginas alteradas.
- Verifica o catálogo com roteiros disponíveis e testa também o cenário de contingência sem roteiros. Nesse cenário, a página exibe um aviso de indisponibilidade e oferece um link para o WhatsApp geral da Rud Viagens.
- Na checagem final em configuração móvel, verifica se a home e seus recursos carregam sem falhas, se há imagens redundantes acima da primeira tela e se imagens abaixo da primeira tela carregam sob demanda quando aplicável. Registra o resultado da checagem.

## Decisão sobre a verificação de desempenho

A decisão desta revisão substitui a comparação antes e depois prevista no [NFR4](../requirements-analysis/requirements.md) e no [AC2.5.3](../user-stories/stories.md). Para esta entrega, o critério vigente é a checagem móvel final descrita na U4, sem linha de base ou comparação. Os cuidados com as imagens continuam compondo a verificação final.

## Sources

- [Componentes](../domain-design/components.md), [decisões](../domain-design/decisions.md) e [parecer técnico](../domain-design/reviews/review-01.md)
- [Requisitos](../requirements-analysis/requirements.md), [histórias](../user-stories/stories.md) e [práticas da equipe](../practices-discovery/team-practices.md)
- [Mapa da home e do menu](../refined-mockups/mockups.md), [interações](../refined-mockups/interaction-spec.md) e [plano aprovado](units-generation-questions.md)
