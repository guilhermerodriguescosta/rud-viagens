# Infraestrutura da U4 Aventuras e Catálogo

## Deployment

| Faceta | Escolha | Motivo |
| --- | --- | --- |
| Execução | HTML, CSS e JavaScript no navegador | Home, catálogo e roteiros usam arquivos estáticos e dados locais. |
| Rede | HTTP em loopback na prévia e HTTPS no domínio publicado | Reutiliza caminhos públicos e o acesso externo ao WhatsApp ocorre após ação da pessoa. |
| Armazenamento | Código, dados e mídia versionados | O catálogo é um arquivo compartilhado e os contatos são compostos no navegador. |
| Ambientes | Prévia local e hospedagem existente no GitHub Pages | A decisão de publicação inclui a conferência de origem e gatilho do Pages. |
| Configuração e capacidade | Hospedagem existente e configuração Playwright do projeto | A U4 usa a capacidade já disponível, com custo incremental de infraestrutura estimado em zero. |

## Infrastructure Services

| Serviço | Papel | Configuração | Observação |
| --- | --- | --- | --- |
| GitHub Pages | Distribuição estática | Domínio e HTTPS existentes | Preservar caminhos, âncoras e mídia. |
| WhatsApp | Atendimento externo | Destino HTTPS produzido pelo compositor C6 | O envio depende da pessoa. |

## Shared Infrastructure

| Recurso | Proprietário | Consumidores | Limite |
| --- | --- | --- | --- |
| Hospedagem, domínio e acervo | Projeto Rud Viagens | U1 a U4 | Arquivos públicos. A publicação depende de decisão própria. |

## Sources

- [Desempenho](../nfr-design/performance-design.md)
- [Segurança](../nfr-design/security-design.md)
- [Componentes lógicos](../nfr-design/logical-components.md)
- [Componentes do domínio](../../../inception/domain-design/components.md)
- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos](../../../inception/contract-design/contract-summary.md)
