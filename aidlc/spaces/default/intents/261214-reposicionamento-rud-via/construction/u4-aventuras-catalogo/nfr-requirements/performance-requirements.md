# Requisitos de desempenho e qualidade da interface — U4

| ID | Requisito verificável | Evidência esperada |
| --- | --- | --- |
| NFR1.1 | Home, catálogo e páginas alteradas mantêm conteúdo legível e sem rolagem horizontal causada pelo layout, em celular, tablet e desktop. | Exercitar as três larguras de referência, 360, 768 e 1280 CSS px, e registrar página, largura e resultado. |
| NFR1.2 | Menu e CTAs relevantes funcionam por toque e teclado, com foco visível. O menu compacto indica seu estado, fecha ao seguir destino e devolve foco ao controle ao fechar com Escape. | Percorrer os sete itens, abrir e fechar o menu e ativar os CTAs em prévia. |
| NFR2.1 | Preservar a proporção do escudo e a paleta vigente. Os três destaques usam imagens do acervo com texto alternativo informativo e acesso aos créditos pertinentes. | Conferir visualmente a home e verificar acervo, texto alternativo e créditos por cartão aplicável. |
| NFR2.2 | Imagens abaixo da primeira tela carregam sob demanda quando aplicável. Se uma capa falhar, o nome, a descrição e o link continuam legíveis e operáveis. | Registrar quais imagens são carregadas por rolagem e bloquear a capa de um destaque para verificar a degradação. |
| NFR3.1 | Cada página alterada tem título e descrição próprios. Todos os links internos e âncoras mapeados chegam ao destino aprovado. Rotas públicas existentes continuam acessíveis. | Testar os sete destinos do menu, os destaques, catálogo, retornos e a página de Cruzeiros com suas âncoras por companhia. Conferir título e descrição no HTML. |
| NFR4.1 | Na checagem final em prévia móvel, a home e seus recursos carregam sem falhas em condições nominais. A reorganização não introduz imagens redundantes acima da primeira tela. | Abrir a home no topo com 360 × 800 CSS px e cache desabilitado. Capturar a rede antes e depois de rolar, registrar configuração, falhas, imagens redundantes e carregamento sob demanda. |

O perfil móvel proposto reaproveita a configuração da U3 para tornar a checagem reproduzível. A decisão aprovada para a U4 pede evidência final em prévia, sem comparação com uma versão anterior.

## Sources

- [Desenho funcional da U4](../functional-design/functional-spec.md)
- [Requisitos do projeto](../../../inception/requirements-analysis/requirements.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
- [Plano das unidades e decisão de desempenho](../../../inception/units-generation/unit-of-work.md)
