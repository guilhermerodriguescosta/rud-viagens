# Monitoramento da U4 Aventuras e Catálogo

## Metrics & KPIs

| Métrica | Fonte | Limiar | Finalidade |
| --- | --- | --- | --- |
| Falhas nos ativos e caminhos do site | Respostas e falhas de rede em Chromium | Zero falhas inesperadas | Detectar rotas, scripts ou imagens ausentes. |
| Largura rolável | DOM em 360, 768 e 1280 CSS px | Igual à largura visível | Detectar rolagem horizontal. |
| Imagens redundantes na primeira tela | Rede sem cache e posição das imagens em 360 × 800 | Zero redundâncias novas | Conferir concorrência de recursos na entrada. |
| Capas fora da primeira tela | Captura de rede após rolagem | Capas válidas carregam com sucesso | Confirmar que os destaques ficam legíveis e a mídia funciona. |

## Alerts

| Alerta | Condição | Severidade | Destino |
| --- | --- | --- | --- |
| Regressão local | Teste falha ou apresenta erro de recurso inesperado | Bloqueia a validação da unidade | Registro de construção e testes. |

## SLIs / SLOs

| Indicador | Alvo | Janela |
| --- | --- | --- |
| Rotas e recursos locais amostrados | 100% no cenário nominal | Cada validação da unidade. |

## Logs & Tracing

Guardar a configuração do navegador e o resultado da captura no registro da validação. Usar logs e relatórios do Playwright na prévia. A etapa usa verificação local e dispensa telemetria de visitantes e coletores novos.

## Sources

- [Desempenho](../nfr-design/performance-design.md)
- [Segurança](../nfr-design/security-design.md)
