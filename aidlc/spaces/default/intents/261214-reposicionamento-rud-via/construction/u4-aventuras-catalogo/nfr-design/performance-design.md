# Desenho de desempenho e qualidade da interface — U4

| Requisito | Solução e validação |
| --- | --- |
| NFR1.1 | Usar o fluxo responsivo e a grade existente. Deixar os cartões encolherem dentro da grade e quebrar textos longos. Em 360, 768 e 1280 CSS px, medir a largura rolável contra a largura da janela e verificar leitura em home, catálogo e páginas alteradas. |
| NFR1.2 | Usar botão de menu nativo com estado expandido e links com foco visível. Em contexto de toque, abrir o menu e seguir os destinos. Por teclado, percorrer os links e CTAs, fechar com Escape e confirmar foco no botão. |
| NFR2.1 | Reaproveitar a identidade visual e uma capa do acervo para cada destaque. Preservar a proporção do escudo e as referências aos créditos pertinentes. Conferir nome, imagem e texto alternativo dos três cartões no estado nominal. |
| NFR2.2 | Declarar largura e altura intrínsecas quando conhecidas e aplicar carregamento sob demanda a imagens abaixo da primeira tela quando cabível. Interceptar uma capa em prévia e verificar que o nome, a descrição e o link continuam disponíveis. |
| NFR3.1 | Manter âncoras e URLs públicas no HTML ou nos dados compartilhados. Em prévia, percorrer a ordem completa do menu, catálogo e retornos, a página de Cruzeiros e as âncoras por companhia, além das rotas diretas. Verificar título e descrição distintos nas páginas alteradas. |
| NFR4.1 | Abrir a home em 360 × 800 CSS px no topo, com cache desabilitado, e guardar a captura de rede antes da rolagem. Cruzar requisições de imagens com a geometria dos elementos na área visível para identificar recursos redundantes introduzidos. Depois, rolar até os destaques e conferir o carregamento sob demanda e o sucesso dos recursos. Registrar configuração, resultados e falhas. |

## Sources

- [Requisitos de desempenho e interface](../nfr-requirements/performance-requirements.md)
- [Requisitos de segurança e integridade](../nfr-requirements/security-requirements.md)
- [Decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md)
- [Desenho funcional da U4](../functional-design/functional-spec.md)
- [Contratos de integração C3, C4, C5 e C6](../../../inception/contract-design/contract-summary.md)
