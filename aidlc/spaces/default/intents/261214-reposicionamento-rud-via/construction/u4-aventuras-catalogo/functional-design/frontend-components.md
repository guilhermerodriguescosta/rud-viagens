# Componentes de interface — U4 Aventuras e Catálogo

| Componente | Entrada | Estados e interação |
| --- | --- | --- |
| Menu compartilhado | Sete rótulos e âncoras estáticas conforme C3 | No layout compacto, botão com estado expandido acessível. Seguir destino fecha o menu. Escape fecha e devolve foco ao controle. Links e botões têm foco visível. |
| Seção de aventuras na home | Entradas válidas e três chaves em ordem editorial | Mostra cartões disponíveis e mantém a ação “Conhecer mais destinos” para o catálogo, inclusive com a lista vazia. |
| Catálogo | Mesma lista válida, sem filtro editorial dos destaques | Renderiza lista completa ou aviso de indisponibilidade com atendimento geral. |
| Cartão de roteiro | Nome, categoria, descrição, rota interna e mídia opcional | Nome e destino legíveis ainda que a mídia falhe. Textos da fonte são apresentados como texto. A interação principal é um link nativo. |
| Detalhe do roteiro | Rota pública existente, conteúdo, retorno e assunto de atendimento | Mantém o percurso de ida e volta do mapa e o CTA coerente com a oferta. |
| CTA de atendimento | Compositor C6, assunto e rótulo da oferta | Âncora para `oferta` ou `geral`. Texto de indisponibilidade quando faltar resultado utilizável. |

A interface não requer formulário. Links internos e o CTA usam navegação explícita. Imagens fora da primeira tela carregam sob demanda quando aplicável, com dimensões informadas quando conhecidas. Reutilizar o comportamento responsivo existente.

## Sources

- [Desenho funcional](functional-spec.md)
- [Componentes do domínio](../../../inception/domain-design/components.md)
- [Contratos C3, C5 e C6](../../../inception/contract-design/contract-summary.md)
