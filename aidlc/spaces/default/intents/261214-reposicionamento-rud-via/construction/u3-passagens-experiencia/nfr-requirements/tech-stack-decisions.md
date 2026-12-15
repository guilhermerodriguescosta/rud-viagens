# Decisões de tecnologia da U3

| Área | Decisão e razão |
| --- | --- |
| Interface | Reutilizar HTML em pt-BR, CSS responsivo e JavaScript nativo. O site estático existente já oferece os controles, a navegação e os componentes necessários. |
| Navegação | Usar rotas, links e âncoras HTML conforme C2 e C3. Conteúdo e destinos diretos permanecem disponíveis com JavaScript desabilitado, com os estados de contato do desenho funcional. |
| Catálogo e atendimento | Reutilizar a entrada local `sao-sebastiao` de `RUD_CATALOG.destinations` e o compositor compartilhado `window.RUD_CONTATO.compor`. Isso mantém um registro da oferta e um destinatário oficial compartilhado. |
| Infraestrutura e verificação | Usar a prévia local e a infraestrutura estática existente. Verificar o fluxo externo por interceptação no navegador e os recursos pela prévia. Volume, disponibilidade do WhatsApp e instrumentação de produção ficam fora dos critérios desta unidade de interface. |

## Sources

- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos C2, C3, C5 e C6](../../../inception/contract-design/contract-summary.md)
