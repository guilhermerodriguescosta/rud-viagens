# Requisitos para simplificar a página inicial da Rud Viagens

## Intenção

Quem chega à home para escolher uma viagem deve conseguir explorar as ofertas e entender quando vale pedir atendimento. A prévia deve reduzir repetições em Diferenciais, Sobre, Serviços e Dúvidas frequentes, preservando as informações que ajudam o visitante a confiar na agência e escolher o próximo passo.

## Requisitos funcionais

| ID | Requisito | Critério de aceitação |
| --- | --- | --- |
| FR1 | Unir Sobre e Diferenciais em uma apresentação curta de Rudnei e Gessica. | A home apresenta os dois responsáveis em um único bloco. A comparação com a home atual identifica quais argumentos repetidos sobre planejamento, experiência e atendimento foram consolidados ou retirados. |
| FR2 | Enxugar Serviços e Dúvidas frequentes preservando informações úteis que ainda não estejam claras na home. | A comparação localiza a informação preservada sobre seguro, hospedagem e aluguel de carros, além das respostas sobre proposta, inclusões e suporte. Uma resposta pode sair de Dúvidas quando a mesma informação estiver clara em outro trecho da home. Nenhum texto amplia as condições comerciais existentes. |
| FR3 | Preservar os caminhos para as ofertas atuais. | A partir da home, os links existentes para Consultoria de Milhas, Cruzeiros e Aventuras continuam levando aos detalhes ou ao catálogo correspondente. A Experiência Litoral Norte continua identificada como “Em breve”. Passagens mantém um caminho para solicitar cotação. |
| FR4 | Oferecer WhatsApp na área de contato e nas ofertas que já dão contexto para pedir atendimento. | A proposta registra, por bloco, quais convites permanecem, quais saem e por que cada convite mantido é útil. O inventário inclui Serviços, Contato, rodapé e botão fixo. Na prévia, verificar que cada convite previsto aparece e que os previstos para remoção desapareceram. Cada convite temático disponível informa o serviço e a finalidade da conversa e abre um link com o assunto correspondente. Quando um assunto está indisponível, seu controle fica sem link temático e informa a indisponibilidade. A área de contato continua oferecendo uma conversa geral. |

## Requisitos não funcionais

Para aceitar FR1 e FR2, comparar a home atual e a prévia e contar, por mensagem, em quantos blocos aparecem as orientações de planejamento, serviços e atendimento. Registrar onde ficou cada mensagem consolidada e quais ocorrências repetidas foram removidas. A prévia deve ter menos ocorrências repetidas no conjunto da home. Mover uma repetição para outra seção mantém a mesma contagem.

| ID | Requisito | Critério de aceitação |
| --- | --- | --- |
| NFR1 | Preservar a navegação da home por toque e teclado em celular e computador. | Na prévia, os links do menu levam a alvos válidos, o foco permanece visível e a navegação funciona sem rolagem horizontal involuntária. |
| NFR2 | Preservar o comportamento das páginas internas que compartilham estilos ou scripts com a home. | Executar a suíte existente e acrescentar uma verificação focada nos fluxos alterados. Conferir os destinos de contato por inspeção ou interceptação local do link, sem abrir conversa externa. |

## Restrições

- O responsável pela Rud Viagens decide os cortes prioritários antes da implementação. A publicação tem decisão própria.
- Mudanças ficam restritas à home. Páginas de detalhe e oferta comercial estão fora do escopo.

## Pressupostos e questões em aberto

- A proposta identificará, com base no conteúdo de cada oferta, quais convites temáticos têm contexto suficiente e quais atalhos gerais são redundantes. O responsável decide com base no inventário previsto em FR4.
- A avaliação geral de trechos que soam artificiais foi adiada pelo responsável (R-01).

## Sources

- [Intenção aprovada](../../ideation/intent-capture/intent-statement.md)
- [Escopo aprovado](../../ideation/scope-definition/scope-document.md)
- [Análise focada da home](../reverse-engineering/developer-scan.md)
- [Decisão sobre a ressalva do Viajante e confirmação](requirements-analysis-questions.md)
