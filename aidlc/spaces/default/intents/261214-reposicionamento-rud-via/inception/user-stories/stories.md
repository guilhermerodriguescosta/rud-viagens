# Histórias de usuário por jornada

A primeira demonstração reúne os critérios AC1.1.2, AC2.1.1 e AC3.1.1 no percurso home → página existente de consultoria → WhatsApp. O conjunto final mantém as demais histórias obrigatórias. As histórias podem ser verificadas separadamente com URLs e conteúdo de teste. As dependências indicam os elementos comuns exigidos no percurso integrado.

## Descobrir as ofertas

### US1.1 — Entender o que a Rud Viagens oferece

Como visitante, quero identificar as ofertas na home para encontrar a que corresponde à minha próxima viagem.

**Prioridade:** Must Have. **Requisitos:** FR1, NFR2.

- **AC1.1.1.** Dado que abro a home, quando percorro os destaques, então vejo milhas aéreas, cruzeiros, passagens, Experiência Litoral Norte e aventuras, nessa ordem.
- **AC1.1.2.** Dado que chego ao primeiro destaque, quando leio sobre milhas, então entendo a relação com os gastos do dia a dia e consigo abrir a página de consultoria ou localizar o Rota das Milhas.
- **AC1.1.3.** Dada a proposta da home, quando reviso a prévia, então encontro o escudo sem deformação, a paleta existente e as imagens do acervo previstas no mapa, com texto alternativo para imagens informativas e acesso aos créditos pertinentes.

### US1.2 — Navegar em qualquer tela

Como visitante em celular, tablet ou computador, quero encontrar e usar o menu para chegar diretamente à oferta ou ao contato.

**Prioridade:** Must Have. **Requisitos:** FR2, NFR1, NFR3.

- **AC1.2.1.** Dado que abro o menu, quando examino suas opções, então encontro Início, Milhas aéreas, Cruzeiros, Passagens aéreas, Experiências, Aventuras e destinos e Contato, nessa ordem, e cada item leva ao destino aprovado.
- **AC1.2.2.** Dado que uso a prévia em celular, tablet ou desktop, quando navego por toque ou teclado, conforme o dispositivo, então menu e botões funcionam, o foco do teclado fica visível e o conteúdo não exige rolagem horizontal. No menu compacto, o controle anuncia o estado aberto ou fechado.
- **AC1.2.3.** Dado o mapa aprovado, quando abro diretamente uma rota existente ou sigo um link interno ou uma âncora alterada, então chego ao destino esperado, conforme as mudanças aprovadas no mapa. Cada página alterada tem título e descrição próprios.

## Avaliar as opções

### US2.1 — Entender a consultoria de milhas

Como pessoa que quer usar milhas com orientação individual, quero entender o atendimento e seu custo para decidir se devo conversar com a equipe.

**Prioridade:** Must Have. **Requisitos:** FR3. **Relação:** US1.1 leva à página que esta história detalha.

- **AC2.1.1.** Dado que abro a página de consultoria, quando leio a oferta, então encontro o diagnóstico, a estratégia individual, o encontro de aproximadamente 2h30, o acompanhamento até a primeira emissão, o grupo exclusivo e o investimento de R$ 800,00.
- **AC2.1.2.** Dado que avalio a oferta, quando consulto as condições, então fica claro que disponibilidade e custos podem variar e que a agência não garante aprovação de cartão, valor de economia ou data de emissão.

### US2.2 — Conhecer o Rota das Milhas antes do lançamento

Como pessoa que quer aprender sobre milhas com autonomia, quero conhecer a proposta do treinamento e manifestar meu interesse para falar com a agência antes do lançamento.

**Prioridade:** Must Have. **Requisitos:** FR4, FR9. **Relação:** US1.1 apresenta o destaque de milhas.

- **AC2.2.1.** Dado que abro o destaque de milhas antes do lançamento, quando leio sobre o Rota das Milhas, então vejo sua proposta de aprendizado prático e a indicação “Em breve”, sem matrícula ou compra disponível.
- **AC2.2.2.** Dado que quero saber mais, quando aciono o botão do treinamento, então abro o WhatsApp oficial com uma mensagem de interesse no Rota das Milhas.
- **AC2.2.3.** Dada a revisão da estrutura, quando verifico os elementos que mudarão no lançamento, então consigo identificar o aviso e a chamada do treinamento que deverão ser atualizados.

### US2.3 — Avaliar o atendimento para cruzeiros

Como pessoa planejando um cruzeiro, quero saber como a agência me ajuda a comparar viagens para decidir se peço atendimento.

**Prioridade:** Must Have. **Requisitos:** FR5, FR9. **Relação:** US1.1 e US1.2 levam ao destaque ou à página existente.

- **AC2.3.1.** Dado que consulto o destaque e a página de cruzeiros, quando leio sobre as ofertas nacionais e internacionais, então encontro como a agência compara opções e orienta sobre navio, cabine, roteiro e contratação.
- **AC2.3.2.** Dado que um texto menciona a possibilidade de pagar o mesmo preço, quando leio a condição, então ela indica equivalência de tarifa, disponibilidade e condições.
- **AC2.3.3.** Dado que quero orientação, quando aciono “Quero encontrar meu próximo cruzeiro”, então abro o WhatsApp oficial com mensagem de cruzeiros.

