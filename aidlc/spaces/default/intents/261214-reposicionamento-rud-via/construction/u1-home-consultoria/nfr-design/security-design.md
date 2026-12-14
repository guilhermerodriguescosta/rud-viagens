# Desenho de navegação segura e atendimento — U1

## Rotas e destinatário

Para NFR3.2, os destinos internos são os caminhos e fragmentos conhecidos do contrato C3 e do mapa aprovado. O componente compartilhado de contato aplica o contrato C6: recebe o assunto, a mensagem editorial e o rótulo, resolve o destinatário oficial e prepara um endereço HTTPS de WhatsApp com o texto codificado uma vez. A navegação externa só ocorre por ação do visitante. Os testes interceptam a abertura e conferem o destino e a mensagem efetivos de consultoria, treinamento e contato geral.

## Falha do componente de contato

Para NFR3.3, a marcação estática dos contatos da U1 começa em estado seguro, com texto de atendimento indisponível e sem link acionável. A página substitui esse estado por uma âncora somente depois que o componente compartilha o endereço e o rótulo completos. Assim, a mesma mensagem continua visível se o arquivo de contato não carregar, sem depender do próprio arquivo para exibi-la. A navegação interna é independente desse componente.

| Entrada ou falha | Resultado esperado |
| --- | --- |
| Mensagem da oferta e número oficial válidos | Exibe o link da oferta com rótulo e endereço completos. |
| Sem mensagem da oferta e contato geral válido | Exibe “Falar com a Rud Viagens” com endereço para o atendimento geral. |
| Número inválido, sem contato geral utilizável ou função ausente | Mantém “Atendimento indisponível”, sem link acionável. |

O teste de navegador da U1 deve bloquear a requisição do script compartilhado de contato, abrir a home e a consultoria e verificar o texto de indisponibilidade e a ausência de um link de atendimento acionável em cada página. No mesmo cenário, deve confirmar que “Conhecer a consultoria” e o retorno a Milhas continuam navegáveis. A suíte também cobre mensagem específica válida, contingência geral e número inválido com o script presente.

O site não coleta respostas do diagnóstico. Não há registro local da mensagem enviada nem retentativa automática se a navegação externa falhar.

[Requisitos de segurança](../nfr-requirements/security-requirements.md) · [Contrato C6](../../../inception/contract-design/contract-summary.md#c6--abertura-de-atendimento-no-whatsapp)
