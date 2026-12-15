# Desenho de segurança da U3

| Requisito | Solução e verificação |
| --- | --- |
| NFR3.3 | Renderizar o CTA a partir do compositor C6, que centraliza o destinatário oficial. A navegação fica a cargo do navegador após ativação explícita da âncora HTTPS. Na prévia, interceptar a saída e conferir host, destinatário e mensagem editorial decodificada. |
| NFR3.4 | Exibir o rótulo e o endereço retornados nos estados `oferta` e `geral`. Em `indisponivel`, ausência ou falha do compositor, exibir “Atendimento indisponível” como texto. Testar cada cenário e conferir que somente os dois primeiros oferecem link. |
| NFR3.5 | As mensagens de `passagens` e `roteiro_sao_sebastiao` vêm de texto editorial. Não há captura de dados do visitante, envio automático, persistência ou confirmação de conversa. Conferir também a ausência de ação comercial na seção “Em breve”. |

A oferta ativa do roteiro e a experiência futura têm destinos distintos conforme C5. A indisponibilidade de contato afeta a ação na seção ou no roteiro, enquanto o conteúdo permanece legível.

## Sources

- [Requisitos de interface](../nfr-requirements/performance-requirements.md)
- [Requisitos de segurança](../nfr-requirements/security-requirements.md)
- [Decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md)
- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