### US2.4 — Distinguir a experiência futura de São Sebastião

Como pessoa explorando experiências, quero saber quando uma oferta está em preparação para evitar confundi-la com um produto disponível.

**Prioridade:** Must Have. **Requisitos:** FR7. **Relação:** US1.1 posiciona o destaque e US1.2 segue o mapa aprovado.

- **AC2.4.1.** Dado que chego à seção “Experiência Litoral Norte — São Sebastião”, quando leio a apresentação, então encontro surf, trilhas, cachoeiras e gastronomia com a indicação “Em breve”.
- **AC2.4.2.** Dado que a experiência ainda está em preparação, quando procuro um próximo passo nessa seção, então não encontro oferta de compra nem mensagem de disponibilidade imediata. A relação dessa experiência com a página existente de São Sebastião será tratada no mapa de navegação.

### US2.5 — Encontrar roteiros de aventura

Como pessoa explorando destinos, quero ter alguns roteiros em destaque e acesso ao catálogo para aprofundar a busca no meu ritmo.

**Prioridade:** Must Have. **Requisitos:** FR8, NFR2, NFR4. **Relação:** US1.1 posiciona a seção.

- **AC2.5.1.** Dado que chego à seção na home, quando examino os cartões, então vejo exatamente Chapada Diamantina, Lençóis Maranhenses e Jalapão, nessa ordem, com imagem do acervo, nome, descrição curta e link ao roteiro correto.
- **AC2.5.2.** Dado que quero outras opções, quando aciono “Conhecer mais destinos”, então abro o catálogo com acesso aos demais roteiros.
- **AC2.5.3.** Dada a revisão técnica local, quando comparo o carregamento da home antes e depois sob a mesma configuração móvel simulada, então há registro das medições, os recursos carregam sem falhas e não há novas imagens redundantes acima da primeira tela. Imagens abaixo da primeira tela carregam sob demanda quando aplicável. O alvo quantitativo fica para o planejamento de desempenho.

## Entrar em contato

### US3.1 — Solicitar atendimento para consultoria

Como pessoa interessada na consultoria, quero iniciar uma conversa identificada para saber como a equipe dá início ao diagnóstico.

**Prioridade:** Must Have. **Requisitos:** FR3, FR9. **Relação:** US2.1 apresenta as condições.

- **AC3.1.1.** Dado que estou na página de consultoria, quando aciono “Quero contratar minha consultoria”, então o WhatsApp oficial abre com mensagem sobre a consultoria, sem envio automático.
- **AC3.1.2.** Dado que ainda não recebi o formulário, quando inicio o atendimento, então posso conversar com a equipe pelo WhatsApp, por onde ela vai encaminhar o diagnóstico.

### US3.2 — Pedir cotação ou conversar sobre uma oferta

Como pessoa planejando uma viagem, quero abrir a conversa certa a partir do serviço que estou consultando para explicar minha necessidade à agência.

**Prioridade:** Must Have. **Requisitos:** FR6, FR9. **Relações:** US1.1 posiciona passagens. US2.2 e US2.3 cobrem o interesse no curso e em cruzeiros.

- **AC3.2.1.** Dado que quero cotar um voo, quando consulto a seção própria de passagens, então encontro opções nacionais e internacionais e entendo que o atendimento pode considerar destino, período e necessidade.
- **AC3.2.2.** Dado que aciono “Solicitar cotação de passagem” ou um botão de atendimento de um roteiro de aventura, quando o link é aberto, então o destinatário é o WhatsApp oficial e a mensagem inicial identifica passagem ou aventura, conforme a origem.
- **AC3.2.3.** Dado o conjunto de botões de consultoria, treinamento, cruzeiros, passagens e aventuras, quando verifico os links, então todos usam o número oficial e a mensagem de cada um identifica sua oferta.

## INVEST e decisões pendentes

- Cada história entrega um resultado observável e pode ser testada isoladamente. O percurso completo verifica em conjunto as etapas de navegação, avaliação e atendimento. A composição visual e a implementação dos links serão decididas nas etapas seguintes.
- A sequência prioriza revisar a proposta da home, do menu e do mapa de páginas, links e âncoras antes da implementação. A review por unidade acontece em prévia local.
- Antes de implementar a navegação de São Sebastião, esclarecer no desenho se a página existente e a experiência futura representam a mesma oferta. A integração com Google Analytics fica para uma intenção futura. A instrumentação local e a meta quantitativa de desempenho continuam como pontos registrados na revisão dos requisitos.

## Sources

- [Requisitos aprovados](../requirements-analysis/requirements.md)
- [Revisão de requisitos, pontos R-01 a R-03](../requirements-analysis/reviews/review-01.md)
- [Visão de negócio](../../../../codekb/rud-viagens/business-overview.md)
- [Inventário de componentes](../../../../codekb/rud-viagens/component-inventory.md)
- [Práticas da equipe](../practices-discovery/team-practices.md)
- [Respostas sobre a primeira demonstração e a organização das histórias](user-stories-questions.md)
