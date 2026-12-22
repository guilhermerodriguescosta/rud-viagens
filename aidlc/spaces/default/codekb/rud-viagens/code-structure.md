# Estrutura do código

## Organização e padrões
| Área | Arquivos | Papel |
|---|---|---|
| Entrada | index.html, destinos.html | Páginas de descoberta |
| Estilos | styles.css, milhas.css | Base compartilhada e destaque de milhas |
| Dados | catalog.js, roteiros/cruzeiros-fotos.js | Estruturas literais de ofertas e galerias |
| Controle | script.js, contato-whatsapp.js | Menu, destaques, galeria comum e links |
| Cruzeiros | roteiros/cruzeiros.html, .css e .js | Âncoras, conteúdo por companhia, diálogo e toque |
| Destinos | roteiros/destinos.css e destinos.js | Apresentação comum e abertura da galeria por foto de destaque |
| Propostas | proposta/proposta.html, .css e .js | Abas para alternativas de Milhas |
| Mídia | assets/ | Identidade, ícones, fotos locais e créditos de galerias |
| Qualidade | tests/, playwright.config.mjs | Servidor de teste e verificações em navegador |

## Detalhes
Em roteiros/ ficam as páginas de Bonito, Chapada das Mesas, Chapada Diamantina, Foz do Iguaçu, Jalapão, Lençóis Maranhenses, Morro de São Paulo, São Sebastião e Vale do Pati. Também existem páginas individuais de MSC Musica e Costa Diadema, consultoria de milhas e seguro viagem. A montagem principal de Cruzeiros ocorre em cruzeiros.html, independentemente das duas páginas individuais.

Os scripts consultam atributos data-* da marcação. A página de Cruzeiros usa data-cruise-page para evitar parte da lógica genérica de roteiros em script.js.

## Organização da home
`index.html` concentra cabeçalho, ofertas, Diferenciais, Sobre, Serviços, Dúvidas frequentes, Contato e rodapé. O menu aponta para IDs de seções. Em `styles.css`, as regras da home convivem com estilos de páginas internas. `script.js` controla menu, foco, cartões, galerias e contato usando seletores e atributos da marcação.
