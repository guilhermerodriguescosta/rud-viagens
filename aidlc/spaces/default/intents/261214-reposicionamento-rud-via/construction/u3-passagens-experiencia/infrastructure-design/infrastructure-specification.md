# Infraestrutura da U3 — Passagens e Experiência

## Deployment

| Faceta | Escolha | Motivo |
| --- | --- | --- |
| Execução | HTML, CSS e JavaScript estáticos no navegador | Seções, catálogo e detalhe usam os componentes existentes. |
| Rede | Prévia HTTP em loopback e HTTPS no domínio público existente | As rotas e âncoras mantêm os caminhos atuais. O WhatsApp abre pelo navegador após ação da pessoa. |
| Armazenamento | Arquivos estáticos e mídia versionados no repositório | O catálogo usa dados locais e o atendimento não registra dados do visitante. |
| Ambientes | Prévia local para teste e revisão. GitHub Pages existente para produção. | A configuração de origem e gatilho do Pages será confirmada na decisão de publicação. |
| Configuração e capacidade | Hospedagem existente e configuração Playwright do repositório | A U3 não exige provisionamento, ajuste de capacidade ou custo incremental previsto de infraestrutura. |

## Infrastructure Services

| Serviço | Papel | Configuração | Observação |
| --- | --- | --- | --- |
| GitHub Pages | Hospedagem e distribuição estáticas | Domínio, DNS e HTTPS existentes | Conferir a origem e o gatilho antes de publicar. |
| WhatsApp | Atendimento externo | Âncora HTTPS gerada pelo compositor C6 | A pessoa decide se envia a mensagem. |

## Shared Infrastructure

| Recurso | Proprietário | Consumidores | Limite |
| --- | --- | --- | --- |
| Hospedagem estática, domínio e acervo | Projeto Rud Viagens | U1, U2, U3 e U4 | Arquivos públicos. Alterações e reversões passam pela revisão local e pela decisão de publicação. |

## Sources

- [Desenho de desempenho e interface](../nfr-design/performance-design.md)
- [Desenho de segurança](../nfr-design/security-design.md)
- [Componentes lógicos](../nfr-design/logical-components.md)
- [Componentes do domínio](../../../inception/domain-design/components.md)
- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
