# Desenho de segurança e contingência — U2 Cruzeiros

## Fronteira com o WhatsApp

**NFR3.2.** A seção e a página de cruzeiros consomem o resultado síncrono de `RUD_CONTATO.compor`, que é a fonte do endereço em HTTPS, do número oficial e da codificação da mensagem editorial. O renderizador usa o rótulo como texto e utiliza somente o endereço retornado pelo compositor quando disponível. Carregar a página ou renderizar novamente os cartões não aciona a navegação externa. Cada clique legítimo segue a âncora uma vez. Se o navegador não conseguir abrir o WhatsApp, o site mantém os controles e não tenta de novo por conta própria.

O teste intercepta a navegação e compara o número com a configuração compartilhada e a mensagem decodificada com o texto editorial esperado da oferta, da MSC e da Costa. Deve observar zero tentativas antes do clique e uma tentativa por clique, inclusive no caso de erro externo simulado.

## Estados de renderização

**NFR3.3.** O renderizador resolve a composição antes de anexar cada cartão, inclusive em nova renderização. A ordem na página interna é catálogo local, compositor compartilhado e renderizador de cruzeiros. Os três scripts clássicos usam `defer` em ordem de documento.

| Condição | Saída |
| --- | --- |
| Número e mensagem específica disponíveis | Link da oferta ou companhia com seu rótulo próprio. |
| Mensagem específica ausente e contato geral válido | Link com a mensagem geral e rótulo “Falar com a Rud Viagens”. |
| Número inválido, compositor indisponível ou mensagem geral indisponível quando necessária | Texto inerte “Atendimento indisponível”. |
| Catálogo inteiro ou dados de uma companhia ausentes | Manter a introdução, os retornos, o contato geral quando válido e as âncoras públicas. Exibir a indisponibilidade de dados apenas na seção afetada. |

Na prévia, cobrir número inválido, script bloqueado, mensagem específica ausente com mensagem geral válida, número válido com ambas as mensagens ausentes e catálogo parcial ou ausente. Inspecionar a ação na inserção e na nova renderização. Os dados coletados durante a conversa ficam no atendimento externo.

## Sources

- [Requisitos de segurança](../nfr-requirements/security-requirements.md) e [contratos C1 e C6](../../../inception/contract-design/contract-summary.md).
