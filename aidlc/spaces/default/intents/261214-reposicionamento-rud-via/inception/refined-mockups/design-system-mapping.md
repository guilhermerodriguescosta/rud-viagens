# Identidade e componentes

| Elemento | Referência existente | Uso na proposta |
| --- | --- | --- |
| Marca | `assets/logo-rud-instagram.jpg` | Escudo no cabeçalho com proporção preservada. |
| Cores | Verde `#287d65`, laranja `#f36c21`, creme `#f7f1e9`, texto escuro `#142d3c` | Verde e creme dão hierarquia ao layout. Laranja enfatiza chamadas pontuais. Conferir contraste de cada combinação proposta antes da construção. |
| Tipografia | Georgia e Arial em `styles.css` | Georgia em títulos e Arial em navegação, corpo e botões, com escala fluida. |
| Layout | `.container`, `.site-header`, `.button`, `.experience-grid`, `.page-hero` | Reutilizar os padrões na implementação e ajustar composição e estados onde o mapa exige. |
| Fotografias | `assets/galerias/` e `assets/rudnei-gessica.jpeg` | Usar as imagens reais já vinculadas a cada destino. Na abertura de milhas, a foto da Chapada funciona como imagem inspiracional de viagem. |
| Estados | Foco visível, menu compacto e redução de movimento presentes no CSS | Preservar essas capacidades nas transições e estender a verificação às páginas alteradas. |

Adotar como referências de validação 320, 390, 768, 1024 e 1440 px. Até a largura de tablet, priorizar leitura vertical e menu compacto. O limite pode mudar no desenvolvimento se os sete links deixarem de caber confortavelmente com zoom.

## Sources

- [Inventário do site](../../../../codekb/rud-viagens/code-structure.md)
- [Requisitos](../requirements-analysis/requirements.md)
- [Especificação de interação](interaction-spec.md)
