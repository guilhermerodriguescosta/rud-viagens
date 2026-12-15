# Desenho de desempenho e navegação — U2 Cruzeiros

| Requisito | Decisão de desenho | Evidência esperada |
| --- | --- | --- |
| NFR1.1 | Reusar o menu da home e seu botão de abertura. Sincronizar o estado anunciado com a visibilidade dos itens. Fechar com Escape ou ao selecionar um destino. Preservar foco visível. Na galeria, manter um acionador por controle e restaurar o foco ao fechar. | Em celular, tablet e desktop, conferir legibilidade e ausência de transbordamento horizontal. Em prévia móvel, acionar menu, CTA e galeria por toque. Por teclado, conferir foco, estado do menu, fechamento por Escape e ao seguir Cruzeiros, e retorno de foco da galeria. |
| NFR2.1 | Usar arquivos do acervo com dimensões proporcionais, texto alternativo e crédito associado. Carregar sob demanda as fotos fora da primeira tela quando aplicável, incluindo fotos de galeria que só precisam ser exibidas ao abrir. Reservar espaço para as imagens com proporção conhecida. | Na prévia, conferir escudo, cores, textos alternativos e créditos. Verificar os pedidos de imagens abaixo da dobra e simular falha de foto com conteúdo, créditos e ação ainda acessíveis. |
| NFR3.1 | Manter metadados próprios em ambos os documentos. Ligar o item Cruzeiros à seção `index.html#cruzeiros` com uma âncora HTML. Na seção, usar link direto para `roteiros/cruzeiros.html`. Na página interna, publicar `#msc` e `#costa` mesmo sem dados, e manter os retornos para a seção e o catálogo. | Conferir título e descrição de cada página. Percorrer menu → seção → página → retornos e abrir diretamente as duas âncoras das companhias. |
| NFR4.1 | Servir os recursos estáticos da instalação existente. A imagem do destaque tem uma única representação para a largura em uso. O catálogo local e a galeria compartilham as referências existentes às fotos. | Na prévia nominal da U2, registrar falhas de rede e respostas HTTP de erro para recursos locais necessários, inclusive ao abrir galeria. Conferir a primeira tela móvel. A U4 registra a checagem final da home integrada. |

## Sources

- [Requisitos da U2](../nfr-requirements/performance-requirements.md), [desenho funcional](../functional-design/functional-spec.md) e [contratos C1, C3 e C4](../../../inception/contract-design/contract-summary.md).
