# Fluxo de verificação e publicação — U1

| Etapa | Ação prevista | Condição para seguir |
| --- | --- | --- |
| Preparar o checkout | Instalar as dependências de desenvolvimento e o navegador de teste, conforme a configuração que será versionada. | A prévia local inicia no checkout e responde no loopback. |
| Executar Playwright | Servir o site como arquivos estáticos. Rodar fluxos normais e casos de erro, inclusive o bloqueio da requisição de contato. | A execução termina com resultado verificável. A navegação externa é interceptada. |
| Revisar em prévia | Abrir home e consultoria em desktop e celular e demonstrar o percurso até o WhatsApp. | Revisar navegação, critérios visuais, contato e resultados da suíte antes de integrar. |
| Integrar a U1 | Para o trabalho em equipes, publicar a unidade concluída na referência de entrega da equipe e submetê-la ao fluxo de integração. | Aprovação da unidade e verificação do conteúdo a integrar. A referência da equipe é distinta de `master`. |
| Publicar o site | Quando houver decisão de publicação, confirmar a configuração de Pages e enviar o conteúdo aprovado a `master`. | Observar o estado da publicação e conferir a URL pública e o percurso principal. |

A execução de testes é local, sem criar um novo fluxo remoto ou credenciais no código. Após a implementação da suíte, o comando canônico de verificação será apresentado para aprovação quando aplicável. A hospedagem de produção usa o mesmo conteúdo estático versionado. Preparar os resultados de teste fora das páginas públicas e excluir arquivos gerados da entrega.

Se uma publicação autorizada introduzir uma regressão, preparar a reversão do commit responsável, rodar os testes na prévia e aplicar a mesma decisão antes de publicar a reversão por `master`. A reversão preserva o histórico de integração.

[Infraestrutura atual](infrastructure-specification.md) · [Evidências](monitoring-design.md) · [Contrato de contato](../../../inception/contract-design/contract-summary.md) · [Práticas da equipe](../../../inception/practices-discovery/team-practices.md)
