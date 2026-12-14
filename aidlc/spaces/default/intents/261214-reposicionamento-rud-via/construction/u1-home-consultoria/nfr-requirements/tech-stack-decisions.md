# Decisões de tecnologia — U1

| Área | Escolha | Motivo |
| --- | --- | --- |
| Site | HTML em português, CSS responsivo e JavaScript nativo. | Preserva o site estático existente, as rotas públicas e a mídia. |
| Contato | Função JavaScript local e compartilhada, conforme C6. | Centraliza a configuração do destinatário, a codificação e os estados de contingência. |
| Dados | Conteúdo e configuração versionados junto do site. | A jornada usa conteúdo editorial e não exige conta, persistência nem serviço de dados. |
| Testes | Playwright na primeira unidade, conforme decisão do planejamento. | Permite verificar a jornada em navegador, os perfis de tela e o clique externo por interceptação. A automação complementa a revisão visual. |
| Execução e hospedagem | Prévia local do site estático e infraestrutura de publicação já existente. | Cada unidade pode ser verificada e integrada localmente. A decisão sobre publicar é separada. |

O teste de navegador será incorporado à suíte quando a U1 for implementada. Um framework de interface ou serviço de dados aumentaria os pontos de mudança sem atender a uma necessidade desta unidade. A carga é de arquivos estáticos e o atendimento externo é iniciado por clique. Para esta unidade, a confiabilidade é verificada pelos estados de contingência e pelos testes de prévia, sem introduzir serviço de monitoramento.

[Inventário tecnológico](../../../../../codekb/rud-viagens/technology-stack.md) · [Desenho funcional](../functional-design/functional-spec.md) · [Contrato de atendimento](../../../inception/contract-design/contract-summary.md) · [Planejamento](../../../inception/delivery-planning/bolt-plan.md)
