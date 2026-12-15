# Componentes lógicos — U2 Cruzeiros

| Componente | Responsabilidade | Contingência e alcance |
| --- | --- | --- |
| Home estática | Publicar o item de menu, a seção de cruzeiros, o link da página e o contato da oferta. | O percurso HTML continua navegável se o compositor falhar. |
| Página de cruzeiros | Manter conteúdo editorial, metadados, âncoras e retornos no documento. Associar o catálogo às seções das companhias e abrir a galeria. | Uma entrada ausente afeta a seção correspondente. Um recurso de galeria ausente afeta a mídia e preserva controles e conteúdo. |
| Catálogo local | Fornecer `RUD_CATALOG.cruiseCompanies` à página. | Se não carregar, ficam disponíveis a estrutura e os textos estáticos, as âncoras e o contato geral quando válido. |
| Compositor compartilhado | Validar a configuração oficial e compor localmente a ação do WhatsApp conforme C6. | Seu carregamento e sua configuração são compartilhados. Se a função estiver indisponível, a U2 apresenta a ação inerte. |
| Navegador e WhatsApp | Resolver a navegação HTTPS após clique e permitir que o visitante decida enviar a mensagem. | Uma falha externa afeta somente a abertura da conversa. |

HTML, CSS, scripts e mídia são servidos pela hospedagem estática existente. Os testes de falha isolam catálogo, compositor, imagem e navegação externa para confirmar o alcance de cada contingência.

## Sources

- [Desenho funcional](../functional-design/functional-spec.md), [decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md) e [contratos de integração](../../../inception/contract-design/contract-summary.md).
