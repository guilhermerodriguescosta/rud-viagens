# Dependências externas e revisões

O código e o acervo usados como ponto de partida estão no repositório. O WhatsApp é aberto por ação do visitante e a publicação tem uma decisão própria.

| Dependência | Responsável | Quando é necessária | Se atrasar ou falhar |
| --- | --- | --- | --- |
| Número oficial do WhatsApp | Rud Viagens pelo contato e agente de desenvolvimento pela configuração | U1 antes dos testes. Reusado nas demais unidades. | Se o número não puder ser confirmado, manter a validação do contato pendente. |
| WhatsApp web ou aplicativo | WhatsApp e navegador do visitante | No clique real do visitante. | Nos testes, interceptar a navegação e verificar endereço e mensagem sem enviar. |
| Playwright e navegador | Agente de desenvolvimento | Antes de verificar a U1. | Preparar o ambiente e manter a automação pendente até que a suíte execute. |
| Aprovação em prévia | Pessoa responsável pela iniciativa | Depois dos testes de cada unidade. Prazo depende da disponibilidade da pessoa. | Aguardar a revisão antes de integrar localmente. |
| Origem e gatilho do GitHub Pages | Pessoa responsável pela publicação | Antes de qualquer envio capaz de publicar. | Manter a integração local até verificar a configuração e decidir pela publicação. |

O formulário de diagnóstico é encaminhado pela equipe após o contato de consultoria.

[Práticas da equipe](../practices-discovery/team-practices.md) · [Contrato de atendimento](../contract-design/contract-summary.md#c6--abertura-de-atendimento-no-whatsapp)
