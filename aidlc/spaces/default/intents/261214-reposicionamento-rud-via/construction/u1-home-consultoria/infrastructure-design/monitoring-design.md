# Verificação e evidências de operação — U1

## Métricas e sinais

| Sinal | Origem | Limiar para aprovação | Uso |
| --- | --- | --- | --- |
| Jornada home → consultoria → WhatsApp | Playwright em prévia local | O percurso conclui, com endereço oficial e mensagem específica conferidos pela interceptação. | Confirmar a primeira entrega integrada. |
| Falha do script de contato | Teste em navegador com a requisição do script bloqueada | Texto de indisponibilidade visível, nenhum link de atendimento acionável e links internos funcionais. | Verificar a contingência sem depender do script. |
| Rolagem horizontal e proporção do escudo | Testes em navegador e revisão visual | Conteúdo cabe na largura em celular, tablet e desktop. O escudo mantém a proporção do ativo. | Preservar a leitura e a marca. |
| Recursos necessários | Verificações de rede na prévia | Os recursos da jornada carregam sem falhas, com exceção das falhas simuladas intencionalmente. | Detectar rotas ou arquivos quebrados antes da integração. |

## Alertas e tratamento

| Alerta | Condição | Encaminhamento |
| --- | --- | --- |
| Teste de percurso falhou | Playwright sinaliza falha de rota, contato ou interação | Revisar localmente antes de integrar a unidade. |
| Prévia não subiu | Servidor local não responde na origem configurada | Registrar o erro e corrigir o ambiente antes de considerar a verificação executada. |
| Problema após publicação autorizada | Falha no estado de publicação ou no teste manual da URL pública | Responsável pela publicação verifica o estado de Pages e decide pela correção ou reversão. |

## Evidências e limites

| Evidência | Janela | Tratamento |
| --- | --- | --- |
| Resultado da suíte, console e captura de falhas | Execução na revisão local da unidade | Guardar na saída local do teste. Não enviar relatórios ao domínio público. |
| Checagem móvel formal | Final da U4 | Registrar o resultado da home integrada. Na U1, a verificação de recursos se limita à sua jornada. |
| Estado do site público | Após uma publicação aprovada | Conferir HTTPS, páginas principais e estado da publicação. |

Os sinais vêm da prévia e da revisão autorizada. A U1 não depende de instrumentação de visitantes para demonstrar seus critérios.

[Desenho de desempenho](../nfr-design/performance-design.md) · [Teste de falha do contato](../nfr-design/security-design.md) · [Percurso funcional](../functional-design/functional-spec.md)
