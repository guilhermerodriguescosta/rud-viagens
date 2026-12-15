# Segurança e tratamento de falhas — U2 Cruzeiros

| ID | Critério de aceite | Verificação em prévia local |
| --- | --- | --- |
| NFR3.2 | Os CTAs da home e da página só abrem o WhatsApp após clique explícito, usando HTTPS, o destinatário oficial configurado em C6 e uma mensagem editorial codificada uma vez. A página não solicita ou transmite dados de passageiros, datas ou orçamento. | Interceptar as navegações da oferta, da MSC e da Costa. Conferir destino, número e conteúdo após decodificação, além do rótulo exibido. |
| NFR3.3 | O cartão já entra no DOM com a ação resolvida. Sem mensagem específica, exibe o contato geral válido com seu rótulo. Sem destinatário válido ou com o compositor indisponível, exibe “Atendimento indisponível” em texto sem link. Falhas no catálogo preservam as âncoras, a introdução, os retornos e o contato geral quando configurado. | Simular ausência de mensagem, configuração inválida, falha de carregamento do compositor e catálogo ausente ou incompleto. Verificar o cartão na inserção e após nova renderização e conferir os elementos que permanecem disponíveis. |

A página é pública e estática. A conversa ocorre no WhatsApp por iniciativa do visitante. A verificação intercepta o destino no navegador, sem enviar mensagens.

## Sources

- [Desenho funcional](../functional-design/functional-spec.md) e [contratos C1, C4 e C6](../../../inception/contract-design/contract-summary.md).
