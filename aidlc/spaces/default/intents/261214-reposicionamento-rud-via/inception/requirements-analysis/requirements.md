# Requisitos do reposicionamento da Rud Viagens

## Objetivo

Ao chegar à home, o visitante deve entender que pode recorrer à Rud Viagens para aprender sobre milhas, contratar consultoria, planejar um cruzeiro, cotar passagens ou conhecer experiências e roteiros. A home apresenta as ofertas em ordem comercial. As páginas internas explicam os serviços e encaminham o visitante ao atendimento. O projeto abrange a evolução do site estático existente em português brasileiro. [desc] [brief]

## Requisitos funcionais

Todos os requisitos abaixo fazem parte da entrega. A sequência de implementação segue as prioridades do briefing, com a primeira unidade demonstrando o percurso da home até uma página existente e dali até o WhatsApp. [brief] [praticas]

| ID | Entrega e critério de aceite | Fonte |
| --- | --- | --- |
| FR1 | Apresentar na home, nesta ordem, milhas aéreas, cruzeiros, passagens, Experiência Litoral Norte e aventuras. O primeiro destaque explica como aproveitar gastos cotidianos para acumular pontos e apresenta a consultoria e o treinamento. Antes da implementação, revisar a proposta da home e do menu junto com o mapa de páginas, links e âncoras. | [desc] [brief] §§1–3 e 12 |
| FR2 | Exibir o menu na sequência Início, Milhas aéreas, Cruzeiros, Passagens aéreas, Experiências, Aventuras e destinos, Contato. Cada item leva à página ou seção indicada no mapa aprovado. Ao abrir e fechar o menu móvel, o controle informa o estado e todos os itens ficam acessíveis. | [brief] §2 [rotas] |
| FR3 | Atualizar a página existente de consultoria. Ela explica o diagnóstico, a estratégia individual, o encontro de aproximadamente 2h30, o acompanhamento até a primeira emissão e o grupo exclusivo. Exibe o investimento de R$ 800,00 e o botão “Quero contratar minha consultoria”, que abre o atendimento no WhatsApp. A equipe envia o formulário após o contato. Os textos explicam que disponibilidade e custos podem variar e evitam garantias de aprovação de cartão, valor de economia ou data de emissão. | [brief] §§3–4 [Q2] [rotas] |
| FR4 | Apresentar o Rota das Milhas com o aviso “Em breve” e um botão de WhatsApp com mensagem de interesse no treinamento. Durante a prévia, o caminho do botão permite manifestar interesse, sem apresentar matrícula ou compra como disponível. A estrutura permite atualizar a chamada no lançamento. | [brief] §§3 e 10 [Q1] |
| FR5 | Atualizar o destaque e a página existente de cruzeiros nacionais e internacionais. O texto explica comparação de opções, orientação sobre navio, cabine e roteiro, e acompanhamento na contratação. Qualquer referência a pagar o mesmo preço fica condicionada a tarifas, disponibilidade e condições equivalentes. O CTA “Quero encontrar meu próximo cruzeiro” abre o WhatsApp com mensagem de cruzeiros. | [brief] §5 [rotas] |
| FR6 | Apresentar passagens nacionais e internacionais em uma seção própria e indicar atendimento para pesquisar voos conforme destino, período e necessidade. “Solicitar cotação de passagem” abre o WhatsApp com uma mensagem de cotação. | [brief] §6 |
| FR7 | Apresentar “Experiência Litoral Norte — São Sebastião” com surf, trilhas, cachoeiras e gastronomia, identificada como “Em breve”. A seção não oferece compra e não apresenta o produto como disponível. | [brief] §7 |
| FR8 | Exibir exatamente três destaques de aventura na home, nesta ordem: Chapada Diamantina, Lençóis Maranhenses e Jalapão. Cada destaque tem imagem do acervo, nome, descrição curta e link ao roteiro. “Conhecer mais destinos” leva ao catálogo existente com acesso aos demais roteiros. | [desc] [brief] §8 [rotas] |
| FR9 | Levar o visitante ao WhatsApp oficial a partir dos botões relevantes da home e das páginas internas. Ao conferir os endereços gerados para consultoria, treinamento, cruzeiros, passagens e aventuras, o número é o mesmo e a mensagem identifica a oferta escolhida. | [brief] §10 [negocio] [arquitetura] |

