# Verificação, integração e publicação da U3

| Etapa | Ação | Evidência |
| --- | --- | --- |
| Preparar a prévia | Usar o servidor estático local e a configuração Playwright com Chromium do repositório. | Home, catálogo e detalhe respondem pelos caminhos reais. |
| Verificar a U3 | Cobrir links internos do mapa, âncoras diretas, retorno, menu e CTAs por teclado e toque, três estados de atendimento, falha do compositor e ausência de CTA em “Em breve”. Interceptar a URL do WhatsApp sem enviar mensagem. | Relatório local com evidência de rotas, foco, acionamento, destinatário e texto editorial. |
| Verificar desempenho e regressões | Rodar os testes existentes da U1 e U2. Verificar a primeira tela móvel antes da rolagem e os recursos da U3 após rolar. | Nenhuma regressão nas suítes existentes e evidência da janela testada e dos carregamentos. |
| Revisar e integrar | Demonstrar a prévia local em desktop e celular. Após aprovação da unidade, integrar em `master` local. | Aprovação e resultados das verificações registrados. |
| Publicar | Confirmar a origem e o gatilho do Pages. Enviar ao destino que dispara publicação após decisão explícita e aguardar o resultado. | Conferir home, catálogo, detalhe, arquivos estáticos e destino de atendimento no domínio existente. |
| Reverter | Se houver regressão pública, preparar uma reversão que preserve o histórico, validar a prévia e obter a decisão de republicação. | Fluxos da U3 conferidos novamente após a reversão publicada. |

A entrega consiste nos arquivos estáticos versionados. A prévia e os testes não exigem segredos de produção.

## Sources

- [Especificação de infraestrutura](infrastructure-specification.md)
- [Monitoramento da U3](monitoring-design.md)
- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
