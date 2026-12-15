# Componentes lógicos da U3

| Componente | Fronteira e efeito de falha |
| --- | --- |
| Home e menu compartilhado | HTML mantém conteúdo e destinos diretos em C2 e C3. Com JavaScript desabilitado, a navegação direta continua pelo endereço e pelas âncoras estáticas. |
| Catálogo | O cartão depende de `RUD_CATALOG.destinations` e da renderização existente. Com JavaScript desabilitado o cartão gerado pode ficar ausente. A rota pública do detalhe continua acessível por endereço direto. |
| Detalhe do roteiro | Página estática mantém conteúdo, galeria existente e retorno ao catálogo. A verificação do fluxo interativo do catálogo usa JavaScript habilitado. |
| Compositor e WhatsApp | O compositor compartilhado produz os estados de C6. Falha do compositor degrada apenas o CTA. A abertura do WhatsApp depende do navegador e do serviço externo e pode ser repetida por iniciativa da pessoa. |
| Hospedagem e mídia | As páginas e o acervo são servidos pela infraestrutura estática existente. A falha de uma imagem preserva texto e navegação do item. A evidência de carregamento é coletada na prévia. |

## Sources

- [Requisitos de interface](../nfr-requirements/performance-requirements.md)
- [Requisitos de segurança](../nfr-requirements/security-requirements.md)
- [Decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md)
- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
