# Verificação, integração e publicação — U2 Cruzeiros

| Passo | Ação | Evidência para seguir |
| --- | --- | --- |
| Preparar a prévia | Rodar a configuração Playwright existente no checkout da U2, com Chromium e servidor estático local. | A home, a rota de cruzeiros e os créditos respondem pelos caminhos reais. |
| Testar a U2 e a base compartilhada | Exercitar condições nominais e falhas em catálogo, imagem e compositor, incluindo os CTAs da home e da página. Rodar também a suíte da U1 que cobre menu, contato e jornada. | Verificar a resposta da navegação, recursos, teclado, toque e contrato C6. O plano de implementação registra os comandos exatos. |
| Revisar localmente | Demonstrar o percurso home → cruzeiros → galerias, retornos e contato em prévia. Preparar relatório e alteração versionada para revisão. | A aprovação da unidade e as verificações documentadas precedem a integração a `master` local. |
| Publicar quando decidido | Confirmar a origem e o gatilho atuais do GitHub Pages. Com decisão de publicação, enviar a revisão aprovada ao destino confirmado e aguardar o término da publicação. | Conferir o domínio existente, as rotas, o carregamento dos recursos e o link de atendimento. |
| Reverter publicação com regressão | Preparar uma reversão que preserve o histórico, conferir em prévia e submeter a publicação da reversão à mesma decisão. | Confirmar o fluxo principal no domínio depois da publicação da reversão. |

A unidade usa os arquivos estáticos versionados como conteúdo de entrega. Relatórios de teste ficam na área de desenvolvimento. O fluxo local usa a configuração do repositório e nenhum segredo de produção.

## Sources

- [Infraestrutura da U2](infrastructure-specification.md), [verificações](monitoring-design.md) e [práticas da equipe](../../../inception/practices-discovery/team-practices.md).
