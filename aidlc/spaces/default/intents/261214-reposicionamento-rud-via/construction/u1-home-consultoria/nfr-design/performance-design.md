# Desenho de experiência e carregamento — U1

| Requisito | Solução | Verificação |
| --- | --- | --- |
| NFR1.1 | Usar contêineres fluidos, colunas que empilham quando a largura diminui e imagens limitadas ao contêiner. Corrigir a origem do excesso de largura. | Em celular, tablet e desktop, comparar a largura rolável do documento com a largura visível. Fazer a verificação na home e na consultoria e conferir que todos os controles permanecem acessíveis. |
| NFR1.2 | Usar botão nativo para o menu compacto e links nativos para os destinos. O controle comunica aberto ou fechado, e Escape fecha o menu e devolve foco ao botão. | Testar abrir, fechar, acessar por teclado, seguir destino e enxergar foco. Na falta de JavaScript, a navegação básica continua visível. |
| NFR2.1 | Usar o escudo do acervo com dimensões proporcionais. As imagens informativas conservam texto alternativo, e os créditos pertinentes têm caminho navegável. | Comparar a proporção original do escudo com a exibida nas duas páginas e nos três perfis. Conferir paleta, textos alternativos e links de créditos. |
| NFR2.2 | Reservar espaço proporcional para as imagens e usar carregamento sob demanda abaixo da primeira tela quando aplicável. Exibir textos e links independentemente da disponibilidade das fotos. | Simular falha de carregamento de uma foto e verificar leitura e navegação. Conferir que imagens na abertura carregam junto com o conteúdo inicial. |
| NFR3.1 | Usar destinos HTML diretamente navegáveis. Preservar fragmentos públicos e o retorno da consultoria a milhas. Cada página recebe título e descrição próprios. | Testar URL direta, fragmentos e percursos de ida e volta nas páginas alteradas, além de inspecionar os metadados. |
| NFR4.1 | Distribuir HTML, CSS, JavaScript e imagens como arquivos estáticos. Carregar apenas os recursos que servem à jornada e evitar imagens redundantes no primeiro enquadramento. | U1 verifica falhas de recursos necessários na jornada em prévia. U4 registra a checagem móvel final na home integrada. |

Os três perfis da suíte representam celular, tablet e desktop. A revisão manual complementa os testes de geometria e navegação. O desenho usa os recursos do navegador e o acervo já existente. A verificação móvel formal ocorre uma vez no fim da U4, com o tratamento de imagens definido no plano aprovado.

[Requisitos de desempenho](../nfr-requirements/performance-requirements.md) · [Desenho funcional](../functional-design/functional-spec.md) · [Decisão de desempenho](../../../inception/units-generation/unit-of-work.md#decisão-sobre-a-verificação-de-desempenho)
