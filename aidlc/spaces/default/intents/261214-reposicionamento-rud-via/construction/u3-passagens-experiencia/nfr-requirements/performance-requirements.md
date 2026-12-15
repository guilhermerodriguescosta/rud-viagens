# Requisitos de qualidade da interface da U3

| ID | Critério de aceite em prévia local |
| --- | --- |
| NFR1.1 | Em larguras de 360, 768 e 1280 CSS px, verificar home, catálogo e detalhe de São Sebastião. O texto permanece legível e o layout não causa rolagem horizontal. |
| NFR1.2 | Validar menu e ações disponíveis por toque e por teclado com foco visível. No menu compacto, conferir estado anunciado, fechamento com Escape e fechamento ao selecionar o destino. |
| NFR2.1 | Conferir o escudo oficial sem deformação onde exibido, a paleta aprovada e imagens reais do acervo. Cada imagem informativa tem texto alternativo e os créditos pertinentes continuam acessíveis. |
| NFR2.2 | Conferir carregamento sob demanda das imagens abaixo da primeira tela quando aplicável. Com uma imagem nova bloqueada na prévia, nome, descrição e link correspondente continuam legíveis ou utilizáveis. |
| NFR3.1 | Verificar títulos e descrições próprios da home, do catálogo e do detalhe. Conferir o nome da oferta ativa no cartão, título, descrição e cabeçalho do detalhe. |
| NFR3.2 | Validar todos os links internos mapeados nas páginas alteradas. Abrir diretamente `index.html#passagens`, `index.html#experiencia-litoral-norte`, a âncora legada `#experiencias` e `roteiros/sao-sebastiao.html`. Conferir o percurso catálogo → detalhe → catálogo e preservar os endereços públicos do mapa aprovado. |
| NFR4.1 | Em prévia móvel da U3, conferir que os recursos da U3 referenciados na home carregam sem falhas quando demandados e que as novas seções não introduzem imagens redundantes acima da primeira tela. A checagem móvel final da home integrada pertence à U4, conforme C3 e o plano aprovado. |

As larguras são amostras propostas para a verificação da U3. O plano aprovado substituiu a comparação antes e depois pela checagem móvel final da U4.

## Sources

- [Desenho funcional](../functional-design/functional-spec.md)
- [Requisitos de origem](../../../inception/requirements-analysis/requirements.md)
- [Contratos C2, C3 e C5](../../../inception/contract-design/contract-summary.md)
- [Decisão sobre desempenho](../../../inception/units-generation/unit-of-work.md#decisão-sobre-a-verificação-de-desempenho)
