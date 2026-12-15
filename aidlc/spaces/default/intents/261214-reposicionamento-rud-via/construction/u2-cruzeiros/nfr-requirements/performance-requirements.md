# Desempenho e qualidade da navegação — U2 Cruzeiros

| ID | Critério de aceite | Verificação em prévia local |
| --- | --- | --- |
| NFR1.1 | A home e a página de cruzeiros permanecem legíveis em celular, tablet e desktop, sem rolagem horizontal causada pelo layout. Menu, links, botões e galeria funcionam por toque ou teclado conforme o dispositivo, com foco visível. Ao fechar a galeria, o foco retorna ao controle de origem. | Verificar as duas páginas nas três classes de tela. Percorrer os controles com Tab e acionar e fechar a galeria pelo teclado. Conferir a abertura e o fechamento do menu compacto. |
| NFR2.1 | Preservar proporção do escudo, paleta aprovada, fotos do acervo e créditos. Imagens informativas têm texto alternativo. Fotos fora da primeira tela carregam sob demanda quando aplicável. Uma foto indisponível preserva conteúdo, créditos acessíveis e ação de atendimento. | Conferir proporção, textos alternativos e créditos. Inspecionar os carregamentos na prévia móvel, incluindo a galeria, e simular a falha de uma foto do acervo. |
| NFR3.1 | Preservar a rota pública de cruzeiros, as âncoras MSC e Costa, os retornos ao catálogo e à seção da home e os metadados próprios da página. | Abrir a página pelas duas âncoras, navegar da home e testar os retornos. Conferir título e descrição do documento. |
| NFR4.1 | No percurso nominal da U2, os recursos locais necessários à home e à página de cruzeiros carregam sem falhas. A primeira tela da home não ganha imagens redundantes com o destaque. | Capturar requisições com falha e respostas HTTP de erro na prévia nominal das duas páginas, incluindo ao abrir uma galeria. Conferir as imagens da primeira tela móvel. A checagem final da home integrada permanece na U4 conforme a decisão de desempenho aprovada. |

## Sources

- [Desenho funcional](../functional-design/functional-spec.md), [requisitos](../../../inception/requirements-analysis/requirements.md) e [decisão de desempenho](../../../inception/units-generation/unit-of-work.md#decisão-sobre-a-verificação-de-desempenho).
