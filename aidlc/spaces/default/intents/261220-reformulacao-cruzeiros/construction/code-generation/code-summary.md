# Atlas de Cruzeiros — implementação

## Arquivos e decisões

- A opção 06 foi escolhida pelo solicitante com inversão de ordem. Em roteiros/cruzeiros.html, roteiros/cruzeiros.css e roteiros/cruzeiros.js, os cinco navios precedem as dez escalas nos atalhos e no conteúdo. Os vínculos são navegáveis em ambos os sentidos. O orçamento leva apenas a companhia, com opção de orientação geral.
- roteiros/cruzeiros-frota.js reúne os destaques, fontes e referências das galerias. O catálogo mantém 21 combinações de navio e roteiro, incluindo o exemplo passado de dezembro. A temporada muda no horário de Santos e os registros de 2026/2027 não passam automaticamente para o próximo ano.
- A [prévia](../../inception/refined-mockups/index.html) conserva as oito versões para consulta por endereço direto, sem link na página e com noindex. Ela é pública para quem conhece o endereço. As fotos externas da prévia não foram importadas para a página oficial.

## Testes e rastreabilidade

Os novos testes em tests/u2-cruzeiros/atlas-dados.spec.mjs e atlas-interface.spec.mjs cobrem o calendário, as 160 fotos, os dados ausentes e duplicados, os vínculos e a navegação. Ajustes em contato-cruzeiros.spec.mjs, jornada-cruzeiros.spec.mjs e pagina-cruzeiros.spec.mjs validam a experiência escolhida. Foram executados os 32 testes de Cruzeiros e a suíte completa de 125 testes com sucesso. Nenhum teste escrito ficou sem execução. Inspeção em 360, 768 e 1440 px. Não houve envio de mensagens nem certificação formal de acessibilidade.

## Ajustes ao plano e entrega

Também foi necessário atualizar o texto esperado em tests/u4-aventuras-catalogo/atendimento.spec.mjs e verificar a composição do Atlas em tests/refinamento-destinos/destinos.spec.mjs em vez da captura da antiga página. A primeira execução completa apontou essa divergência. As verificações da home e do catálogo permanecem.

A aprovação do solicitante inclui publicação via PR na master. A integração, o push e a verificação pública ocorrem após a revisão e os testes, fora da geração de código. As mudanças locais anteriores em créditos e outras páginas ficam fora do PR.
