# Requisitos de segurança da U3

| ID | Critério de aceite em prévia local |
| --- | --- |
| NFR3.3 | Nas ações específicas de passagem e do roteiro ativo, a abertura externa ocorre por ativação explícita da pessoa. Interceptar a navegação sem abrir conversa real. Conferir HTTPS, host `wa.me`, destinatário da configuração oficial compartilhada e a mensagem editorial decodificada uma vez e coerente com a oferta. |
| NFR3.4 | Exercitar os estados C6. Em `oferta`, conferir rótulo e destino específicos. Em `geral`, conferir endereço e rótulo do contato geral. Em `indisponivel` ou na ausência do compositor, conferir texto “Atendimento indisponível”, ausência de link e conteúdo legível. |
| NFR3.5 | Verificar que o endereço de contato carrega somente o destinatário oficial e a mensagem editorial. A U3 não coleta dados do visitante para montar o endereço, não envia mensagens automaticamente e não registra solicitação ou confirmação de envio. |

A interface pública tem acesso anônimo. O visitante informa detalhes da viagem na conversa que decidir iniciar. “Em breve” permanece informativo, sem ação comercial na seção da experiência futura. Os detalhes do contato ativo seguem FR6, FR9 e C6.

## Sources

- [Desenho funcional](../functional-design/functional-spec.md)
- [Requisitos de origem](../../../inception/requirements-analysis/requirements.md)
- [Contratos C2, C5 e C6](../../../inception/contract-design/contract-summary.md)
