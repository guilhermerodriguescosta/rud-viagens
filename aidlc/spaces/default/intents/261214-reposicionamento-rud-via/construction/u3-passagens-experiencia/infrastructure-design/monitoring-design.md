# Monitoramento e verificação da U3

## Metrics & KPIs

| Métrica | Fonte | Limiar de verificação | Finalidade |
| --- | --- | --- | --- |
| Recursos da U3 com erro | Rede do navegador na prévia | Zero falhas em condição nominal, incluindo imagens acionadas por rolagem | Identificar recursos ausentes, caminhos incorretos e regressões de carregamento. |
| Imagens redundantes na primeira tela | Prévia da home em 360 × 800 CSS px, cache desabilitado, antes de rolar | Zero imagens redundantes da U3 | Validar a experiência móvel e registrar página, janela e resultado. |
| Links e destinos incorretos | Teste de rotas, âncoras e interceptação do WhatsApp | Zero erros no mapa da U3 | Preservar o fluxo entre home, catálogo, detalhe e atendimento. |

## Alerts

| Sinal | Condição | Severidade | Destino |
| --- | --- | --- | --- |
| Regressão em prévia | Teste de percurso ou recurso falha | Bloqueia integração | Responsável pela U3 registra evidência e corrige. |
| Regressão pública | Rota, recurso ou atendimento falha no teste após publicação autorizada | Avaliar reversão | Responsável pela publicação inspeciona a entrega e decide a reversão. |

## SLIs / SLOs

| Indicador | Meta | Janela |
| --- | --- | --- |
| Rotas, âncoras e recursos previstos acessíveis | Todos os cenários nominais passam | A cada revisão da U3 e na checagem pública após publicação. |

## Logs & Tracing

Usar a rede do navegador e os relatórios Playwright para verificar erros por página e registrar o resultado. Interceptar o link do WhatsApp nos testes locais sem enviar mensagens. O site não coleta telemetria de visitantes nem mede conversas externas.

## Sources

- [Desenho de desempenho e interface](../nfr-design/performance-design.md)
- [Desenho de segurança](../nfr-design/security-design.md)
- [Componentes lógicos](../nfr-design/logical-components.md)
- [Desenho funcional](../functional-design/functional-spec.md)