## Requisitos não funcionais

| ID | Critério de aceite | Fonte |
| --- | --- | --- |
| NFR1 | Em celular, tablet e desktop, o conteúdo das páginas alteradas permanece legível, sem rolagem horizontal causada pelo layout. Menu e botões funcionam por toque e teclado, com foco visível. | [brief] §§2, 9 e 11 |
| NFR2 | As páginas alteradas reaproveitam o escudo oficial sem deformação, a paleta verde, laranja e creme e imagens reais do acervo. As imagens informativas têm texto alternativo, e as que ficam abaixo da primeira tela são carregadas sob demanda quando aplicável. Os créditos pertinentes continuam acessíveis. | [desc] [brief] §§9 e 11 [rotas] |
| NFR3 | Cada página alterada apresenta título e descrição próprios. Na prévia local, todos os links internos e âncoras mapeados das páginas alteradas chegam ao destino esperado. Rotas públicas existentes continuam acessíveis, salvo mudança aprovada no mapa. | [desc] [brief] §11 [rotas] [arquitetura] |
| NFR4 | Registrar a medição de carregamento da home antes e depois, na mesma configuração móvel simulada. Validar que os recursos da home carregam sem falhas e que a reorganização não introduz imagens redundantes acima da primeira tela. O alvo quantitativo e o perfil da medição serão definidos no planejamento de desempenho. | [brief] §11 [arquitetura] |

## Restrições

- Reaproveitar as imagens atuais e usar a infraestrutura estática existente. Propor a estrutura da home e do menu antes de alterar o site. [desc] [arquitetura]
- Revisar por unidade em prévia local, com validação manual e automatizada dos fluxos alterados após a implementação. A publicação pública tem uma decisão própria. [praticas]
- O atendimento comercial ocorre pelo WhatsApp. A equipe envia o formulário da consultoria depois do contato. [negocio] [Q2]

## Fora do escopo

- Integração com o Google Analytics nesta intenção. A configuração de coleta e relatórios fica para uma intenção futura. O requisito de CTA por produto continua verificável pelo link e pela mensagem do WhatsApp. [Q3]
- Checkout, pagamentos, emissão de passagem e reserva on-line, cadastro no treinamento e venda da experiência de São Sebastião antes do seu lançamento. [brief] [negocio] [Q1]

## Assumptions & Open Questions

- [assumption] Preservar as rotas e âncoras públicas inventariadas até a aprovação do mapa de navegação, incluindo os retornos de consultoria e cruzeiros. Validar o mapa na etapa de desenho. [rotas]
- A equipe precisa validar a versão final dos textos, recortes e créditos de imagem na revisão visual. [brief] [rotas]
- A escolha da ferramenta de testes e da configuração de medição de carregamento fica para o planejamento. A origem e o gatilho do GitHub Pages serão verificados antes de qualquer envio capaz de publicar. [praticas]

## Sources

- [desc] Initial description: descrição inicial registrada pela intenção em [project-description.json](../../project-description.json).
- [brief] [Briefing do cliente, seções 1–12](temp1.md).
- [Q1], [Q2], [Q3] [Respostas às perguntas desta etapa](requirements-analysis-questions.md).
- [negocio] [Visão de negócio](../../../../codekb/rud-viagens/business-overview.md).
- [arquitetura] [Arquitetura do site](../../../../codekb/rud-viagens/architecture.md).
- [rotas] [Estrutura, rotas e imagens](../../../../codekb/rud-viagens/code-structure.md).
- [praticas] [Práticas aprovadas](../practices-discovery/team-practices.md).
