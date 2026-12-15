# Especificação de infraestrutura — U2 Cruzeiros

## Deployment

| Faceta | Escolha | Motivo |
| --- | --- | --- |
| Execução | Arquivos estáticos no GitHub Pages já utilizado pelo site, com execução de JavaScript no navegador. | A home e a página de cruzeiros consomem catálogo e mídia locais. |
| Rede | Prévia HTTP no loopback `127.0.0.1:4173`. Produção no domínio existente com HTTPS, segundo a configuração registrada na U1. O navegador abre externamente o endereço oficial de atendimento após clique. | A prévia permite inspecionar os recursos locais e interceptar a navegação externa. |
| Arquivos | Servir `index.html`, `roteiros/cruzeiros.html`, créditos, CSS, scripts, catálogo e mídia pelos mesmos caminhos relativos em prévia e produção. | As mesmas URLs relativas preservam os retornos, as galerias e as âncoras públicas. |
| Ambientes | Prévia no checkout da U2 sobre a base integrada e produção na hospedagem atual. | A revisão local precede a integração e a decisão de publicação. |
| Configuração versionada | Reusar `CNAME`, `.nojekyll`, `playwright.config.mjs` e `tests/support/serve-static.mjs`. | O servidor de prévia já admite arquivos públicos em `roteiros/`, mídia em `assets/` e os scripts compartilhados na raiz. |
| Capacidade | Um servidor de prévia local por execução da configuração Playwright. | A configuração inicia e encerra a prévia vinculada a uma porta local. |

## Infrastructure Services

| Serviço | Papel | Configuração | Observação |
| --- | --- | --- | --- |
| Servidor estático de prévia | Servir arquivos públicos para a revisão | Loopback e lista de caminhos públicos existente. | Verificar os caminhos efetivamente usados pelo destaque, pela página, pelas galerias e pelos créditos. |
| GitHub Pages | Hospedagem pública | Domínio estabelecido no `CNAME`. A U1 registrou origem no ramo `master`, na raiz. | Confirmar a origem e o gatilho antes de qualquer envio que possa publicar. |
| WhatsApp | Destino externo de atendimento | Navegação HTTPS com destinatário oficial conforme C6. | A prévia intercepta a navegação no navegador. |

## Shared Infrastructure

| Recurso | Responsável | Unidades consumidoras | Limite de acesso |
| --- | --- | --- | --- |
| Configuração de prévia | Base entregue pela U1 | U2 e demais unidades do site | Servidor local que disponibiliza os caminhos públicos. |
| Hospedagem e domínio | Responsável pela publicação | Todas as unidades | Leitura pública. Envio ao ramo de publicação depende de decisão de publicação. |
| Catálogo e compositor do WhatsApp | U1 pela base compartilhada, U2 pelos dados de cruzeiros | U2 e demais consumidores dos contratos | Dados editoriais e configuração pública servidos como arquivos estáticos. |

## Sources

- [Componentes lógicos](../nfr-design/logical-components.md), [desenho de desempenho](../nfr-design/performance-design.md) e [contratos C1, C4 e C6](../../../inception/contract-design/contract-summary.md).
- [Componentes do domínio](../../../inception/domain-design/components.md) e [desenho funcional da U2](../functional-design/functional-spec.md) definem os recursos compartilhados e os fluxos que a prévia precisa servir.
